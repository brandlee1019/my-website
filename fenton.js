/**
 * Interactive 4-Step Fenton Process AI Chemical Dosing Storyboard Widget.
 * Bilingual (ZH / EN), Light/Dark aware, with subtle interactive hover highlights.
 */
(function () {
  const CONTENT = {
    zh: {
      steps: [
        { num: "01 / 问题", name: "传统工艺滞后与浪费" },
        { num: "02 / 数据", name: "上云清洗与时滞对齐" },
        { num: "03 / 模型", name: "全局感知预测最优药耗" },
        { num: "04 / 闭环", name: "自适应 PID 精准控稳" }
      ],
      prev: "← 上一步",
      next: "下一步 →",
      stepFmt: (i, n) => `第 ${i} / ${n} 步`,
      cards: [
        {
          title: "01 · 传统芬顿工艺痛点：感知滞后导致欠调与过调",
          badge: "WHY IT FAILS",
          caption:
            "<strong>核心缺陷：</strong>上游水质变化传导到下游探头需要时间，传统方式只能「看到超标再补救」，既容易反应偏慢（欠调影响芬顿反应效率），又容易用力过猛（过调白白浪费浓硫酸），高度依赖人工盯守。",
          svg: `
            <svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="fn-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--ink-muted)" />
                </marker>
                <marker id="fn-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>
              <text x="20" y="24" class="fn-mono">A. 现场管路与人工反馈链路（存在显著水流时间滞后）</text>

              <g class="fn-node">
                <rect x="20" y="42" width="150" height="66" rx="8" class="fn-box-accent" />
                <text x="95" y="68" text-anchor="middle" class="fn-accent">上游来水水质突变</text>
                <text x="95" y="88" text-anchor="middle" class="fn-sub">流量 / pH 突然升高</text>
              </g>

              <line x1="170" y1="75" x2="292" y2="75" class="fn-wire-accent" marker-end="url(#fn-arr-a)" />
              <g class="fn-node">
                <rect x="188" y="46" width="88" height="22" rx="4" class="fn-box-soft" />
                <text x="232" y="61" text-anchor="middle" class="fn-accent">传输延迟 Δt</text>
              </g>

              <g class="fn-node">
                <rect x="296" y="42" width="140" height="66" rx="8" class="fn-box" />
                <text x="366" y="68" text-anchor="middle" class="fn-title">加酸混合段</text>
                <text x="366" y="88" text-anchor="middle" class="fn-sub">投加浓硫酸调 pH</text>
              </g>

              <line x1="436" y1="75" x2="508" y2="75" class="fn-wire" marker-end="url(#fn-arr-m)" />
              <text x="472" y="66" text-anchor="middle" class="fn-muted">混合延迟</text>

              <g class="fn-node">
                <rect x="512" y="42" width="154" height="66" rx="8" class="fn-box" />
                <text x="589" y="68" text-anchor="middle" class="fn-title">下游 pH 传感器</text>
                <text x="589" y="88" text-anchor="middle" class="fn-accent">事后才发现超标！</text>
              </g>

              <line x1="666" y1="75" x2="704" y2="75" class="fn-wire" marker-end="url(#fn-arr-m)" />
              <g class="fn-node">
                <rect x="708" y="42" width="132" height="66" rx="8" class="fn-box-soft" />
                <text x="774" y="68" text-anchor="middle" class="fn-title">人工凭经验调阀</text>
                <text x="774" y="88" text-anchor="middle" class="fn-sub">反应慢 · 耗人力</text>
              </g>

              <path d="M 774 108 L 774 134 L 366 134 L 366 112" class="fn-wire-dash" marker-end="url(#fn-arr-m)" />
              <text x="570" y="128" text-anchor="middle" class="fn-muted">滞后人工补加 / 急减硫酸 → 反复来回震荡</text>

              <line x1="20" y1="158" x2="840" y2="158" stroke="var(--line)" stroke-width="1" />
              <text x="20" y="180" class="fn-mono">B. 传统调控下的 pH 波动与药剂浪费示意图</text>

              <line x1="56" y1="196" x2="56" y2="328" stroke="var(--line-strong)" stroke-width="1.2" />
              <line x1="56" y1="328" x2="824" y2="328" stroke="var(--line-strong)" stroke-width="1.2" />
              <text x="48" y="210" text-anchor="end" class="fn-mono">偏碱</text>
              <text x="48" y="264" text-anchor="end" class="fn-good">3.6</text>
              <text x="48" y="320" text-anchor="end" class="fn-mono">偏酸</text>
              <text x="824" y="346" text-anchor="end" class="fn-muted">运行时间 t →</text>

              <rect x="56" y="248" width="768" height="24" fill="var(--fn-good-soft)" />
              <line x1="56" y1="260" x2="824" y2="260" stroke="var(--fn-good)" stroke-width="1.2" stroke-dasharray="5 4" />
              <text x="816" y="243" text-anchor="end" class="fn-good">理想目标区间（pH ≈ 3.6）</text>

              <path d="M 326 260 C 365 322, 435 324, 488 260 Z" fill="var(--accent-soft)" />
              <path d="M 624 260 C 660 310, 725 310, 766 260 Z" fill="var(--accent-soft)" />

              <path d="M 60 260 C 110 260, 145 204, 215 204 C 270 204, 300 232, 326 260 C 365 316, 435 318, 488 260 C 525 220, 580 220, 624 260 C 660 306, 725 306, 766 260 C 788 242, 806 244, 822 252" fill="none" stroke="var(--accent)" stroke-width="2.4" />

              <g class="fn-node">
                <circle cx="215" cy="204" r="4.5" fill="var(--accent)" />
                <text x="215" y="193" text-anchor="middle" class="fn-accent">① 发现太晚（欠调 · 反应不稳）</text>
              </g>
              <g class="fn-node">
                <circle cx="408" cy="306" r="4.5" fill="var(--accent)" />
                <text x="408" y="344" text-anchor="middle" class="fn-accent">② 人工猛加酸（过调 · 硫酸浪费）</text>
              </g>
              <g class="fn-node">
                <circle cx="694" cy="296" r="4.5" fill="var(--accent)" />
                <text x="694" y="344" text-anchor="middle" class="fn-accent">③ 反复过调震荡</text>
              </g>
            </svg>`
        },
        {
          title: "02 · 数据接入与特征工程：清洗噪点并对齐传感器时间差",
          badge: "DATA & FEATURE PIPELINE",
          caption:
            "<strong>为什么这一步关键：</strong>工业现场数据充满噪声和时间差。通过剔除故障点位并把上游进水与下游 pH 按水流延迟 <code>Δt</code> 对齐，模型才能真正看懂「此刻上游来水变化，几分钟后需要多少酸」。",
          svg: `
            <svg viewBox="0 0 860 340" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="fn-arr-b2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--fn-blue)" />
                </marker>
                <marker id="fn-arr-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <text x="24" y="26" class="fn-mono">① 现场多源传感器上云</text>
              <rect x="20" y="40" width="214" height="278" rx="9" class="fn-box-soft" />

              <g class="fn-node">
                <rect x="34" y="56" width="186" height="72" rx="7" class="fn-box" />
                <text x="46" y="75" class="fn-title">进水流量传感器</text>
                <path d="M 46 110 Q 76 86, 108 104 T 168 96 T 206 106" fill="none" stroke="var(--fn-blue)" stroke-width="1.8" />
              </g>

              <g class="fn-node">
                <rect x="34" y="142" width="186" height="72" rx="7" class="fn-box" />
                <text x="46" y="161" class="fn-title">多点位 pH 传感器</text>
                <path d="M 46 196 L 92 194 L 114 166 L 126 198 L 166 192 L 206 194" fill="none" stroke="var(--ink-secondary)" stroke-width="1.6" />
                <circle cx="114" cy="166" r="4" fill="var(--accent)" />
                <text x="124" y="172" class="fn-accent">异常尖峰</text>
              </g>

              <g class="fn-node">
                <rect x="34" y="228" width="186" height="72" rx="7" class="fn-box" />
                <text x="46" y="247" class="fn-title">硫酸加药流量计</text>
                <path d="M 46 280 L 90 280 L 95 268 L 155 268 L 160 282 L 206 282" fill="none" stroke="var(--fn-good)" stroke-width="1.8" />
              </g>

              <line x1="234" y1="179" x2="274" y2="179" class="fn-wire-blue" marker-end="url(#fn-arr-b2)" />

              <text x="282" y="26" class="fn-mono">② 异常剔除与时滞对齐</text>
              <rect x="278" y="40" width="276" height="278" rx="9" class="fn-box" />

              <g class="fn-node">
                <rect x="294" y="58" width="244" height="96" rx="7" class="fn-box-soft" />
                <text x="308" y="79" class="fn-title">故障数据自动剔除</text>
                <text x="308" y="96" class="fn-muted">识别探头钝化、断档与异常毛刺并平滑修复</text>
                <path d="M 310 134 L 368 132 L 386 108 L 398 134" fill="none" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 3" />
                <line x1="378" y1="106" x2="394" y2="122" stroke="var(--accent)" stroke-width="1.5" />
                <line x1="394" y1="106" x2="378" y2="122" stroke="var(--accent)" stroke-width="1.5" />
                <path d="M 310 134 Q 380 128, 450 131 T 522 128" fill="none" stroke="var(--fn-good)" stroke-width="2" />
              </g>

              <g class="fn-node">
                <rect x="294" y="170" width="244" height="130" rx="7" class="fn-box-blue" />
                <text x="308" y="191" class="fn-blue">点位间时间延迟（Δt）对齐</text>
                <text x="308" y="208" class="fn-sub">把上游流量/加酸与下游 pH 对齐到同一批水</text>
                <text x="308" y="236" class="fn-muted">上游</text>
                <path d="M 342 238 Q 372 216, 402 238 T 462 238" fill="none" stroke="var(--fn-blue)" stroke-width="1.8" />
                <line x1="372" y1="226" x2="432" y2="226" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#fn-arr-a2)" />
                <text x="402" y="221" text-anchor="middle" class="fn-accent">对齐 Δt</text>
                <text x="308" y="276" class="fn-muted">下游</text>
                <path d="M 402 278 Q 432 256, 462 278 T 522 278" fill="none" stroke="var(--fn-good)" stroke-width="1.8" />
                <line x1="372" y1="242" x2="372" y2="286" stroke="var(--line-strong)" stroke-dasharray="3 3" />
                <line x1="432" y1="242" x2="432" y2="286" stroke="var(--line-strong)" stroke-dasharray="3 3" />
              </g>

              <line x1="554" y1="179" x2="594" y2="179" class="fn-wire-blue" marker-end="url(#fn-arr-b2)" />

              <text x="602" y="26" class="fn-mono">③ 高价值工艺特征输出</text>
              <rect x="598" y="40" width="242" height="278" rx="9" class="fn-box-soft" />

              <g class="fn-node">
                <rect x="614" y="60" width="210" height="68" rx="7" class="fn-box" />
                <text x="628" y="83" class="fn-title">平滑统计特征</text>
                <text x="628" y="102" class="fn-sub">滚动均值、变化斜率、去噪趋势</text>
                <text x="628" y="118" class="fn-muted">滤除仪表瞬时抖动</text>
              </g>

              <g class="fn-node">
                <rect x="614" y="144" width="210" height="68" rx="7" class="fn-box" />
                <text x="628" y="167" class="fn-title">时滞对齐特征</text>
                <text x="628" y="186" class="fn-sub">上游水质 → 下游响应精准映射</text>
                <text x="628" y="202" class="fn-muted">让模型具备「提前预见」能力</text>
              </g>

              <g class="fn-node">
                <rect x="614" y="228" width="210" height="68" rx="7" class="fn-box" />
                <text x="628" y="251" class="fn-title">工艺交叉特征</text>
                <text x="628" y="270" class="fn-sub">流量 × 酸耗、水量负荷交互项</text>
                <text x="628" y="286" class="fn-muted">刻画真实芬顿反应机理</text>
              </g>
            </svg>`
        },
        {
          title: "03 · 机器学习模型：综合全局水质与目标 pH，预测最优加药量",
          badge: "ML / DL + SAFETY CLAMP",
          caption:
            "<strong>核心优势：</strong>模型不再只盯着单个滞后的 pH 读数，而是结合上游来水、历史趋势与目标 pH 全局算出「当下最省药且最稳的投加量」，再经两道安全限幅兜底，兼顾降本与生产安全。",
          svg: `
            <svg viewBox="0 0 860 330" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="fn-arr-g3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--fn-good)" />
                </marker>
                <marker id="fn-arr-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--ink-muted)" />
                </marker>
                <marker id="fn-arr-a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <text x="20" y="24" class="fn-mono">实时输入信息</text>

              <g class="fn-node">
                <rect x="20" y="42" width="196" height="82" rx="8" class="fn-box" />
                <text x="34" y="68" class="fn-title">实时全局水质特征</text>
                <text x="34" y="88" class="fn-sub">进水流量 · 多点位 pH</text>
                <text x="34" y="106" class="fn-muted">平滑趋势 + 时滞对齐特征</text>
              </g>

              <g class="fn-node">
                <rect x="20" y="142" width="196" height="68" rx="8" class="fn-box-accent" />
                <text x="34" y="168" class="fn-accent">人工设定目标 pH</text>
                <text x="34" y="190" class="fn-sub">例如目标值 pH = 3.6</text>
              </g>

              <g class="fn-node">
                <rect x="20" y="228" width="196" height="68" rx="8" class="fn-box-soft" />
                <text x="34" y="254" class="fn-title">历史工况规律库</text>
                <text x="34" y="274" class="fn-muted">历史投加与水质响应样本</text>
              </g>

              <path d="M 216 83 L 266 138" class="fn-wire" marker-end="url(#fn-arr-m3)" />
              <line x1="216" y1="176" x2="266" y2="176" class="fn-wire-accent" marker-end="url(#fn-arr-a3)" />
              <path d="M 216 262 L 266 212" class="fn-wire-dash" marker-end="url(#fn-arr-m3)" />

              <text x="272" y="24" class="fn-mono">算法核心与生产安全护栏</text>
              <rect x="270" y="42" width="300" height="254" rx="10" class="fn-box" />

              <g class="fn-node">
                <rect x="288" y="60" width="264" height="104" rx="8" class="fn-box-blue" />
                <text x="420" y="92" text-anchor="middle" class="fn-blue">机器学习/深度学习吨水药耗预测模型</text>
                <g stroke="var(--fn-blue)" stroke-width="1.2" fill="none" opacity="0.78">
                  <circle cx="348" cy="122" r="3" fill="var(--fn-blue)" />
                  <line x1="348" y1="125" x2="334" y2="144" />
                  <line x1="348" y1="125" x2="362" y2="144" />
                  <circle cx="420" cy="122" r="3" fill="var(--fn-blue)" />
                  <line x1="420" y1="125" x2="406" y2="144" />
                  <line x1="420" y1="125" x2="434" y2="144" />
                  <circle cx="492" cy="122" r="3" fill="var(--fn-blue)" />
                  <line x1="492" y1="125" x2="478" y2="144" />
                  <line x1="492" y1="125" x2="506" y2="144" />
                </g>
              </g>

              <line x1="420" y1="164" x2="420" y2="188" class="fn-wire" marker-end="url(#fn-arr-m3)" />

              <g class="fn-node">
                <rect x="288" y="192" width="264" height="86" rx="8" class="fn-box-soft" />
                <text x="420" y="216" text-anchor="middle" class="fn-title">多层安全限幅与偏差修正</text>
                <text x="420" y="238" text-anchor="middle" class="fn-sub">① 均值安全区间限幅（防极端异常）</text>
                <text x="420" y="258" text-anchor="middle" class="fn-sub">② 单步最大变化限幅（防剧烈冲击）</text>
              </g>

              <line x1="570" y1="176" x2="612" y2="176" class="fn-wire-good" marker-end="url(#fn-arr-g3)" />

              <text x="618" y="24" class="fn-mono">预测结果与实际收益</text>

              <g class="fn-node">
                <rect x="616" y="42" width="224" height="114" rx="9" class="fn-box-good" />
                <text x="728" y="72" text-anchor="middle" class="fn-good">最优硫酸加药设定值</text>
                <text x="728" y="96" text-anchor="middle" class="fn-title">提前预判 · 精准按需投加</text>
                <text x="728" y="118" text-anchor="middle" class="fn-sub">既稳住 pH 目标值</text>
                <text x="728" y="136" text-anchor="middle" class="fn-sub">又杜绝冗余药剂浪费</text>
              </g>

              <g class="fn-node">
                <rect x="616" y="172" width="224" height="124" rx="9" class="fn-box-soft" />
                <text x="632" y="196" class="fn-title">生产验收药剂成本对比</text>
                <text x="632" y="222" class="fn-muted">传统人工</text>
                <rect x="692" y="211" width="128" height="14" rx="3" fill="var(--line-strong)" />
                <text x="632" y="250" class="fn-good">AI 预测</text>
                <rect x="692" y="239" width="112" height="14" rx="3" fill="var(--fn-good)" />
                <rect x="804" y="239" width="16" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-dasharray="2 2" />
                <text x="632" y="278" class="fn-good">综合节降 12%（>20 万元/月）</text>
              </g>
            </svg>`
        },
        {
          title: "04 · 模型联动自适应 PID：以最优药耗为设定值闭环控稳",
          badge: "CLOSED-LOOP CONTROL",
          caption:
            "<strong>闭环落地效果：</strong>AI 模型负责「提前算准最优药耗设定值」，自适应 PID 负责「紧盯现场反馈微调执行」，通过阿里云工业物联网打通全链路，彻底替代人工频繁调阀。",
          svg: `
            <svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="fn-arr-g4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--fn-good)" />
                </marker>
              </defs>

              <text x="20" y="24" class="fn-mono">A. 采集 → 预测 → 自适应 PID → 物联网下发闭环架构</text>

              <g class="fn-node">
                <rect x="20" y="42" width="150" height="66" rx="8" class="fn-box-blue" />
                <text x="95" y="68" text-anchor="middle" class="fn-blue">AI 预测模型</text>
                <text x="95" y="88" text-anchor="middle" class="fn-sub">输出最优吨水药耗</text>
              </g>

              <line x1="170" y1="75" x2="206" y2="75" class="fn-wire-good" marker-end="url(#fn-arr-g4)" />

              <g class="fn-node">
                <circle cx="222" cy="75" r="14" class="fn-box" />
                <text x="222" y="79" text-anchor="middle" class="fn-title">Σ</text>
              </g>
              <text x="197" y="66" class="fn-mono">+</text>
              <text x="232" y="102" class="fn-mono">−</text>

              <line x1="236" y1="75" x2="270" y2="75" class="fn-wire-good" marker-end="url(#fn-arr-g4)" />

              <g class="fn-node">
                <rect x="274" y="42" width="164" height="66" rx="8" class="fn-box-good" />
                <text x="356" y="68" text-anchor="middle" class="fn-good">自适应 PID 控稳</text>
                <text x="356" y="88" text-anchor="middle" class="fn-sub">动态修正执行偏差</text>
              </g>

              <line x1="438" y1="75" x2="478" y2="75" class="fn-wire-good" marker-end="url(#fn-arr-g4)" />

              <g class="fn-node">
                <rect x="482" y="42" width="154" height="66" rx="8" class="fn-box" />
                <text x="559" y="68" text-anchor="middle" class="fn-title">阿里云工业物联网</text>
                <text x="559" y="88" text-anchor="middle" class="fn-sub">安全指令实时下发</text>
              </g>

              <line x1="636" y1="75" x2="674" y2="75" class="fn-wire-good" marker-end="url(#fn-arr-g4)" />

              <g class="fn-node">
                <rect x="678" y="42" width="162" height="66" rx="8" class="fn-box-soft" />
                <text x="759" y="68" text-anchor="middle" class="fn-title">现场加药泵 / 产线</text>
                <text x="759" y="88" text-anchor="middle" class="fn-sub">3 万吨/日稳定运行</text>
              </g>

              <path d="M 759 108 L 759 138 L 222 138 L 222 93" class="fn-wire-good" stroke-dasharray="5 3" marker-end="url(#fn-arr-g4)" />
              <text x="490" y="132" text-anchor="middle" class="fn-good">实时传感器反馈（实际加药量 &amp; pH 状态）→ 自动闭环跟踪</text>

              <line x1="20" y1="160" x2="840" y2="160" stroke="var(--line)" stroke-width="1" />
              <text x="20" y="182" class="fn-mono">B. 投运前后控制稳定性直观对比</text>

              <line x1="56" y1="198" x2="56" y2="326" stroke="var(--line-strong)" stroke-width="1.2" />
              <line x1="56" y1="326" x2="824" y2="326" stroke="var(--line-strong)" stroke-width="1.2" />
              <text x="48" y="264" text-anchor="end" class="fn-good">目标值</text>
              <text x="824" y="344" text-anchor="end" class="fn-muted">连续运行时间 t →</text>

              <rect x="56" y="248" width="768" height="24" fill="var(--fn-good-soft)" />
              <line x1="56" y1="260" x2="824" y2="260" stroke="var(--fn-good)" stroke-width="1" stroke-dasharray="4 4" />

              <path d="M 60 260 C 120 206, 190 206, 250 260 C 310 314, 380 316, 440 260 C 500 212, 570 214, 630 260 C 690 308, 760 306, 820 256" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.55" />
              <path d="M 60 260 C 140 256, 210 263, 290 259 C 370 256, 440 262, 520 259 C 600 257, 680 262, 760 259 L 822 260" fill="none" stroke="var(--fn-good)" stroke-width="2.6" />

              <line x1="530" y1="180" x2="558" y2="180" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" />
              <text x="564" y="184" class="fn-muted">传统人工调控（大幅波动）</text>
              <line x1="708" y1="180" x2="736" y2="180" stroke="var(--fn-good)" stroke-width="2.6" />
              <text x="742" y="184" class="fn-good">AI + 自适应 PID</text>
            </svg>`
        }
      ]
    },

    en: {
      steps: [
        { num: "01 / Problem", name: "Lag & Chemical Waste" },
        { num: "02 / Data", name: "Cleaning & Lag Alignment" },
        { num: "03 / Model", name: "Optimal Dosage Forecast" },
        { num: "04 / Control", name: "Adaptive PID Closed-Loop" }
      ],
      prev: "← Prev",
      next: "Next →",
      stepFmt: (i, n) => `Step ${i} of ${n}`,
      cards: [
        {
          title: "01 · Legacy Fenton Pain Point: Process Lag Causes Under/Over-Dosing",
          badge: "WHY IT FAILS",
          caption:
            "<strong>Core bottleneck:</strong> Upstream water-quality shifts take minutes to reach downstream pH probes. Manual reactive tuning arrives too late (under-dosing) or overshoots (wasting sulfuric acid) while requiring constant operator attention.",
          svg: `
            <svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="fn-arr-me" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--ink-muted)" />
                </marker>
                <marker id="fn-arr-ae" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>
              <text x="20" y="24" class="fn-mono">A. Plant Pipeline &amp; Reactive Manual Loop (Significant Transport Lag)</text>

              <g class="fn-node">
                <rect x="20" y="42" width="150" height="66" rx="8" class="fn-box-accent" />
                <text x="95" y="68" text-anchor="middle" class="fn-accent">Upstream Spike</text>
                <text x="95" y="88" text-anchor="middle" class="fn-sub">Flow / pH jumps</text>
              </g>

              <line x1="170" y1="75" x2="292" y2="75" class="fn-wire-accent" marker-end="url(#fn-arr-ae)" />
              <g class="fn-node">
                <rect x="188" y="46" width="88" height="22" rx="4" class="fn-box-soft" />
                <text x="232" y="61" text-anchor="middle" class="fn-accent">Lag Δt</text>
              </g>

              <g class="fn-node">
                <rect x="296" y="42" width="140" height="66" rx="8" class="fn-box" />
                <text x="366" y="68" text-anchor="middle" class="fn-title">Acid Mixing Zone</text>
                <text x="366" y="88" text-anchor="middle" class="fn-sub">Sulfuric acid dosing</text>
              </g>

              <line x1="436" y1="75" x2="508" y2="75" class="fn-wire" marker-end="url(#fn-arr-me)" />
              <text x="472" y="66" text-anchor="middle" class="fn-muted">Mixing lag</text>

              <g class="fn-node">
                <rect x="512" y="42" width="154" height="66" rx="8" class="fn-box" />
                <text x="589" y="68" text-anchor="middle" class="fn-title">Downstream pH</text>
                <text x="589" y="88" text-anchor="middle" class="fn-accent">Detected too late!</text>
              </g>

              <line x1="666" y1="75" x2="704" y2="75" class="fn-wire" marker-end="url(#fn-arr-me)" />
              <g class="fn-node">
                <rect x="708" y="42" width="132" height="66" rx="8" class="fn-box-soft" />
                <text x="774" y="68" text-anchor="middle" class="fn-title">Manual Valve</text>
                <text x="774" y="88" text-anchor="middle" class="fn-sub">Slow · Labor heavy</text>
              </g>

              <path d="M 774 108 L 774 134 L 366 134 L 366 112" class="fn-wire-dash" marker-end="url(#fn-arr-me)" />
              <text x="570" y="128" text-anchor="middle" class="fn-muted">Delayed manual corrections → repeated oscillation</text>

              <line x1="20" y1="158" x2="840" y2="158" stroke="var(--line)" stroke-width="1" />
              <text x="20" y="180" class="fn-mono">B. Resulting pH Oscillation &amp; Acid Waste Under Manual Control</text>

              <line x1="56" y1="196" x2="56" y2="328" stroke="var(--line-strong)" stroke-width="1.2" />
              <line x1="56" y1="328" x2="824" y2="328" stroke="var(--line-strong)" stroke-width="1.2" />
              <text x="48" y="210" text-anchor="end" class="fn-mono">High</text>
              <text x="48" y="264" text-anchor="end" class="fn-good">3.6</text>
              <text x="48" y="320" text-anchor="end" class="fn-mono">Low</text>
              <text x="824" y="346" text-anchor="end" class="fn-muted">Time t →</text>

              <rect x="56" y="248" width="768" height="24" fill="var(--fn-good-soft)" />
              <line x1="56" y1="260" x2="824" y2="260" stroke="var(--fn-good)" stroke-width="1.2" stroke-dasharray="5 4" />
              <text x="816" y="243" text-anchor="end" class="fn-good">Target Band (pH ≈ 3.6)</text>

              <path d="M 326 260 C 365 322, 435 324, 488 260 Z" fill="var(--accent-soft)" />
              <path d="M 624 260 C 660 310, 725 310, 766 260 Z" fill="var(--accent-soft)" />
              <path d="M 60 260 C 110 260, 145 204, 215 204 C 270 204, 300 232, 326 260 C 365 316, 435 318, 488 260 C 525 220, 580 220, 624 260 C 660 306, 725 306, 766 260 C 788 242, 806 244, 822 252" fill="none" stroke="var(--accent)" stroke-width="2.4" />

              <g class="fn-node">
                <circle cx="215" cy="204" r="4.5" fill="var(--accent)" />
                <text x="215" y="193" text-anchor="middle" class="fn-accent">① Under-dosed (late detection)</text>
              </g>
              <g class="fn-node">
                <circle cx="408" cy="306" r="4.5" fill="var(--accent)" />
                <text x="408" y="344" text-anchor="middle" class="fn-accent">② Over-dosed (acid wasted)</text>
              </g>
              <g class="fn-node">
                <circle cx="694" cy="296" r="4.5" fill="var(--accent)" />
                <text x="694" y="344" text-anchor="middle" class="fn-accent">③ Repeated overshoot</text>
              </g>
            </svg>`
        },
        {
          title: "02 · Cloud Telemetry & Feature Engineering: Denoising and Lag Alignment",
          badge: "DATA & FEATURE PIPELINE",
          caption:
            "<strong>Why this matters:</strong> Raw plant signals are noisy and out of phase. Filtering faulty readings and shifting upstream signals by transport lag <code>Δt</code> lets the model link incoming water shifts directly to downstream acid demand.",
          svg: `
            <svg viewBox="0 0 860 340" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="fn-arr-b2e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--fn-blue)" />
                </marker>
                <marker id="fn-arr-a2e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <text x="24" y="26" class="fn-mono">① Cloud Sensor Ingestion</text>
              <rect x="20" y="40" width="214" height="278" rx="9" class="fn-box-soft" />

              <g class="fn-node">
                <rect x="34" y="56" width="186" height="72" rx="7" class="fn-box" />
                <text x="46" y="75" class="fn-title">Influent Flow Meter</text>
                <path d="M 46 110 Q 76 86, 108 104 T 168 96 T 206 106" fill="none" stroke="var(--fn-blue)" stroke-width="1.8" />
              </g>

              <g class="fn-node">
                <rect x="34" y="142" width="186" height="72" rx="7" class="fn-box" />
                <text x="46" y="161" class="fn-title">Multi-Point pH Probes</text>
                <path d="M 46 196 L 92 194 L 114 166 L 126 198 L 166 192 L 206 194" fill="none" stroke="var(--ink-secondary)" stroke-width="1.6" />
                <circle cx="114" cy="166" r="4" fill="var(--accent)" />
                <text x="124" y="172" class="fn-accent">Fault spike</text>
              </g>

              <g class="fn-node">
                <rect x="34" y="228" width="186" height="72" rx="7" class="fn-box" />
                <text x="46" y="247" class="fn-title">Acid Dosing Flow</text>
                <path d="M 46 280 L 90 280 L 95 268 L 155 268 L 160 282 L 206 282" fill="none" stroke="var(--fn-good)" stroke-width="1.8" />
              </g>

              <line x1="234" y1="179" x2="274" y2="179" class="fn-wire-blue" marker-end="url(#fn-arr-b2e)" />

              <text x="282" y="26" class="fn-mono">② Cleaning &amp; Lag Alignment</text>
              <rect x="278" y="40" width="276" height="278" rx="9" class="fn-box" />

              <g class="fn-node">
                <rect x="294" y="58" width="244" height="96" rx="7" class="fn-box-soft" />
                <text x="308" y="79" class="fn-title">Faulty Data Filtering</text>
                <text x="308" y="96" class="fn-muted">Remove sensor spikes, dropouts &amp; drift</text>
                <path d="M 310 134 L 368 132 L 386 108 L 398 134" fill="none" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 3" />
                <line x1="378" y1="106" x2="394" y2="122" stroke="var(--accent)" stroke-width="1.5" />
                <line x1="394" y1="106" x2="378" y2="122" stroke="var(--accent)" stroke-width="1.5" />
                <path d="M 310 134 Q 380 128, 450 131 T 522 128" fill="none" stroke="var(--fn-good)" stroke-width="2" />
              </g>

              <g class="fn-node">
                <rect x="294" y="170" width="244" height="130" rx="7" class="fn-box-blue" />
                <text x="308" y="191" class="fn-blue">Cross-Sensor Lag (Δt) Alignment</text>
                <text x="308" y="208" class="fn-sub">Sync upstream load with downstream pH</text>
                <text x="308" y="236" class="fn-muted">Up</text>
                <path d="M 342 238 Q 372 216, 402 238 T 462 238" fill="none" stroke="var(--fn-blue)" stroke-width="1.8" />
                <line x1="372" y1="226" x2="432" y2="226" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#fn-arr-a2e)" />
                <text x="402" y="221" text-anchor="middle" class="fn-accent">Shift Δt</text>
                <text x="308" y="276" class="fn-muted">Down</text>
                <path d="M 402 278 Q 432 256, 462 278 T 522 278" fill="none" stroke="var(--fn-good)" stroke-width="1.8" />
                <line x1="372" y1="242" x2="372" y2="286" stroke="var(--line-strong)" stroke-dasharray="3 3" />
                <line x1="432" y1="242" x2="432" y2="286" stroke="var(--line-strong)" stroke-dasharray="3 3" />
              </g>

              <line x1="554" y1="179" x2="594" y2="179" class="fn-wire-blue" marker-end="url(#fn-arr-b2e)" />

              <text x="602" y="26" class="fn-mono">③ Engineered Features</text>
              <rect x="598" y="40" width="242" height="278" rx="9" class="fn-box-soft" />

              <g class="fn-node">
                <rect x="614" y="60" width="210" height="68" rx="7" class="fn-box" />
                <text x="628" y="83" class="fn-title">Smoothed Statistics</text>
                <text x="628" y="102" class="fn-sub">Rolling mean, slope &amp; denoised trend</text>
                <text x="628" y="118" class="fn-muted">Suppresses probe jitter</text>
              </g>

              <g class="fn-node">
                <rect x="614" y="144" width="210" height="68" rx="7" class="fn-box" />
                <text x="628" y="167" class="fn-title">Lag-Aligned Features</text>
                <text x="628" y="186" class="fn-sub">Maps upstream shift to downstream pH</text>
                <text x="628" y="202" class="fn-muted">Enables proactive forecasting</text>
              </g>

              <g class="fn-node">
                <rect x="614" y="228" width="210" height="68" rx="7" class="fn-box" />
                <text x="628" y="251" class="fn-title">Process Interactions</text>
                <text x="628" y="270" class="fn-sub">Flow × dosage &amp; load rate features</text>
                <text x="628" y="286" class="fn-muted">Captures Fenton reaction physics</text>
              </g>
            </svg>`
        },
        {
          title: "03 · Predictive Model: Global Plant Context + Target pH → Optimal Dosage",
          badge: "ML / DL + SAFETY CLAMP",
          caption:
            "<strong>Key advantage:</strong> Instead of reacting to a single delayed probe, the model fuses real-time plant state, historical patterns, and operator target pH to predict the lowest-cost stable dosage—protected by dual safety clamps.",
          svg: `
            <svg viewBox="0 0 860 330" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="fn-arr-g3e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--fn-good)" />
                </marker>
                <marker id="fn-arr-m3e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--ink-muted)" />
                </marker>
                <marker id="fn-arr-a3e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <text x="20" y="24" class="fn-mono">Real-Time Inputs</text>

              <g class="fn-node">
                <rect x="20" y="42" width="196" height="82" rx="8" class="fn-box" />
                <text x="34" y="68" class="fn-title">Global Water Telemetry</text>
                <text x="34" y="88" class="fn-sub">Flow · Multi-point pH</text>
                <text x="34" y="106" class="fn-muted">Smoothed + lag-aligned</text>
              </g>

              <g class="fn-node">
                <rect x="20" y="142" width="196" height="68" rx="8" class="fn-box-accent" />
                <text x="34" y="168" class="fn-accent">Operator Target pH</text>
                <text x="34" y="190" class="fn-sub">e.g. target pH = 3.6</text>
              </g>

              <g class="fn-node">
                <rect x="20" y="228" width="196" height="68" rx="8" class="fn-box-soft" />
                <text x="34" y="254" class="fn-title">Historical Regimes</text>
                <text x="34" y="274" class="fn-muted">Past dosing-response data</text>
              </g>

              <path d="M 216 83 L 266 138" class="fn-wire" marker-end="url(#fn-arr-m3e)" />
              <line x1="216" y1="176" x2="266" y2="176" class="fn-wire-accent" marker-end="url(#fn-arr-a3e)" />
              <path d="M 216 262 L 266 212" class="fn-wire-dash" marker-end="url(#fn-arr-m3e)" />

              <text x="272" y="24" class="fn-mono">Model Core &amp; Safety Guardrails</text>
              <rect x="270" y="42" width="300" height="254" rx="10" class="fn-box" />

              <g class="fn-node">
                <rect x="288" y="60" width="264" height="104" rx="8" class="fn-box-blue" />
                <text x="420" y="92" text-anchor="middle" class="fn-blue">ML / Deep Learning Dosage Model</text>
                <g stroke="var(--fn-blue)" stroke-width="1.2" fill="none" opacity="0.78">
                  <circle cx="348" cy="122" r="3" fill="var(--fn-blue)" />
                  <line x1="348" y1="125" x2="334" y2="144" />
                  <line x1="348" y1="125" x2="362" y2="144" />
                  <circle cx="420" cy="122" r="3" fill="var(--fn-blue)" />
                  <line x1="420" y1="125" x2="406" y2="144" />
                  <line x1="420" y1="125" x2="434" y2="144" />
                  <circle cx="492" cy="122" r="3" fill="var(--fn-blue)" />
                  <line x1="492" y1="125" x2="478" y2="144" />
                  <line x1="492" y1="125" x2="506" y2="144" />
                </g>
              </g>

              <line x1="420" y1="164" x2="420" y2="188" class="fn-wire" marker-end="url(#fn-arr-m3e)" />

              <g class="fn-node">
                <rect x="288" y="192" width="264" height="86" rx="8" class="fn-box-soft" />
                <text x="420" y="216" text-anchor="middle" class="fn-title">Safety Clamping &amp; Bias Correction</text>
                <text x="420" y="238" text-anchor="middle" class="fn-sub">① Safe mean-range bounds</text>
                <text x="420" y="258" text-anchor="middle" class="fn-sub">② Max per-step slew-rate limit</text>
              </g>

              <line x1="570" y1="176" x2="612" y2="176" class="fn-wire-good" marker-end="url(#fn-arr-g3e)" />

              <text x="618" y="24" class="fn-mono">Output &amp; Verified Savings</text>

              <g class="fn-node">
                <rect x="616" y="42" width="224" height="114" rx="9" class="fn-box-good" />
                <text x="728" y="72" text-anchor="middle" class="fn-good">Optimal Acid Setpoint</text>
                <text x="728" y="96" text-anchor="middle" class="fn-title">Proactive · On-Demand</text>
                <text x="728" y="118" text-anchor="middle" class="fn-sub">Holds target pH steady</text>
                <text x="728" y="136" text-anchor="middle" class="fn-sub">Eliminates chemical waste</text>
              </g>

              <g class="fn-node">
                <rect x="616" y="172" width="224" height="124" rx="9" class="fn-box-soft" />
                <text x="632" y="196" class="fn-title">Production Cost Comparison</text>
                <text x="632" y="222" class="fn-muted">Manual</text>
                <rect x="692" y="211" width="128" height="14" rx="3" fill="var(--line-strong)" />
                <text x="632" y="250" class="fn-good">AI Model</text>
                <rect x="692" y="239" width="112" height="14" rx="3" fill="var(--fn-good)" />
                <rect x="804" y="239" width="16" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-dasharray="2 2" />
                <text x="632" y="278" class="fn-good">−12% Cost (>200K CNY/mo)</text>
              </g>
            </svg>`
        },
        {
          title: "04 · Adaptive PID Closed-Loop: Tracking Optimal Dosage in Production",
          badge: "CLOSED-LOOP CONTROL",
          caption:
            "<strong>Production impact:</strong> The AI model computes the optimal chemical-per-ton setpoint ahead of disturbances, while the adaptive PID controller continuously trims execution error via Alibaba Cloud IIoT.",
          svg: `
            <svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="fn-arr-g4e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--fn-good)" />
                </marker>
              </defs>

              <text x="20" y="24" class="fn-mono">A. Ingestion → Forecast → Adaptive PID → IIoT Closed-Loop Dispatch</text>

              <g class="fn-node">
                <rect x="20" y="42" width="150" height="66" rx="8" class="fn-box-blue" />
                <text x="95" y="68" text-anchor="middle" class="fn-blue">AI Forecast Model</text>
                <text x="95" y="88" text-anchor="middle" class="fn-sub">Optimal dosage setpoint</text>
              </g>

              <line x1="170" y1="75" x2="206" y2="75" class="fn-wire-good" marker-end="url(#fn-arr-g4e)" />

              <g class="fn-node">
                <circle cx="222" cy="75" r="14" class="fn-box" />
                <text x="222" y="79" text-anchor="middle" class="fn-title">Σ</text>
              </g>
              <text x="197" y="66" class="fn-mono">+</text>
              <text x="232" y="102" class="fn-mono">−</text>

              <line x1="236" y1="75" x2="270" y2="75" class="fn-wire-good" marker-end="url(#fn-arr-g4e)" />

              <g class="fn-node">
                <rect x="274" y="42" width="164" height="66" rx="8" class="fn-box-good" />
                <text x="356" y="68" text-anchor="middle" class="fn-good">Adaptive PID</text>
                <text x="356" y="88" text-anchor="middle" class="fn-sub">Live deviation trimming</text>
              </g>

              <line x1="438" y1="75" x2="478" y2="75" class="fn-wire-good" marker-end="url(#fn-arr-g4e)" />

              <g class="fn-node">
                <rect x="482" y="42" width="154" height="66" rx="8" class="fn-box" />
                <text x="559" y="68" text-anchor="middle" class="fn-title">Alibaba Cloud IIoT</text>
                <text x="559" y="88" text-anchor="middle" class="fn-sub">Safe setpoint dispatch</text>
              </g>

              <line x1="636" y1="75" x2="674" y2="75" class="fn-wire-good" marker-end="url(#fn-arr-g4e)" />

              <g class="fn-node">
                <rect x="678" y="42" width="162" height="66" rx="8" class="fn-box-soft" />
                <text x="759" y="68" text-anchor="middle" class="fn-title">Dosing Pumps / Line</text>
                <text x="759" y="88" text-anchor="middle" class="fn-sub">30,000 t/day production</text>
              </g>

              <path d="M 759 108 L 759 138 L 222 138 L 222 93" class="fn-wire-good" stroke-dasharray="5 3" marker-end="url(#fn-arr-g4e)" />
              <text x="490" y="132" text-anchor="middle" class="fn-good">Live Telemetry Feedback (Actual Dosing &amp; pH) → Closed-Loop Tracking</text>

              <line x1="20" y1="160" x2="840" y2="160" stroke="var(--line)" stroke-width="1" />
              <text x="20" y="182" class="fn-mono">B. Control Stability Before vs. After Rollout</text>

              <line x1="56" y1="198" x2="56" y2="326" stroke="var(--line-strong)" stroke-width="1.2" />
              <line x1="56" y1="326" x2="824" y2="326" stroke="var(--line-strong)" stroke-width="1.2" />
              <text x="48" y="264" text-anchor="end" class="fn-good">Target</text>
              <text x="824" y="344" text-anchor="end" class="fn-muted">Continuous Operation t →</text>

              <rect x="56" y="248" width="768" height="24" fill="var(--fn-good-soft)" />
              <line x1="56" y1="260" x2="824" y2="260" stroke="var(--fn-good)" stroke-width="1" stroke-dasharray="4 4" />

              <path d="M 60 260 C 120 206, 190 206, 250 260 C 310 314, 380 316, 440 260 C 500 212, 570 214, 630 260 C 690 308, 760 306, 820 256" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.55" />
              <path d="M 60 260 C 140 256, 210 263, 290 259 C 370 256, 440 262, 520 259 C 600 257, 680 262, 760 259 L 822 260" fill="none" stroke="var(--fn-good)" stroke-width="2.6" />

              <line x1="536" y1="180" x2="564" y2="180" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" />
              <text x="570" y="184" class="fn-muted">Manual Tuning (Oscillating)</text>
              <line x1="718" y1="180" x2="746" y2="180" stroke="var(--fn-good)" stroke-width="2.6" />
              <text x="752" y="184" class="fn-good">AI + Adaptive PID</text>
            </svg>`
        }
      ]
    }
  };

  let currentStep = 0;

  function mount(containerEl, lang) {
    if (!containerEl) return;
    const t = CONTENT[lang === "en" ? "en" : "zh"];

    containerEl.innerHTML = `
      <div class="fn-storyboard" id="fn-storyboard">
        <div class="fn-step-nav" role="tablist">
          ${t.steps
            .map(
              (s, i) => `
            <button type="button" role="tab" aria-selected="${i === currentStep}" class="fn-step-tab ${i === currentStep ? "is-active" : ""}" data-fn-step="${i}">
              <span class="fn-step-num">${s.num}</span>
              <span class="fn-step-name">${s.name}</span>
            </button>`
            )
            .join("")}
        </div>
        <div class="fn-stage" id="fn-stage"></div>
        <div class="fn-foot">
          <span id="fn-indicator"></span>
          <div class="fn-arrows">
            <button type="button" class="fn-arrow-btn" id="fn-prev">${t.prev}</button>
            <button type="button" class="fn-arrow-btn" id="fn-next">${t.next}</button>
          </div>
        </div>
      </div>
    `;

    const tabs = containerEl.querySelectorAll(".fn-step-tab");
    const stage = containerEl.querySelector("#fn-stage");
    const indicator = containerEl.querySelector("#fn-indicator");
    const btnPrev = containerEl.querySelector("#fn-prev");
    const btnNext = containerEl.querySelector("#fn-next");

    function renderStep(idx) {
      currentStep = Math.max(0, Math.min(t.cards.length - 1, idx));
      const card = t.cards[currentStep];

      tabs.forEach((tab, i) => {
        tab.classList.toggle("is-active", i === currentStep);
        tab.setAttribute("aria-selected", String(i === currentStep));
      });

      stage.innerHTML = `
        <div class="fn-card-inner">
          <div class="fn-diag-head">
            <h4 class="fn-diag-title">${card.title}</h4>
            <span class="fn-diag-badge">${card.badge}</span>
          </div>
          <div class="fn-svg-box">${card.svg}</div>
          <p class="fn-diag-caption">${card.caption}</p>
        </div>
      `;

      indicator.textContent = t.stepFmt(currentStep + 1, t.cards.length);
      btnPrev.disabled = currentStep === 0;
      btnNext.disabled = currentStep === t.cards.length - 1;
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderStep(Number(tab.getAttribute("data-fn-step"))));
    });
    btnPrev.addEventListener("click", () => renderStep(currentStep - 1));
    btnNext.addEventListener("click", () => renderStep(currentStep + 1));

    renderStep(currentStep);
  }

  window.FentonStoryboardWidget = { mount };
})();
