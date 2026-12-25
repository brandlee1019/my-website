/**
 * Interactive Wastewater AI Copilot widget (Claude-inspired desktop frame).
 * Connects directly to https://copilot-api.xinrun.win REST + SSE + HITL Approval APIs.
 */
(function () {
  const API_BASE = "https://copilot-api.xinrun.win";

  const TOOL_LABELS = {
    zh: {
      get_data_overview: "获取数据覆盖概览",
      describe_fields: "查询仪表点位与字段说明",
      query_sensor_data: "查询传感器时序数据",
      predict_hs_dosage: "预测浓硫酸加药量",
      replay_hs_dosage: "历史工况加药回放",
      estimate_lag: "估计工艺响应时滞",
      search_algorithm_logs: "检索算法运行日志",
      search_knowledge: "检索工艺知识库",
      submit_hs_dosage: "下发浓硫酸加药设定值"
    },
    en: {
      get_data_overview: "Get Data Overview",
      describe_fields: "Describe Sensor Fields",
      query_sensor_data: "Query Sensor Telemetry",
      predict_hs_dosage: "Predict Sulfuric Acid Dosage",
      replay_hs_dosage: "Replay Dosing Simulation",
      estimate_lag: "Estimate Process Lag",
      search_algorithm_logs: "Search Algorithm Logs",
      search_knowledge: "Search Process Knowledge Base",
      submit_hs_dosage: "Dispatch Sulfuric Acid Setpoint"
    }
  };

  const COPY = {
    zh: {
      newChat: "新对话",
      recents: "最近",
      placeholder: "输入工艺问题或工况诊断，按 Enter 发送…",
      modelLabel: "DeepSeek · LangGraph · MCP",
      safetyNote: "只读合成数据 · 写操作需人工审批",
      statusChecking: "连接后端中…",
      statusOnline: "后端在线",
      statusOffline: "后端离线 · 仅展示预置记录",
      running: "正在调用工具并推理…",
      waitingApproval: "等待人工审批…",
      approveTitle: "写操作人工审批（模拟下发）",
      approveBtn: "批准模拟写入",
      rejectBtn: "拒绝执行",
      approvedLabel: "已批准模拟写入（仅记录日志，未写入现场 PLC）",
      rejectedLabel: "已拒绝写入操作",
      toolPrefix: "工具调用",
      toolPending: "执行中…",
      toolDone: "已返回",
      toolError: "未成功",
      guideKicker: "场景说明",
      tryPromptLabel: "一键体验提问",
      newThreadTitle: "新会话",
      newGuide: {
        title: "自由体验实时 Agent",
        paragraphs: [
          "当前已直连部署在云端的真实 Agent 服务，底层采用 LangGraph 状态图编排，可按需自主规划并调用多类 MCP 工业工具。",
          "您可以自由询问芬顿工艺原理、查询 2026-04-02 至 2026-04-08 合成传感器数据、对比不同目标 pH 下的加药量，或测试人工审批流程。"
        ],
        tryPrompt: "对比 2026-04-08 14:00 目标 3.6 和 3.8 的下发值"
      },
      welcomeHint: "在下方输入任意工艺或数据问题，实时体验 DeepSeek + LangGraph + MCP 多步工具调用。",
      presets: [
        {
          id: "diagnosis",
          title: "原始 pH 偏高为何还减酸？",
          dot: "accent",
          guide: {
            title: "跨工具分步取证诊断",
            paragraphs: [
              "在真实工业现场，异常现象往往无法靠单一文档或单一指标解释。Agent 会先调用时序预测模型核对当前工况，再检索工艺控制规范进行交叉印证。",
              "这种分步取证规划将复杂诊断的平均大模型调用轮数从 9 轮压缩到 6 轮，同时避免模型脱离数据凭空编造结论。"
            ],
            tryPrompt: "那如果把目标 pH 换成 3.6 呢？"
          },
          messages: [
            {
              role: "user",
              text: "2026-04-08 15:00 目标 3.7，原始 pH 偏高为什么还减酸？"
            },
            {
              role: "trace",
              summary: "工具调用 · 预测浓硫酸加药量 · 已返回",
              details:
                'predict_hs_dosage({"as_of": "2026-04-08 15:00", "ph_target": 3.7})\n-> 去趋势平滑偏差 < 0，建议小幅减酸并触发步长限幅校验'
            },
            {
              role: "trace",
              summary: "工具调用 · 检索工艺知识库 · 已返回",
              details:
                'search_knowledge({"query": "原始 pH 偏高 减酸 去趋势平滑偏差"})\n-> 命中《芬顿加药控制策略》§3.2 偏差方向判定规则'
            },
            {
              role: "assistant",
              text: "加药方向并非直接拿**原始瞬时 pH**与目标值 `3.7` 做减法，而是依据**去趋势后的平滑偏差**判定：\n\n- 该时刻原始 `in1_ph` 虽略高于 `3.7`，但受进水流量波动与探头短时噪声影响，去趋势平滑后的有效偏差仍偏向过酸一侧；\n- 因此模型结合两道限幅（均值安全区间 + 相对上一周期最大步长）输出小幅减酸指令，避免在滞后环节中引发 pH 超调。"
            }
          ]
        },
        {
          id: "probe",
          title: "fenton3_ph 能用于控制吗？",
          dot: "muted",
          guide: {
            title: "RAG 工艺知识库检索",
            paragraphs: [
              "现场工艺相关问题的回答均采用 RAG（检索增强生成），您的问题会先与工艺文档知识库中的章节内容进行语义与关键词匹配，模型再基于检索证据作答。",
              "知识库按标题层级切分并保留章节出处，确保运维人员看到的每一条工艺建议都有据可查、不产生幻觉。"
            ],
            tryPrompt: "加药模型的两道限幅分别是什么？"
          },
          messages: [
            {
              role: "user",
              text: "fenton3_ph 能用于控制吗？"
            },
            {
              role: "trace",
              summary: "工具调用 · 检索工艺知识库 · 已返回",
              details:
                'search_knowledge({"query": "fenton3_ph 探头 控制"})\n-> 命中《现场仪表与点位说明》§2.1 芬顿反应区探头状态'
            },
            {
              role: "assistant",
              text: "**不能直接用于闭环控制。**\n\n根据知识库《现场仪表与点位说明》记录：\n- `fenton3_ph` 探头存在**钝化现象**，响应滞后且漂移明显，仅可作为辅助参考趋势；\n- 实际加酸闭环控制应以加酸后管道测点 `in1_ph` 结合进水流量 `in_flo` 的特征对齐结果为准。"
            }
          ]
        },
        {
          id: "prediction",
          title: "预测 2026-04-08 14:00 药耗",
          dot: "muted",
          guide: {
            title: "联动工业时序预测模型",
            paragraphs: [
              "除了文档问答，Agent 还通过 MCP 协议直接接入了真实训练好的 LightGBM 时序加药预测模型与安全限幅后处理模块。",
              "您可以直接提问不同时间点或不同目标 pH 值，Agent 会实时拉取对应时段传感器数据并调用模型计算建议药耗。"
            ],
            tryPrompt: "对比 2026-04-08 14:00 目标 3.6 和 3.8 的下发值"
          },
          messages: [
            {
              role: "user",
              text: "2026-04-08 14:00，目标 3.6，模型给多少药耗？"
            },
            {
              role: "trace",
              summary: "工具调用 · 预测浓硫酸加药量 · 已返回",
              details:
                'predict_hs_dosage({"as_of": "2026-04-08 14:00", "ph_target": 3.6})\n-> 读取合成时序窗口、构建滞后与流量交互特征、执行 LightGBM 推理与安全限幅'
            },
            {
              role: "assistant",
              text: "已基于 `2026-04-08 14:00` 工况窗口完成特征对齐与 LightGBM 推理，输出经多层安全限幅后的 `final_hs_per` 建议药耗。\n\n您可以点击右侧按钮或直接在下方输入，体验不同目标 pH 下的实时模型对比计算。"
            }
          ]
        },
        {
          id: "approval",
          title: "下发硫酸加药（人工审批）",
          dot: "muted",
          guide: {
            title: "写操作人工审批门禁",
            paragraphs: [
              "用户的安全始终是第一位的。为了保障产线能够安全稳定地运行，所有重要的写操作工具在执行之前，都需要拥有权限的用户完成人工审批。",
              "您可以点击下方按钮或在对话框中输入下发指令，亲自测试「中断拦截 → 人工批准/拒绝 → 断点恢复」的完整审批流程。"
            ],
            tryPrompt: "按目标 3.8，以 2026-04-08 14:00 工况下发硫酸加药"
          },
          messages: [
            {
              role: "user",
              text: "按目标 3.8，以 2026-04-08 14:00 工况下发硫酸加药"
            },
            {
              role: "trace",
              summary: "工具调用 · 预测浓硫酸加药量 · 已返回",
              details: "predict_hs_dosage 计算目标 3.8 对应的安全设定值"
            },
            {
              role: "trace",
              summary: "工具调用 · 下发浓硫酸加药设定值 · 等待人工审批",
              details: "submit_hs_dosage 属于写操作，LangGraph 自动中断并等待人工确认（绑定参数唯一键防重复执行）"
            },
            {
              role: "assistant",
              text: "所有涉及设备写入的动作（`submit_hs_dosage`）均在 LangGraph 图中设置了**写前人工审批门禁**与幂等去重键。在公开演示环境中审批通过后仅执行模拟记录，不会写入真实产线。\n\n点击右侧的「一键体验提问」，即可亲自触发并操作真实的审批卡片。"
            }
          ]
        }
      ]
    },
    en: {
      newChat: "New chat",
      recents: "Recents",
      placeholder: "Ask a wastewater process or diagnosis question…",
      modelLabel: "DeepSeek · LangGraph · MCP",
      safetyNote: "Synthetic telemetry · Human approval required for writes",
      statusChecking: "Checking API…",
      statusOnline: "Live",
      statusOffline: "Offline · Showing saved traces",
      running: "Calling MCP tools & reasoning…",
      waitingApproval: "Waiting for human approval…",
      approveTitle: "Human-in-the-Loop Approval",
      approveBtn: "Approve Execution",
      rejectBtn: "Reject",
      approvedLabel: "Approved (simulation logged, no PLC write)",
      rejectedLabel: "Write action rejected",
      toolPrefix: "Tool Call",
      toolPending: "Running…",
      toolDone: "Returned",
      toolError: "Failed",
      guideKicker: "About This Scenario",
      tryPromptLabel: "Try this prompt",
      newThreadTitle: "New conversation",
      newGuide: {
        title: "Live Agent Sandbox",
        paragraphs: [
          "Connected to the live FastAPI + LangGraph backend running on a cloud VPS. The agent autonomously plans and invokes MCP industrial tools as needed.",
          "Try asking about Fenton process rules, querying synthetic telemetry (2026-04-02 to 2026-04-08), forecasting dosage, or testing the approval gate."
        ],
        tryPrompt: "Compare dosing setpoints for target pH 3.6 vs 3.8 at 2026-04-08 14:00"
      },
      welcomeHint: "Send a question below to experience live DeepSeek + LangGraph + MCP tool calling.",
      presets: [
        {
          id: "diagnosis",
          title: "Why reduce acid when raw pH is high?",
          dot: "accent",
          guide: {
            title: "Multi-Tool Diagnostic Planning",
            paragraphs: [
              "Industrial anomalies rarely have a single-source explanation. The agent first runs the time-series forecasting model to verify live operating conditions, then cross-checks process documentation.",
              "Structured diagnostic planning cut complex troubleshooting from 9 to 6 LLM turns while grounding every explanation in real evidence."
            ],
            tryPrompt: "What if we change the target pH to 3.6 instead?"
          },
          messages: [
            {
              role: "user",
              text: "At 2026-04-08 15:00 with target pH 3.7, why does the model reduce acid even though raw pH is above 3.7?"
            },
            {
              role: "trace",
              summary: "Tool Call · Predict Sulfuric Acid Dosage · Returned",
              details:
                'predict_hs_dosage({"as_of": "2026-04-08 15:00", "ph_target": 3.7})\n-> Detrended smoothed deviation < 0; recommends slight acid reduction within step clamp'
            },
            {
              role: "trace",
              summary: "Tool Call · Search Process Knowledge Base · Returned",
              details:
                'search_knowledge({"query": "raw pH detrended deviation direction"})\n-> Matched Fenton Dosing Control Policy §3.2'
            },
            {
              role: "assistant",
              text: "Dosing direction is determined by the **detrended smoothed deviation**, not a naive subtraction of raw instantaneous pH against `3.7`:\n\n- Although raw `in1_ph` momentarily reads above `3.7`, transient flow disturbance and sensor noise mask an underlying over-acidified trend;\n- Applying both safety clamps (mean bounds + step-change limit), the model recommends a slight acid reduction to avoid pH overshoot after process lag."
            }
          ]
        },
        {
          id: "probe",
          title: "Can fenton3_ph be used for control?",
          dot: "muted",
          guide: {
            title: "RAG Process Knowledge Retrieval",
            paragraphs: [
              "All plant-process questions are answered via RAG (Retrieval-Augmented Generation): your query is matched against structured process documentation before the model drafts an evidence-backed response.",
              "Documents are chunked by Markdown heading hierarchy with section provenance preserved to prevent hallucinations."
            ],
            tryPrompt: "What are the two safety clamps in the dosing model?"
          },
          messages: [
            { role: "user", text: "Can fenton3_ph be used for closed-loop control?" },
            {
              role: "trace",
              summary: "Tool Call · Search Process Knowledge Base · Returned",
              details: 'search_knowledge({"query": "fenton3_ph probe passivation"})\n-> Matched Plant Instrumentation Guide §2.1'
            },
            {
              role: "assistant",
              text: "**No — it should not be used for closed-loop control.**\n\nPer the process knowledge base:\n- `fenton3_ph` suffers from **probe passivation**, causing sluggish response and drift;\n- Closed-loop acid dosing should rely on post-dosing pipeline sensor `in1_ph` lag-aligned with influent flow `in_flo`."
            }
          ]
        },
        {
          id: "prediction",
          title: "Forecast dosage at 2026-04-08 14:00",
          dot: "muted",
          guide: {
            title: "Live Time-Series ML Integration",
            paragraphs: [
              "Beyond Q&A, the agent connects via MCP to a production LightGBM chemical-dosing model with multi-layer safety clamping.",
              "Ask about any timestamp or target pH to trigger live feature alignment and setpoint forecasting."
            ],
            tryPrompt: "Compare dosing setpoints for target pH 3.6 vs 3.8 at 2026-04-08 14:00"
          },
          messages: [
            { role: "user", text: "What sulfuric acid dosage does the model predict for 2026-04-08 14:00 at target pH 3.6?" },
            {
              role: "trace",
              summary: "Tool Call · Predict Sulfuric Acid Dosage · Returned",
              details: 'predict_hs_dosage({"as_of": "2026-04-08 14:00", "ph_target": 3.6})\n-> Loaded synthetic telemetry window, aligned lags, ran LightGBM + safety clamping'
            },
            {
              role: "assistant",
              text: "Computed lag-aligned features for the `2026-04-08 14:00` telemetry window and predicted the clamped `final_hs_per` setpoint.\n\nUse the prompt button on the right or type below to compare target pH scenarios live."
            }
          ]
        },
        {
          id: "approval",
          title: "Dispatch dosing (HITL approval)",
          dot: "muted",
          guide: {
            title: "Human-in-the-Loop Safety Gate",
            paragraphs: [
              "Plant safety always comes first. To keep industrial lines stable and safe, every write-action tool pauses before execution until an authorized operator explicitly approves it.",
              "Click the prompt button below to test the full Pause → Approve/Reject → Checkpoint Resume workflow live."
            ],
            tryPrompt: "Dispatch sulfuric acid dosing for 2026-04-08 14:00 with target pH 3.8"
          },
          messages: [
            { role: "user", text: "Dispatch sulfuric acid dosing for 2026-04-08 14:00 with target pH 3.8" },
            {
              role: "trace",
              summary: "Tool Call · Predict Sulfuric Acid Dosage · Returned",
              details: "predict_hs_dosage computes safe setpoint for target pH 3.8"
            },
            {
              role: "trace",
              summary: "Tool Call · Dispatch Sulfuric Acid Setpoint · Waiting approval",
              details: "submit_hs_dosage triggers a LangGraph interrupt for human confirmation with an idempotent key"
            },
            {
              role: "assistant",
              text: "Every write action (`submit_hs_dosage`) pauses at a **human-in-the-loop approval gate** with parameter-bound idempotency keys. In this public demo, approving logs a safe simulation without touching live PLCs.\n\nClick the prompt button on the right to trigger a live approval card."
            }
          ]
        }
      ]
    }
  };

  let state = {
    lang: "zh",
    apiOnline: null,
    activeThreadId: "diagnosis",
    busy: false,
    threads: {},
    activeEventSource: null
  };

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatToolLabel(rawName, statusText) {
    const c = COPY[state.lang];
    const map = TOOL_LABELS[state.lang] || {};
    const label = map[rawName] || rawName || (state.lang === "zh" ? "工具" : "Tool");
    return `${c.toolPrefix} · ${label} · ${statusText}`;
  }

  function splitTableRow(line) {
    const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
    return trimmed.split("|").map((cell) => cell.trim());
  }

  function isTableDivider(line) {
    const trimmed = line.trim();
    if (!trimmed.includes("|")) return false;
    const cells = splitTableRow(trimmed);
    return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
  }

  function isTableLine(line) {
    const trimmed = line.trim();
    return trimmed.startsWith("|") && trimmed.endsWith("|") && trimmed.length > 2;
  }

  function renderSimpleMarkdown(md) {
    const lines = String(md || "").split(/\r?\n/);
    let html = "";
    let listTag = null;
    let inCode = false;
    let codeBuf = [];

    const inline = (txt) =>
      esc(txt)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

    const closeList = () => {
      if (listTag) {
        html += `</${listTag}>`;
        listTag = null;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      if (raw.trim().startsWith("```")) {
        if (inCode) {
          html += `<pre class="cw-code"><code>${esc(codeBuf.join("\n"))}</code></pre>`;
          codeBuf = [];
          inCode = false;
        } else {
          closeList();
          inCode = true;
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(raw);
        continue;
      }

      const trimmed = raw.trim();
      if (!trimmed) {
        closeList();
        continue;
      }

      // GFM Pipe Table (handles both tight rows and blank-line-separated rows)
      if (isTableLine(trimmed)) {
        let nextIdx = i + 1;
        while (nextIdx < lines.length && !lines[nextIdx].trim()) nextIdx++;
        if (nextIdx < lines.length && isTableDivider(lines[nextIdx])) {
          closeList();
          const headers = splitTableRow(trimmed);
          const rows = [];
          let j = nextIdx + 1;
          while (j < lines.length) {
            if (!lines[j].trim()) {
              let peek = j + 1;
              while (peek < lines.length && !lines[peek].trim()) peek++;
              if (peek < lines.length && isTableLine(lines[peek]) && !isTableDivider(lines[peek])) {
                j = peek;
                continue;
              }
              break;
            }
            if (!isTableLine(lines[j])) break;
            rows.push(splitTableRow(lines[j]));
            j++;
          }
          html += `<div class="cw-table-wrap"><table class="cw-table"><thead><tr>${headers
            .map((h) => `<th>${inline(h)}</th>`)
            .join("")}</tr></thead><tbody>${rows
            .map((r) => `<tr>${r.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`)
            .join("")}</tbody></table></div>`;
          i = j - 1;
          continue;
        }
      }

      if (/^[-*•]\s+/.test(trimmed)) {
        if (listTag !== "ul") {
          closeList();
          html += '<ul class="cw-ul">';
          listTag = "ul";
        }
        html += `<li>${inline(trimmed.replace(/^[-*•]\s+/, ""))}</li>`;
      } else if (/^\d+\.\s+/.test(trimmed)) {
        if (listTag !== "ol") {
          closeList();
          html += '<ol class="cw-ol">';
          listTag = "ol";
        }
        html += `<li>${inline(trimmed.replace(/^\d+\.\s+/, ""))}</li>`;
      } else if (/^#{1,4}\s+/.test(trimmed)) {
        closeList();
        html += `<p class="cw-heading">${inline(trimmed.replace(/^#{1,4}\s+/, ""))}</p>`;
      } else {
        closeList();
        html += `<p>${inline(trimmed)}</p>`;
      }
    }

    closeList();
    if (inCode && codeBuf.length) {
      html += `<pre class="cw-code"><code>${esc(codeBuf.join("\n"))}</code></pre>`;
    }
    return html;
  }

  function ensureThreads(lang) {
    if (!state.threads[lang]) {
      const map = {};
      COPY[lang].presets.forEach((p) => {
        map[p.id] = {
          id: p.id,
          title: p.title,
          dot: p.dot,
          guide: p.guide,
          sessionId: null,
          messages: p.messages.map((m) => ({ ...m }))
        };
      });
      state.threads[lang] = map;
    }
    return state.threads[lang];
  }

  function getActiveThread() {
    const map = ensureThreads(state.lang);
    if (!map[state.activeThreadId]) {
      state.activeThreadId = Object.keys(map)[0];
    }
    return map[state.activeThreadId];
  }

  async function checkBackendReady() {
    try {
      const res = await fetch(`${API_BASE}/readyz`, { method: "GET" });
      state.apiOnline = res.ok;
    } catch (_) {
      state.apiOnline = false;
    }
    updateStatusBadge();
  }

  function updateStatusBadge() {
    const el = document.getElementById("cw-status");
    if (!el) return;
    const c = COPY[state.lang];
    el.classList.remove("is-online", "is-offline");
    if (state.apiOnline === true) {
      el.textContent = c.statusOnline;
      el.classList.add("is-online");
    } else if (state.apiOnline === false) {
      el.textContent = c.statusOffline;
      el.classList.add("is-offline");
    } else {
      el.textContent = c.statusChecking;
    }
  }

  function renderGuide() {
    const panel = document.getElementById("cw-guide");
    if (!panel) return;
    const c = COPY[state.lang];
    const thread = getActiveThread();
    const g = thread.guide || c.newGuide;

    panel.innerHTML = `
      <div class="cw-guide-kicker">${esc(c.guideKicker)}</div>
      <h4 class="cw-guide-title">${esc(g.title)}</h4>
      <div class="cw-guide-body">
        ${g.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      </div>
      ${
        g.tryPrompt
          ? `<div class="cw-guide-foot">
              <span class="cw-try-label">${esc(c.tryPromptLabel)}</span>
              <button type="button" class="cw-try-btn" id="cw-try-btn">${esc(g.tryPrompt)} ↗</button>
            </div>`
          : ""
      }
    `;

    const tryBtn = document.getElementById("cw-try-btn");
    if (tryBtn) {
      tryBtn.addEventListener("click", () => {
        if (state.busy) return;
        sendQuestion(g.tryPrompt);
      });
    }
  }

  function renderMessages() {
    const container = document.getElementById("cw-messages");
    const crumb = document.getElementById("cw-crumb-title");
    if (!container) return;

    const c = COPY[state.lang];
    const thread = getActiveThread();
    if (crumb) crumb.textContent = thread.title;

    if (!thread.messages.length) {
      container.innerHTML = `<div class="cw-welcome">${esc(c.welcomeHint)}</div>`;
      return;
    }

    container.innerHTML = thread.messages
      .map((m, idx) => {
        if (m.role === "user") {
          return `<div class="cw-msg cw-msg-user"><div class="cw-bubble-user">${esc(m.text)}</div></div>`;
        }
        if (m.role === "trace") {
          return `
            <details class="cw-trace" ${m.open ? "open" : ""}>
              <summary class="cw-trace-summary">${esc(m.summary)} <span class="cw-chev">›</span></summary>
              <pre class="cw-trace-pre">${esc(m.details || "")}</pre>
            </details>`;
        }
        if (m.role === "approval") {
          const decided = m.decision !== undefined;
          return `
            <div class="cw-approval" data-msg-idx="${idx}">
              <div class="cw-approval-head">${esc(c.approveTitle)}</div>
              <pre class="cw-trace-pre">${esc(JSON.stringify({ tool: m.request.tool, args: m.request.args }, null, 2))}</pre>
              ${
                decided
                  ? `<div class="cw-approval-result">${esc(m.decision ? c.approvedLabel : c.rejectedLabel)}</div>`
                  : `<div class="cw-approval-actions">
                      <button type="button" class="cw-btn-approve" data-turn="${esc(m.turnId)}" data-approval="${esc(m.request.approval_id)}" data-idx="${idx}" data-ok="true">${esc(c.approveBtn)}</button>
                      <button type="button" class="cw-btn-reject" data-turn="${esc(m.turnId)}" data-approval="${esc(m.request.approval_id)}" data-idx="${idx}" data-ok="false">${esc(c.rejectBtn)}</button>
                    </div>`
              }
            </div>`;
        }
        if (m.role === "thinking") {
          return `<div class="cw-thinking"><span class="cw-spinner"></span><span>${esc(m.text)}</span></div>`;
        }
        if (m.role === "error") {
          return `<div class="cw-error">${esc(m.text)}</div>`;
        }
        return `<div class="cw-msg cw-msg-assistant">${renderSimpleMarkdown(m.text)}</div>`;
      })
      .join("");

    container.querySelectorAll(".cw-btn-approve, .cw-btn-reject").forEach((btn) => {
      btn.addEventListener("click", () => {
        const turnId = btn.getAttribute("data-turn");
        const approvalId = btn.getAttribute("data-approval");
        const msgIdx = Number(btn.getAttribute("data-idx"));
        const approved = btn.getAttribute("data-ok") === "true";
        submitApproval(turnId, approvalId, approved, msgIdx);
      });
    });

    container.scrollTop = container.scrollHeight;
  }

  function renderSidebar() {
    const list = document.getElementById("cw-recents");
    if (!list) return;
    const threads = ensureThreads(state.lang);
    list.innerHTML = Object.values(threads)
      .map(
        (th) => `
        <button type="button" class="cw-recent-item ${th.id === state.activeThreadId ? "is-active" : ""}" data-tid="${esc(th.id)}">
          <span class="cw-dot ${th.dot === "accent" ? "is-accent" : ""}"></span>
          <span class="cw-recent-text">${esc(th.title)}</span>
        </button>`
      )
      .join("");

    list.querySelectorAll(".cw-recent-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.busy) return;
        state.activeThreadId = btn.getAttribute("data-tid");
        renderSidebar();
        renderMessages();
        renderGuide();
      });
    });
  }

  async function submitApproval(turnId, approvalId, approved, msgIdx) {
    const thread = getActiveThread();
    const msg = thread.messages[msgIdx];
    if (!msg) return;
    msg.decision = approved;
    renderMessages();

    try {
      const res = await fetch(
        `${API_BASE}/api/v1/turns/${encodeURIComponent(turnId)}/approvals/${encodeURIComponent(approvalId)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ approved, comment: "xinrun.win portfolio demo decision" })
        }
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        thread.messages.push({ role: "error", text: err.detail || `HTTP ${res.status}` });
        renderMessages();
      }
    } catch (e) {
      thread.messages.push({ role: "error", text: String(e) });
      renderMessages();
    }
  }

  async function sendQuestion(questionText) {
    if (state.busy || !questionText.trim()) return;
    const c = COPY[state.lang];
    const thread = getActiveThread();
    const text = questionText.trim();

    if (thread.messages.length === 0) {
      thread.title = text.length > 20 ? text.slice(0, 20) + "…" : text;
      renderSidebar();
    }

    thread.messages.push({ role: "user", text });
    const thinkingMsg = { role: "thinking", text: c.running };
    thread.messages.push(thinkingMsg);
    state.busy = true;
    setComposerDisabled(true);
    renderMessages();

    try {
      const payload = { question: text };
      if (thread.sessionId) payload.session_id = thread.sessionId;

      const res = await fetch(`${API_BASE}/api/v1/turns`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `HTTP ${res.status}`);
      }

      const turn = await res.json();
      thread.sessionId = turn.session_id;
      state.apiOnline = true;
      updateStatusBadge();

      const traceMap = new Map();
      const es = new EventSource(`${API_BASE}${turn.stream_url}`);
      state.activeEventSource = es;

      const finish = () => {
        const tIdx = thread.messages.indexOf(thinkingMsg);
        if (tIdx !== -1) thread.messages.splice(tIdx, 1);
        es.close();
        state.activeEventSource = null;
        state.busy = false;
        setComposerDisabled(false);
        renderMessages();
      };

      es.addEventListener("call", (e) => {
        const ev = JSON.parse(e.data);
        const traceObj = {
          role: "trace",
          summary: formatToolLabel(ev.name, c.toolPending),
          details: `${ev.name || "tool"}(${JSON.stringify(ev.args || {}, null, 2)})`
        };
        traceMap.set(ev.id, traceObj);
        const tIdx = thread.messages.indexOf(thinkingMsg);
        thread.messages.splice(tIdx !== -1 ? tIdx : thread.messages.length, 0, traceObj);
        renderMessages();
      });

      es.addEventListener("result", (e) => {
        const ev = JSON.parse(e.data);
        const traceObj = traceMap.get(ev.id);
        if (traceObj) {
          traceObj.summary = formatToolLabel(ev.name, ev.status === "error" ? c.toolError : c.toolDone);
          const preview = String(ev.text || "").slice(0, 600);
          traceObj.details += `\n\nresult:\n${preview}${String(ev.text || "").length > 600 ? "\n…(truncated)" : ""}`;
          renderMessages();
        }
      });

      es.addEventListener("approval_required", (e) => {
        const ev = JSON.parse(e.data);
        thinkingMsg.text = c.waitingApproval;
        const tIdx = thread.messages.indexOf(thinkingMsg);
        thread.messages.splice(tIdx !== -1 ? tIdx : thread.messages.length, 0, {
          role: "approval",
          turnId: turn.turn_id,
          request: ev.request
        });
        renderMessages();
      });

      es.addEventListener("approval_resolved", () => {
        thinkingMsg.text = c.running;
        renderMessages();
      });

      es.addEventListener("answer", (e) => {
        const ev = JSON.parse(e.data);
        const tIdx = thread.messages.indexOf(thinkingMsg);
        thread.messages.splice(tIdx !== -1 ? tIdx : thread.messages.length, 0, {
          role: "assistant",
          text: ev.text
        });
        renderMessages();
      });

      es.addEventListener("error", (e) => {
        if (e.data) {
          try {
            const ev = JSON.parse(e.data);
            thread.messages.push({ role: "error", text: ev.text || "Execution error" });
          } catch (_) {}
        } else if (es.readyState === EventSource.CLOSED) {
          finish();
        }
      });

      es.addEventListener("done", () => {
        finish();
      });
    } catch (err) {
      const tIdx = thread.messages.indexOf(thinkingMsg);
      if (tIdx !== -1) thread.messages.splice(tIdx, 1);
      thread.messages.push({ role: "error", text: err.message || String(err) });
      state.busy = false;
      setComposerDisabled(false);
      renderMessages();
    }
  }

  function setComposerDisabled(disabled) {
    const input = document.getElementById("cw-input");
    const btn = document.getElementById("cw-send");
    const tryBtn = document.getElementById("cw-try-btn");
    if (input) input.disabled = disabled;
    if (btn) btn.disabled = disabled;
    if (tryBtn) tryBtn.disabled = disabled;
  }

  function mount(containerEl, lang) {
    if (!containerEl) return;
    state.lang = lang === "en" ? "en" : "zh";
    const c = COPY[state.lang];
    ensureThreads(state.lang);

    containerEl.innerHTML = `
      <div class="copilot-window" id="copilot-window">
        <aside class="cw-sidebar">
          <div class="cw-winbar">
            <span class="cw-win-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <button type="button" class="cw-new-btn" id="cw-new-btn">+ ${esc(c.newChat)}</button>
          </div>
          <div class="cw-recents-label">${esc(c.recents)}</div>
          <div class="cw-recents" id="cw-recents"></div>
          <div class="cw-sidebar-foot">
            <span class="cw-status" id="cw-status">${esc(c.statusChecking)}</span>
          </div>
        </aside>

        <div class="cw-main">
          <div class="cw-topbar">
            <span class="cw-crumb-repo">wastewater-ai-copilot</span>
            <span class="cw-crumb-sep">/</span>
            <span class="cw-crumb-title" id="cw-crumb-title"></span>
          </div>

          <div class="cw-messages" id="cw-messages"></div>

          <form class="cw-composer" id="cw-form">
            <div class="cw-input-row">
              <input
                type="text"
                id="cw-input"
                class="cw-input"
                maxlength="2000"
                autocomplete="off"
                placeholder="${esc(c.placeholder)}"
              />
              <button type="submit" id="cw-send" class="cw-send-btn" aria-label="Send">↵</button>
            </div>
            <div class="cw-composer-foot">
              <span class="cw-safety">${esc(c.safetyNote)}</span>
              <span class="cw-model">${esc(c.modelLabel)}</span>
            </div>
          </form>
        </div>

        <aside class="cw-guide" id="cw-guide" aria-label="Scenario Guide"></aside>
      </div>
    `;

    document.getElementById("cw-new-btn").addEventListener("click", () => {
      if (state.busy) return;
      const threads = ensureThreads(state.lang);
      const id = "custom-" + Date.now();
      threads[id] = {
        id,
        title: c.newThreadTitle,
        dot: "accent",
        guide: c.newGuide,
        sessionId: null,
        messages: []
      };
      state.activeThreadId = id;
      renderSidebar();
      renderMessages();
      renderGuide();
      document.getElementById("cw-input")?.focus();
    });

    document.getElementById("cw-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("cw-input");
      const val = input.value;
      if (!val.trim() || state.busy) return;
      input.value = "";
      sendQuestion(val);
    });

    renderSidebar();
    renderMessages();
    renderGuide();
    if (state.apiOnline === null) {
      checkBackendReady();
    } else {
      updateStatusBadge();
    }
  }

  window.WastewaterCopilotWidget = { mount };
})();
