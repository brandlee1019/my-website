/**
 * Bilingual portfolio & resume data for Xinrun Li (李欣润).
 *
 * To add GitHub open-source projects later, append items to
 * `SITE_DATA.zh.opensource` and `SITE_DATA.en.opensource`:
 *   { name, repoUrl, language, description, tags: [] }
 */

window.SITE_DATA = {
  profile: {
    email: "lixinrun@foxmail.com",
    githubUrl: "https://github.com/brandlee1019",
    githubHandle: "brandlee1019",
    domain: "xinrun.win"
  },
  zh: {
    title: "李欣润 — 算法工程师",
    description:
      "李欣润（Xinrun Li）个人主页与简历。佛罗里达大学 ECE 硕士，专注 LLM Agent 系统架构、混合 RAG 检索与工业时序闭环控制算法落地。",
    name: "李欣润",
    role: "算法工程师 · AI Agent 与工业智能",
    bio: "佛罗里达大学电子与计算机工程（人工智能方向）硕士。主要做两件事：把大模型 Agent 与混合检索做成可控、可评测的生产服务，以及把时序预测与自适应 PID 闭环控制落到真实工业产线。",
    themeToDark: "深色",
    themeToLight: "浅色",
    copyHint: "点击复制",
    copiedMsg: "已复制邮箱",
    nav: [
      { id: "projects", num: "01", label: "核心项目" },
      { id: "experience", num: "02", label: "工作经历" },
      { id: "opensource", num: "03", label: "开源项目" },
      { id: "skills", num: "04", label: "技术栈" },
      { id: "education", num: "05", label: "教育背景" }
    ],
    projects: [
      {
        id: "wastewater-agent",
        role: "核心成员",
        period: "2026.05 – 2026.08",
        title: "工业污水处理智能运维及工艺知识问答系统",
        repoUrl: "https://github.com/brandlee1019/wastewater-ai-copilot",
        repoLabel: "wastewater-ai-copilot ↗",
        overview:
          "工艺知识问答与智能运维一体化 Agent 平台。基于大型污水处理厂工艺文档与历史工况数据构建领域知识库，支持运维人员自然语言查询工艺规范、故障机理，并联动时序预测模型完成异常研判与参数调优推荐。",
        outcomes: [
          { value: "3 厂 · 8 产线", label: "试点服务 60+ 工程师，日均 300+ 调用" },
          { value: "0.89 → 1.00", label: "Hit@3（默认向量 146ms / hybrid+rerank）" },
          { value: "−26.8% / −21.5%", label: "复杂诊断耗时降低 / Input Token 降低" },
          { value: "100%", label: "40 题自动化回归轨迹与写操作审批合规" }
        ],
        modules: [
          {
            title: "混合检索与知识库",
            detail:
              "按 Markdown 标题层级切分文档并保留章节路径与版本，支持增量重建与旧版本淘汰；基于 pgvector、FastEmbed 与 BM25 实现双路召回，系统对比单路、RRF 融合与 CrossEncoder 重排序策略并选定默认链路。"
          },
          {
            title: "Agent 编排与上下文",
            detail:
              "基于 DeepSeek 与 LangGraph 构建 ReAct 状态图与条件路由，针对跨工具故障诊断设计分步取证规划与证据完备性校验；通过 MCP 接入工况、预测与检索工具，配合 State 继承、按轮次摘要压缩与 PostgreSQL 持久化检查点支持断点续跑。"
          },
          {
            title: "人工审批与服务部署",
            detail:
              "在写操作前接入人工审批节点，绑定待执行参数并基于数据库唯一键实现幂等去重；接入 Langfuse 全链路脱敏 Trace；基于 FastAPI + SSE 提供异步流式接口，配置并发上限、滑动窗口限流、会话互斥与 Docker 容器化部署。"
          },
          {
            title: "自动化评测闭环",
            detail:
              "搭建端到端评测流水线，校验工具轨迹、审批动作与延迟/Token 基线，沉淀 Bad Case 回归集；构建答案正确性与引用支持度双维度 LLM-as-a-Judge 评分体系，并在独立留出集验证一致性。"
          }
        ],
        tags: ["DeepSeek", "LangGraph", "MCP", "pgvector", "BM25", "CrossEncoder", "FastAPI", "SSE", "Langfuse", "Docker"]
      },
      {
        id: "fenton-dosing",
        role: "算法负责人",
        period: "2026.03 – 2026.05",
        title: "大型国企污水厂芬顿工艺 AI 智能加药优化项目",
        overview:
          "面向日处理规模约 3 万吨的工业污水产线，开发多药剂智能加药系统。结合传感器实时值与历史投加数据预测建议投加量，经多层安全限幅与偏差修正后对接工业物联网平台实现闭环跟踪。",
        outcomes: [
          { value: "−12%", label: "综合药剂成本节降（对比人工调控）" },
          { value: "> 20 万元/月", label: "单月药剂费用直接节省" },
          { value: "3 万吨/日", label: "验收投运产线日处理规模" }
        ],
        modules: [
          {
            title: "时序特征工程",
            detail:
              "使用 Python/Pandas 完成 pH、进水流量、药剂投加量等多源时序数据清洗与时滞对齐，构建滚动时序统计特征、流量交互特征与工艺机理特征。"
          },
          {
            title: "建模与安全后处理",
            detail:
              "基于 LightGBM 搭建硫酸吨水药耗预测模型，结合 Optuna 约束搜索空间抑制小样本过拟合；设计多层限幅与偏差修正后处理策略，兼顾预测精度与现场生产安全。"
          },
          {
            title: "闭环控制与下发",
            detail:
              "设计与预测模型联动的自适应 PID 控稳系统，以最优吨水药耗为设定值闭环跟踪；对接阿里云工业物联网平台打通数据采集—在线推理—指令下发全链路。"
          }
        ],
        tags: ["Python", "Pandas", "LightGBM", "Optuna", "Adaptive PID", "Alibaba Cloud IIoT", "SQL"]
      },
      {
        id: "precision-aeration",
        role: "算法负责人",
        period: "2026.04 – 2026.06",
        title: "大型造纸企业污水处理 AI 精确曝气优化项目",
        overview:
          "面向造纸废水好氧池曝气调节场景，针对风机能耗高、溶解氧依赖人工经验调节的问题，开发智能曝气优化系统，动态预测风机流量设定值并联动现场设备实现闭环控稳。",
        outcomes: [
          { value: "2.01 mg/L", label: "连续投运溶解氧均值（目标 2.0 mg/L）" },
          { value: "86.5% / 99.5%", label: "±0.1 mg/L 与 ±0.2 mg/L 偏差内占比" },
          { value: "SD 0.064", label: "±0.3 mg/L 外占比 0%，全程无失稳超调" }
        ],
        modules: [
          {
            title: "供氧特征表征",
            detail:
              "完成进水流量、DO 溶解氧浓度、曝气口压力与风机流量设定值等多源时序数据的采集、清洗与特征工程，准确刻画好氧池实时供氧需求。"
          },
          {
            title: "实时设定值预测",
            detail:
              "主导研发基于随机森林模型的曝气风机最优流量设定值实时预测算法，以现场溶解氧目标值为基准，结合工况变化动态输出设定值。"
          },
          {
            title: "设备联动闭环控稳",
            detail:
              "设计与预测算法联动的自适应 PID 控稳系统，对接工业物联网平台自动下发风机与电动阀指令，项目已通过客户验收并稳定运行。"
          }
        ],
        tags: ["Python", "scikit-learn", "Random Forest", "Adaptive PID", "Time-Series", "Industrial IoT"]
      }
    ],
    experience: [
      {
        company: "小鲲智能技术（广州）有限公司",
        role: "算法工程师 · 广州",
        period: "2026.01 – 2026.09",
        highlights: [
          {
            lead: "Agent 开发与现场交付",
            text: "负责工业污水处理工艺助手核心引擎开发，基于 DeepSeek 与 LangGraph 实现多步工具调用、多轮状态管理与写操作人工审批；通过 MCP 接入业务工具，承担混合 RAG 知识库、FastAPI 服务封装与端到端评测，并完成现场试点交付。"
          },
          {
            lead: "时序预测与闭环控制",
            text: "使用 Python/Pandas 完成传感器时序数据清洗、时滞对齐与特征工程，基于 LightGBM、XGBoost 与 LSTM 开发多场景投加量预测算法，结合自适应 PID 实现投加量闭环跟踪，降低药剂成本。"
          },
          {
            lead: "数据集成与系统落地",
            text: "使用 SQL 整合设备工况、水质仪表、离线化验与运维日志，接入阿里云工业物联网平台，打通数据采集、在线推理与控制指令下发流程。"
          }
        ]
      }
    ],
    opensource: [
      {
        name: "wastewater-ai-copilot",
        repoUrl: "https://github.com/brandlee1019/wastewater-ai-copilot",
        language: "Python",
        description:
          "工业污水处理智能运维与工艺知识问答 Agent 平台（LangGraph + MCP + Hybrid RAG + 写操作人工审批 + FastAPI/SSE + 自动化评测）。",
        tags: ["LangGraph", "MCP", "Hybrid RAG", "HITL", "FastAPI", "SSE", "Eval"]
      }
    ],
    skills: [
      {
        key: "Agent 与大模型",
        val: "DeepSeek · LangGraph · ReAct / Planning · MCP · Hybrid RAG（pgvector / FastEmbed / BM25 / RRF / CrossEncoder）· Langfuse · LLM-as-a-Judge · FastAPI & SSE · Dify"
      },
      {
        key: "机器学习与控制",
        val: "Python · Pandas · scikit-learn · LightGBM · XGBoost · PyTorch · TensorFlow · OpenCV · 时序特征工程 · 自适应 PID 闭环控制"
      },
      {
        key: "工程与基础设施",
        val: "Linux · Docker · PostgreSQL · MySQL / SQL · Git · RESTful API · 阿里云工业物联网平台"
      },
      {
        key: "语言与资质",
        val: "TOEFL 91–100 · GRE 320–330 · 大学英语六级（CET-6）· 流利英语技术协作与论文读写"
      }
    ],
    education: [
      {
        school: "佛罗里达大学 (University of Florida)",
        degree: "硕士 · 电子与计算机工程（人工智能方向）",
        period: "2023 – 2025",
        honors: "工程学院成就奖学金（Engineering Achievement Award Scholarship）",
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
    honorsLabel: "荣誉：",
    courseLabel: "主修课程："
  },

  en: {
    title: "Xinrun Li — Algorithm Engineer",
    description:
      "Personal portfolio and resume of Xinrun Li. M.S. in ECE (AI Concentration) at University of Florida. Focused on controllable LLM Agent systems, hybrid RAG, and industrial time-series closed-loop control.",
    name: "Xinrun Li",
    role: "Algorithm Engineer · AI Agents & Industrial ML",
    bio: "M.S. in Electrical & Computer Engineering (AI), University of Florida. I build controllable, evaluated LLM agent systems and deploy real-time time-series forecasting with adaptive PID control to industrial plants.",
    themeToDark: "Dark",
    themeToLight: "Light",
    copyHint: "Copy",
    copiedMsg: "Email copied",
    nav: [
      { id: "projects", num: "01", label: "Projects" },
      { id: "experience", num: "02", label: "Experience" },
      { id: "opensource", num: "03", label: "Open Source" },
      { id: "skills", num: "04", label: "Capabilities" },
      { id: "education", num: "05", label: "Education" }
    ],
    projects: [
      {
        id: "wastewater-agent",
        role: "Core Member",
        period: "May 2026 – Aug 2026",
        title: "Industrial Wastewater AI Operations & Process Copilot",
        repoUrl: "https://github.com/brandlee1019/wastewater-ai-copilot",
        repoLabel: "wastewater-ai-copilot ↗",
        overview:
          "Production AI Agent platform uniting process knowledge Q&A with time-series anomaly diagnosis and setpoint recommendations, piloted across 3 large wastewater plants (8 process lines, 60+ engineers, 300+ daily calls).",
        outcomes: [
          { value: "3 Plants · 8 Lines", label: "60+ engineers served, 300+ daily calls" },
          { value: "0.89 → 1.00", label: "Hit@3 (146 ms dense / hybrid + rerank)" },
          { value: "−26.8% / −21.5%", label: "Diagnostic latency / input token reduction" },
          { value: "100%", label: "Trajectory & approval compliance (40-case)" }
        ],
        modules: [
          {
            title: "Hybrid RAG & Indexing",
            detail:
              "Built Markdown heading-aware chunking with transactional incremental re-indexing and stale-chunk invalidation on pgvector, FastEmbed, and BM25, benchmarked across dense, RRF fusion, and CrossEncoder reranking."
          },
          {
            title: "Agent & Context",
            detail:
              "Architected a DeepSeek + LangGraph ReAct workflow with structured multi-step diagnostic planning and completeness checks, cutting complex diagnosis turns from 9 to 6; added MCP tool integration, state inheritance, turn-level compression, and PostgreSQL checkpoints."
          },
          {
            title: "Safety & Delivery",
            detail:
              "Implemented pre-write human approval gates with parameter-bound unique keys for idempotent execution, metadata-only Langfuse tracing, and async FastAPI/SSE Docker services with concurrency and sliding-window rate limits."
          },
          {
            title: "Evaluation Loop",
            detail:
              "Built an automated evaluation pipeline validating tool trajectories, approval results, and latency/token baselines; curated a failure-case regression suite and calibrated a two-dimensional LLM-as-a-Judge rubric on an independent holdout set."
          }
        ],
        tags: ["DeepSeek", "LangGraph", "MCP", "pgvector", "BM25", "CrossEncoder", "FastAPI", "SSE", "Langfuse", "Docker"]
      },
      {
        id: "fenton-dosing",
        role: "Algorithm Lead",
        period: "Mar 2026 – May 2026",
        title: "AI Chemical Dosing Optimization for Fenton Process",
        overview:
          "Real-time multi-chemical dosing control system for a 30,000 tons/day state-owned industrial wastewater line, predicting optimal setpoints from live telemetry and historical dosing logs for closed-loop control.",
        outcomes: [
          { value: "−12%", label: "Overall chemical cost cut vs. manual tuning" },
          { value: ">200K CNY/mo", label: "Monthly chemical savings in production" },
          { value: "30,000 t/day", label: "Production treatment line capacity" }
        ],
        modules: [
          {
            title: "Feature Engineering",
            detail:
              "Built Python/Pandas pipelines to clean and lag-align multi-source plant telemetry (pH, influent flow, and chemical dosing), crafting rolling temporal statistics, flow-interaction terms, and process-domain features."
          },
          {
            title: "Modeling & Safety",
            detail:
              "Developed a LightGBM model predicting sulfuric acid dosage per ton of water; applied Optuna tuning with constrained search spaces to prevent overfitting on limited samples, paired with multi-layer safety clamping."
          },
          {
            title: "Closed-Loop IIoT",
            detail:
              "Coupled the forecasting model with an adaptive PID controller for continuous setpoint tracking and integrated with Alibaba Cloud Industrial IoT to close the ingestion–inference–dispatch loop."
          }
        ],
        tags: ["Python", "Pandas", "LightGBM", "Optuna", "Adaptive PID", "Alibaba Cloud IIoT", "SQL"]
      },
      {
        id: "precision-aeration",
        role: "Algorithm Lead",
        period: "Apr 2026 – Jun 2026",
        title: "AI Precision Aeration Optimization for Paper Mill Wastewater",
        overview:
          "Closed-loop aeration control system for paper-mill aerobic basins to reduce blower energy waste and replace manual dissolved oxygen (DO) tuning under dynamic operating loads.",
        outcomes: [
          { value: "2.01 mg/L", label: "Mean DO in operation (target 2.0 mg/L)" },
          { value: "86.5% / 99.5%", label: "Within ±0.1 mg/L and ±0.2 mg/L bands" },
          { value: "SD 0.064", label: "0.0% beyond ±0.3 mg/L, zero overshoot" }
        ],
        modules: [
          {
            title: "Multi-Source Features",
            detail:
              "Ingested, cleaned, and engineered features from influent flow, dissolved oxygen (DO), aeration header pressure, and blower flow setpoints to model real-time aerobic oxygen demand."
          },
          {
            title: "Setpoint Forecasting",
            detail:
              "Led development of a Random Forest model predicting optimal blower flow setpoints in real time, anchored to the plant's target DO under fluctuating influent loads."
          },
          {
            title: "Closed-Loop Control",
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
        role: "Algorithm Engineer · Guangzhou, China",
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
        role: "Test Engineer · South Carolina, USA",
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
    opensource: [
      {
        name: "wastewater-ai-copilot",
        repoUrl: "https://github.com/brandlee1019/wastewater-ai-copilot",
        language: "Python",
        description:
          "Industrial Wastewater AI Operations & Process Copilot (LangGraph + MCP + Hybrid RAG + HITL Safety + FastAPI/SSE + Eval).",
        tags: ["LangGraph", "MCP", "Hybrid RAG", "HITL", "FastAPI", "SSE", "Eval"]
      }
    ],
    skills: [
      {
        key: "Agent & LLM",
        val: "DeepSeek · LangGraph · ReAct & Planning · MCP · RAG (pgvector / FastEmbed / BM25 / RRF / CrossEncoder) · Langfuse · LLM-as-a-Judge · FastAPI & SSE"
      },
      {
        key: "ML & Control",
        val: "Python · SQL · Pandas · scikit-learn · LightGBM · XGBoost · PyTorch · TensorFlow · OpenCV · Time-Series Feature Engineering · Adaptive PID"
      },
      {
        key: "Infrastructure",
        val: "Linux · Docker · PostgreSQL · MySQL · Git · RESTful APIs · Alibaba Cloud IIoT · Production Deployment"
      },
      {
        key: "Communication",
        val: "TOEFL 91–100 · GRE 320–330 · CET-6 · Fluent Bilingual Technical Collaboration"
      }
    ],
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
    honorsLabel: "Honors: ",
    courseLabel: "Coursework: "
  }
};
