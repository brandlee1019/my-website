/**
 * Bilingual portfolio & resume data for Xinrun Li (李欣润).
 *
 * To add GitHub open-source projects later, simply append items to
 * `SITE_DATA.zh.openSource.items` and `SITE_DATA.en.openSource.items`.
 * Each item supports:
 *   { name, repoUrl, demoUrl?, description, language, tags: [], highlight? }
 */

window.SITE_DATA = {
  profile: {
    email: "lixinrun@foxmail.com",
    githubUrl: "https://github.com/brandlee1019",
    githubHandle: "brandlee1019",
    domain: "xinrun.win"
  },

  zh: {
    meta: {
      title: "李欣润 — AI Agent 与工业算法工程师",
      description:
        "李欣润（Xinrun Li）个人主页与简历。佛罗里达大学 ECE 硕士，专注 LLM Agent 系统架构、混合 RAG 检索与工业时序闭环控制算法落地。"
    },
    nav: {
      brand: "李欣润",
      brandSub: "XINRUN LI",
      links: [
        { id: "projects", label: "核心项目" },
        { id: "experience", label: "工作经历" },
        { id: "skills", label: "技术栈" },
        { id: "opensource", label: "开源项目" },
        { id: "education", label: "教育背景" }
      ],
      themeLight: "浅色模式",
      themeDark: "深色模式"
    },
    hero: {
      eyebrow: "AI AGENT & INDUSTRIAL ALGORITHM ENGINEER",
      name: "李欣润",
      role: "AI Agent 与工业算法工程师",
      summary:
        "佛罗里达大学电子与计算机工程（人工智能方向）硕士。专注于大模型 Agent 编排、混合 RAG 检索评测，以及工业时序预测与自适应 PID 闭环控制算法的生产级落地。",
      actions: {
        copyEmail: "复制邮箱",
        emailCopied: "已复制邮箱",
        github: "GitHub 主页",
        viewProjects: "查看核心项目"
      },
      metrics: [
        {
          value: "100%",
          label: "Agent 回归评测合规率",
          detail: "40 题自动化轨迹与审批基线"
        },
        {
          value: "12%",
          label: "工业药剂综合成本节降",
          detail: "单月节省药剂成本超 20 万元"
        },
        {
          value: "99.5%",
          label: "溶解氧闭环控制精度",
          detail: "稳定落在目标值 ±0.2 mg/L 内"
        },
        {
          value: "−26.8%",
          label: "复杂诊断端到端耗时降低",
          detail: "LLM 调用轮数由 9 轮降至 6 轮"
        }
      ]
    },
    sections: {
      projects: {
        index: "01",
        title: "核心工程项目",
        subtitle: "从算法建模、Agent 编排到工业现场交付与量化验收的完整闭环。"
      },
      experience: {
        index: "02",
        title: "工作经历",
        subtitle: "工业 AI 算法研发与大模型 Agent 生产落地经验。"
      },
      skills: {
        index: "03",
        title: "技术栈与核心能力",
        subtitle: "横跨大模型应用工程、时序机器学习、闭环控制与跨文化技术协作。"
      },
      opensource: {
        index: "04",
        title: "GitHub 开源项目",
        subtitle: "后续开源仓库、技术 Demo 与工程模板将陆续同步至此。"
      },
      education: {
        index: "05",
        title: "教育背景与资质",
        subtitle: "人工智能、计算机系统与机电控制交叉背景。"
      }
    },
    projects: [
      {
        id: "wastewater-agent",
        number: "01",
        category: "LLM Agent · RAG · Production",
        title: "工业污水处理智能运维及工艺知识问答系统",
        role: "核心成员",
        period: "2026.05 – 2026.08",
        overview:
          "工艺知识问答与智能运维一体化 Agent 平台。基于大型污水处理厂工艺文档与历史工况数据构建领域知识库，支持自然语言查询工艺规范与故障机理，并联动时序预测模型实现异常研判与参数调优推荐。",
        outcomes: [
          { value: "3 厂 / 8 产线", label: "试点推广规模，服务 60+ 工程师，日均调用 300+" },
          { value: "0.89 → 1.00", label: "Hit@3（默认向量 146ms / hybrid+rerank）" },
          { value: "−21.5%", label: "上下文摘要压缩降低单会话 Input Token 消耗" },
          { value: "100%", label: "40 题自动化回归轨迹与写操作审批合规率" }
        ],
        modules: [
          {
            title: "知识库与混合检索体系",
            detail:
              "按 Markdown 标题层级切分文档并保留章节路径与版本，支持增量重建与旧版本淘汰；基于 pgvector、FastEmbed 与 BM25 实现双路召回，对比验证单路、RRF 融合与 CrossEncoder 重排序策略。"
          },
          {
            title: "Agent 编排与上下文管理",
            detail:
              "基于 DeepSeek 与 LangGraph 构建 ReAct 状态图与条件路由，设计分步取证规划与证据完备性校验；通过 MCP 接入历史工况、时序预测与检索工具（参数校验、轮数上限、超时重试），结合 State 继承、上下文摘要压缩与 PostgreSQL 检查点支持断点续跑。"
          },
          {
            title: "人工审批、可观测与部署",
            detail:
              "在 LangGraph 中接入写操作前人工审批节点，基于数据库唯一键实现幂等去重；接入 Langfuse 实现全链路脱敏 Trace；基于 FastAPI + SSE 封装异步流式接口，配合并发上限、滑动窗口限流、会话互斥与 Docker 容器化部署。"
          },
          {
            title: "端到端评测与迭代闭环",
            detail:
              "搭建自动化评测流水线校验工具轨迹、审批结果与延迟/Token 基线，沉淀 Bad Case 回归集；构建答案正确性与引用支持度双维度 LLM-as-a-Judge 评分体系，并在独立留出集验证一致性。"
          }
        ],
        tags: ["DeepSeek", "LangGraph", "MCP", "pgvector", "BM25", "CrossEncoder", "FastAPI", "SSE", "Langfuse", "Docker"]
      },
      {
        id: "fenton-dosing",
        number: "02",
        category: "Time-Series ML · Closed-Loop Control",
        title: "大型国企污水厂芬顿工艺 AI 智能加药优化项目",
        role: "算法负责人",
        period: "2026.03 – 2026.05",
        overview:
          "面向日处理规模约 3 万吨的污水处理工艺产线，开发多药剂智能加药系统。结合现场传感器与历史投加数据实时预测建议投加量，经安全限幅与偏差修正后对接工业物联网平台实现闭环跟踪。",
        outcomes: [
          { value: "−12%", label: "综合药剂成本节降（相比人工调控）" },
          { value: "> 20 万元/月", label: "单月药剂成本直接节省" },
          { value: "3 万吨/日", label: "通过验收并稳定投运的产线规模" }
        ],
        modules: [
          {
            title: "多源时序特征工程",
            detail:
              "使用 Python/Pandas 完成 pH、流量、药剂投加量等多源时序数据清洗与时滞对齐，构建滚动时序统计特征、流量交互特征及工艺机理特征。"
          },
          {
            title: "小样本建模与安全后处理",
            detail:
              "基于 LightGBM 搭建硫酸吨水药耗预测模型，结合 Optuna 约束搜索空间抑制小样本过拟合；设计多层限幅与偏差修正策略，兼顾预测精度与工业生产安全。"
          },
          {
            title: "自适应 PID 闭环控制与下发",
            detail:
              "设计与预测算法联动的自适应 PID 控稳系统，以最优吨水药耗为设定值实现闭环跟踪；对接阿里云工业物联网平台打通采集—推理—下发全链路。"
          }
        ],
        tags: ["Python", "Pandas", "LightGBM", "Optuna", "Adaptive PID", "Alibaba Cloud IIoT", "SQL"]
      },
      {
        id: "precision-aeration",
        number: "03",
        category: "Industrial AI · Precision Control",
        title: "大型造纸企业污水处理 AI 精确曝气优化项目",
        role: "算法负责人",
        period: "2026.04 – 2026.06",
        overview:
          "面向造纸废水好氧池曝气调节场景，针对风机能耗高、溶解氧依赖人工经验调节的问题，开发智能曝气优化系统，动态预测风机流量设定值并联动现场设备闭环调节。",
        outcomes: [
          { value: "2.01 mg/L", label: "连续投运溶解氧均值（目标 2.0 mg/L）" },
          { value: "86.5% / 99.5%", label: "±0.1 mg/L 与 ±0.2 mg/L 偏差内占比" },
          { value: "0.064", label: "溶解氧标准差，±0.3 外为 0%，全程无超调" }
        ],
        modules: [
          {
            title: "好氧池供氧特征表征",
            detail:
              "完成进水流量、DO 溶解氧浓度、曝气口压力与风机流量设定值等多源时序数据的采集、清洗与特征工程，准确刻画好氧池实时供氧需求。"
          },
          {
            title: "实时设定值预测算法",
            detail:
              "主导研发基于随机森林模型的曝气风机最优流量设定值实时预测算法，以现场溶解氧目标值为基准，结合工况变化动态输出风机流量设定值。"
          },
          {
            title: "设备联动闭环控稳",
            detail:
              "设计与预测算法联动的自适应 PID 控稳系统，对接工业物联网平台实现风机与电动阀指令自动下发，项目已通过客户验收并稳定运行。"
          }
        ],
        tags: ["Python", "scikit-learn", "Random Forest", "Adaptive PID", "Time-Series", "Industrial IoT"]
      }
    ],
    experience: [
      {
        company: "小鲲智能技术（广州）有限公司",
        location: "广州",
        role: "算法工程师",
        period: "2026.01 – 2026.09",
        highlights: [
          {
            lead: "Agent 开发与现场交付",
            text: "负责工业污水处理工艺助手核心引擎开发，基于 DeepSeek 与 LangGraph 实现多步工具调用、多轮状态管理与写操作人工审批；通过 MCP 接入业务工具，承担混合 RAG 知识库建设、FastAPI 服务封装与端到端评测，并完成现场试点交付。"
          },
          {
            lead: "时序预测模型研发与闭环控制",
            text: "使用 Python/Pandas 完成传感器时序数据清洗、时滞对齐与特征工程，基于 LightGBM、XGBoost 与 LSTM 开发多场景投加量预测算法，结合自适应 PID 实现投加量闭环跟踪，显著降低药剂成本。"
          },
          {
            lead: "数据集成与系统落地",
            text: "使用 SQL 整合设备工况、水质仪表、离线化验与运维日志，接入阿里云工业物联网平台，打通数据采集、在线推理与控制指令下发全链路。"
          }
        ]
      }
    ],
    skills: [
      {
        category: "Agent 与大模型工程",
        items: ["DeepSeek", "LangGraph", "ReAct / Planning", "MCP", "Hybrid RAG (pgvector / BM25 / RRF / CrossEncoder)", "Langfuse", "LLM-as-a-Judge", "FastAPI & SSE", "Dify"]
      },
      {
        category: "机器学习与闭环控制",
        items: ["Python", "Pandas", "scikit-learn", "LightGBM", "XGBoost", "PyTorch", "TensorFlow", "OpenCV", "时序特征工程", "自适应 PID 控制"]
      },
      {
        category: "工程交付与基础设施",
        items: ["Linux", "Docker", "PostgreSQL", "MySQL / SQL", "Git", "RESTful API", "阿里云工业物联网平台", "端到端回归评测"]
      },
      {
        category: "英语与跨文化协作",
        items: ["TOEFL 91–100", "GRE 320–330", "大学英语六级 (CET-6)", "英文技术论文读写", "流利英语技术交流"]
      }
    ],
    openSource: {
      emptyTitle: "开源项目整理中",
      emptyDescription:
        "目前正在整理 AI Agent、RAG 评测流水线与机器学习相关代码仓库，上传至 GitHub 后将第一时间在此展示代码、架构说明与在线演示。",
      ctaLabel: "访问 GitHub (@brandlee1019)",
      items: []
    },
    education: [
      {
        school: "佛罗里达大学 (University of Florida)",
        degree: "硕士 · 电子与计算机工程（人工智能方向）",
        period: "2023 – 2025",
        honors: "工程学院成就奖学金 (Engineering Achievement Award Scholarship)",
        coursework: "机器学习、深度学习、计算机视觉、模式识别、计算机系统设计原理、计算机通信、高级数据结构"
      },
      {
        school: "华北电力大学",
        degree: "本科 · 机械电子工程",
        period: "2019 – 2023",
        honors: "专业排名前 10%、校级三好学生、校级二等奖学金、全国大学生机械创新设计大赛国家二等奖、河北省大学生机器人大赛省三等奖",
        coursework: "机电系统设计、微机原理与应用、电子技术基础、传感器技术、测试与测量技术、机械设计"
      }
    ],
    footer: {
      note: "专注于可靠的 AI Agent 系统与可落地的工业智能算法。",
      backToTop: "返回顶部"
    }
  },

  en: {
    meta: {
      title: "Xinrun Li — AI Agent & Industrial Algorithm Engineer",
      description:
        "Personal portfolio and resume of Xinrun Li. M.S. in ECE (AI Concentration) at University of Florida. Focused on LLM Agent orchestration, hybrid RAG, and industrial time-series closed-loop control."
    },
    nav: {
      brand: "Xinrun Li",
      brandSub: "XINRUN.WIN",
      links: [
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "skills", label: "Skills" },
        { id: "opensource", label: "Open Source" },
        { id: "education", label: "Education" }
      ],
      themeLight: "Light mode",
      themeDark: "Dark mode"
    },
    hero: {
      eyebrow: "AI AGENT & INDUSTRIAL ALGORITHM ENGINEER",
      name: "Xinrun Li",
      role: "AI Agent & Industrial Algorithm Engineer",
      summary:
        "M.S. in Electrical & Computer Engineering (AI Concentration), University of Florida. Building production LLM Agent systems with LangGraph, MCP, and hybrid RAG alongside real-time industrial time-series forecasting and closed-loop control.",
      actions: {
        copyEmail: "Copy Email",
        emailCopied: "Email Copied",
        github: "GitHub Profile",
        viewProjects: "Explore Projects"
      },
      metrics: [
        {
          value: "100%",
          label: "Agent Compliance Rate",
          detail: "40-case trajectory & approval baseline"
        },
        {
          value: "12%",
          label: "Chemical Cost Reduction",
          detail: ">200K CNY saved per month in production"
        },
        {
          value: "99.5%",
          label: "DO Control Precision",
          detail: "Maintained within ±0.2 mg/L of target"
        },
        {
          value: "−26.8%",
          label: "Diagnostic Latency Cut",
          detail: "Complex LLM turns reduced from 9 to 6"
        }
      ]
    },
    sections: {
      projects: {
        index: "01",
        title: "Selected Engineering Projects",
        subtitle: "Production systems spanning LLM agent orchestration, hybrid retrieval, and real-time industrial control."
      },
      experience: {
        index: "02",
        title: "Work Experience",
        subtitle: "Hands-on delivery across industrial AI algorithms, LLM agents, and cross-border engineering."
      },
      skills: {
        index: "03",
        title: "Technical Stack",
        subtitle: "Full-lifecycle capabilities from agent workflows and ML modeling to production deployment."
      },
      opensource: {
        index: "04",
        title: "Open Source & GitHub",
        subtitle: "Selected repositories, technical demos, and reproducible tooling."
      },
      education: {
        index: "05",
        title: "Education & Credentials",
        subtitle: "Cross-disciplinary foundation in AI, computer systems, and mechatronic control."
      }
    },
    projects: [
      {
        id: "wastewater-agent",
        number: "01",
        category: "LLM Agent · RAG · Production",
        title: "Industrial Wastewater AI Operations & Process Copilot",
        role: "Core Member",
        period: "May 2026 – Aug 2026",
        overview:
          "Production AI Agent platform uniting process knowledge Q&A with time-series anomaly diagnosis and setpoint recommendations, piloted across 3 large wastewater plants (8 process lines, 60+ engineers, 300+ daily calls).",
        outcomes: [
          { value: "3 Plants / 8 Lines", label: "60+ engineers served, 300+ daily production calls" },
          { value: "0.89 → 1.00", label: "Hit@3 (146 ms dense default / hybrid + rerank)" },
          { value: "−21.5%", label: "Input token reduction via turn-level compression" },
          { value: "100%", label: "Trajectory & approval compliance on 40-case baseline" }
        ],
        modules: [
          {
            title: "Hybrid RAG & Incremental Indexing",
            detail:
              "Built Markdown heading-aware chunking with transactional incremental re-indexing and stale-chunk invalidation on pgvector, FastEmbed, and BM25, benchmarked across dense, RRF fusion, and CrossEncoder reranking."
          },
          {
            title: "Agent Orchestration & Diagnostic Planning",
            detail:
              "Architected a DeepSeek + LangGraph ReAct workflow with structured multi-step diagnostic planning and completeness checks, cutting complex diagnosis LLM turns from 9 to 6 and latency by 26.8%."
          },
          {
            title: "MCP Tooling, Safety & Service Delivery",
            detail:
              "Integrated telemetry, forecasting, and RAG tools via MCP with schema validation, step caps, and timeout retries; added pre-write human approval gates with parameter-bound idempotency keys, PostgreSQL checkpoints, metadata-only Langfuse tracing, and async FastAPI/SSE Docker services."
          },
          {
            title: "Automated Evaluation & Regression",
            detail:
              "Built an end-to-end evaluation pipeline tracking tool trajectories, approval accuracy, and latency/token baselines; curated a failure-case regression suite and calibrated a two-dimensional LLM-as-a-Judge rubric validated on an independent holdout set."
          }
        ],
        tags: ["DeepSeek", "LangGraph", "MCP", "pgvector", "BM25", "CrossEncoder", "FastAPI", "SSE", "Langfuse", "Docker"]
      },
      {
        id: "fenton-dosing",
        number: "02",
        category: "Time-Series ML · Closed-Loop Control",
        title: "AI Chemical Dosing Optimization for Fenton Process",
        role: "Algorithm Lead",
        period: "Mar 2026 – May 2026",
        overview:
          "Real-time multi-chemical dosing control system for a 30,000 tons/day state-owned industrial wastewater line, predicting optimal setpoints from live telemetry and historical dosing logs for closed-loop control.",
        outcomes: [
          { value: "−12%", label: "Overall chemical cost reduction vs. manual tuning" },
          { value: ">200K CNY/mo", label: "Monthly chemical cost savings in production" },
          { value: "30,000 t/day", label: "Production treatment line capacity" }
        ],
        modules: [
          {
            title: "Time-Series Feature Engineering",
            detail:
              "Built Python/Pandas pipelines to clean and lag-align multi-source plant telemetry (pH, influent flow, and chemical dosing), crafting rolling temporal statistics, flow-interaction terms, and process-domain features."
          },
          {
            title: "Predictive Modeling & Safety Post-Processing",
            detail:
              "Developed a LightGBM model predicting sulfuric acid dosage per ton of water; applied Optuna tuning with constrained search spaces to prevent overfitting on limited samples, paired with multi-layer safety clamping and bias correction."
          },
          {
            title: "Closed-Loop Control & IIoT Rollout",
            detail:
              "Coupled the forecasting model with an adaptive PID controller for continuous setpoint tracking and integrated with Alibaba Cloud Industrial IoT to close the ingestion–inference–dispatch loop."
          }
        ],
        tags: ["Python", "Pandas", "LightGBM", "Optuna", "Adaptive PID", "Alibaba Cloud IIoT", "SQL"]
      },
      {
        id: "precision-aeration",
        number: "03",
        category: "Industrial AI · Precision Control",
        title: "AI Precision Aeration Optimization for Paper Mill Wastewater",
        role: "Algorithm Lead",
        period: "Apr 2026 – Jun 2026",
        overview:
          "Closed-loop aeration control system for paper-mill aerobic basins to reduce blower energy waste and replace manual dissolved oxygen (DO) tuning under dynamic operating loads.",
        outcomes: [
          { value: "2.01 mg/L", label: "Mean DO in continuous operation (target 2.0 mg/L)" },
          { value: "86.5% / 99.5%", label: "Within ±0.1 mg/L and ±0.2 mg/L bands" },
          { value: "SD 0.064", label: "0.0% beyond ±0.3 mg/L, zero instability or overshoot" }
        ],
        modules: [
          {
            title: "Multi-Source Feature Engineering",
            detail:
              "Ingested, cleaned, and engineered features from influent flow, dissolved oxygen (DO), aeration header pressure, and blower flow setpoints to model real-time aerobic oxygen demand."
          },
          {
            title: "Real-Time Setpoint Forecasting",
            detail:
              "Led development of a Random Forest model predicting optimal blower flow setpoints in real time, anchored to the plant's target DO under fluctuating influent loads."
          },
          {
            title: "Closed-Loop Control & Production Rollout",
            detail:
              "Integrated an adaptive PID controller with Industrial IoT dispatch for automated blower and motorized-valve regulation, passing full client acceptance."
          }
        ],
        tags: ["Python", "scikit-learn", "Random Forest", "Adaptive PID", "Time-Series", "Industrial IoT"]
      }
    ],
    experience: [
      {
        company: "Xiaokun Intelligent Technology Co., Ltd.",
        location: "Guangzhou, China",
        role: "Algorithm Engineer",
        period: "Jan 2026 – Sep 2026",
        highlights: [
          {
            lead: "LLM Agent Core Engine & Service Delivery",
            text: "Engineered the core engine of an industrial wastewater operations copilot using DeepSeek and LangGraph, supporting multi-step tool calling, multi-turn state management, and human-in-the-loop approval for write actions. Integrated domain tools via MCP, built hybrid RAG retrieval, exposed async FastAPI/SSE services, and established end-to-end evaluation."
          },
          {
            lead: "Time-Series Forecasting & Closed-Loop Control",
            text: "Built sensor time-series preprocessing, lag alignment, and feature engineering pipelines in Python/Pandas; developed multi-scenario chemical dosing models with LightGBM, XGBoost, and LSTM coupled with adaptive PID control to stabilize dosing and cut chemical costs."
          },
          {
            lead: "Industrial Data Integration & Production Rollout",
            text: "Consolidated equipment telemetry, water-quality instrumentation, offline lab assays, and operational logs using SQL; integrated with Alibaba Cloud Industrial IoT to complete the end-to-end acquisition–inference–dispatch loop."
          }
        ]
      },
      {
        company: "EVE Energy North America Corp.",
        location: "South Carolina, USA",
        role: "Test Engineer",
        period: "May 2025 – Dec 2025",
        highlights: [
          {
            lead: "Battery Pack Testing & Quality Assurance",
            text: "Led end-to-end testing and quality inspection for NMC lithium-ion battery packs, applying systematic fault diagnosis and standardized rework procedures to raise product pass rates."
          },
          {
            lead: "Logistics, Inventory & Customs Compliance",
            text: "Managed inventory ledgers, cross-border logistics, and direct liaison with U.S. Customs and Border Protection (CBP) to ensure compliant bonded transportation and security filings."
          },
          {
            lead: "Bilingual Cross-Border Coordination",
            text: "Served as bilingual (English/Chinese) technical coordinator with BMW Plant Spartanburg, aligning engineering specs and delivery schedules between domestic suppliers and U.S. stakeholders."
          }
        ]
      }
    ],
    skills: [
      {
        category: "Agent & LLM Engineering",
        items: ["DeepSeek", "LangGraph", "ReAct & Planning Workflows", "MCP", "RAG (pgvector / FastEmbed / BM25 / RRF / CrossEncoder)", "Langfuse", "LLM-as-a-Judge", "FastAPI & SSE"]
      },
      {
        category: "Machine Learning & Control",
        items: ["Python", "SQL", "Pandas", "scikit-learn", "LightGBM", "XGBoost", "PyTorch", "TensorFlow", "OpenCV", "Time-Series Feature Engineering", "Adaptive PID Control"]
      },
      {
        category: "Infrastructure & Delivery",
        items: ["Linux", "Docker", "PostgreSQL", "MySQL", "Git", "RESTful APIs", "Alibaba Cloud IIoT", "End-to-End ML/Agent Deployment"]
      },
      {
        category: "Communication & Credentials",
        items: ["TOEFL 91–100", "GRE 320–330", "CET-6", "Bilingual Technical Collaboration", "English Research Reading & Writing"]
      }
    ],
    openSource: {
      emptyTitle: "Repositories Being Curated",
      emptyDescription:
        "I am currently packaging and uploading selected AI Agent, RAG evaluation, and machine learning projects to GitHub. They will appear here with architecture notes and code links once published.",
      ctaLabel: "Visit GitHub (@brandlee1019)",
      items: []
    },
    education: [
      {
        school: "University of Florida",
        degree: "M.S. in Electrical and Computer Engineering (AI Concentration)",
        period: "2023 – 2025",
        honors: "Engineering Achievement Award Scholarship",
        coursework: "Machine Learning, Deep Learning, Computer Vision, Pattern Recognition, Computer System Design Principles, Computer Communications, Advanced Data Structures"
      },
      {
        school: "North China Electric Power University",
        degree: "B.Eng. in Mechatronic Engineering",
        period: "2019 – 2023",
        honors: "Top 10% in Major, University Merit Student, Second-Class Scholarship, National Second Prize (Mechanical Innovation Design), Provincial Third Prize (Hebei Robotics Competition)",
        coursework: "Mechatronic System Design, Microcomputer Principles & Applications, Fundamentals of Electronic Technology, Sensor Technology, Testing & Measurement Technology, Mechanical Design"
      }
    ],
    footer: {
      note: "Focused on reliable LLM Agent systems and production industrial AI.",
      backToTop: "Back to top"
    }
  }
};
