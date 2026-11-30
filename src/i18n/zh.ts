import type { Messages } from './types'

export const zh: Messages = {
  meta: {
    siteTitle: 'BiO — Building in One',
    defaultTitle: 'BiO — AI 驱动的面向工程领域的插件化设计平台',
    defaultDescription:
      '开源、原生 AI 驱动的联邦式工程设计平台。核心只提供运行时、共享契约与协调层，各专业模型与求解器通过插件即插即用。',
  },
  nav: {
    guide: '使用手册',
    developers: '开发者文档',
    roadmap: '路线图',
    legal: '合规与免责',
    github: 'GitHub',
    menuOpen: '打开导航菜单',
    menuClose: '关闭导航菜单',
    themeToLight: '切换到浅色主题',
    themeToDark: '切换到深色主题',
    switchLangLabel: 'EN',
  },
  disclaimerBar: {
    badge: 'v0.2 alpha',
    text: 'BiO 为设计辅助工具，不用于施工图审查、执业签字或竣工验收，计算与 AI 输出须由注册工程师复核。',
    linkText: '查看免责全文',
    dismiss: '收起提示',
  },
  home: {
    eyebrow: '开源工程设计平台 · MIT OR Apache-2.0 双许可',
    heroTitle: 'AI 驱动、人机协作的插件化工程设计平台。',
    heroSubtitle:
      '核心只提供运行时、共享契约与协调层；各专业模型由插件各自提供，以 BIM（IFC）作为交换视图。兼顾 AI 对话驱动与现代 3D 直接操作效率。',
    ctaUserGuide: '阅读使用手册',
    ctaDevDocs: '开发者入门',
    ctaGithub: 'GitHub',
    shotCaptionPrefix: '真机运行截图 · bio-demo-web',
    shotTabs: {
      struct: '3D 结构建模与视口',
      members: '构件表格与属性',
      cad: '二维图纸提取',
      plugins: '工作台插件管理',
    },
    stats: {
      versionLabel: '当前版本',
      versionValue: 'v0.2 alpha',
      testsLabel: '自动化测试',
      testsValue: '6,731+ 通过',
      coverageLabel: '代码覆盖率',
      coverageValue: '90.3%',
      licenseLabel: '开源许可',
      licenseValue: 'MIT / Apache-2.0',
    },
    pillarsEyebrow: '核心理念与架构差异化',
    pillarsTitle: '为现代工程工作流而生，拒绝陈旧与封闭',
    pillarsSubtitle:
      '受现代插件架构启发，BiO 将平台共享契约与专业实现彻底解耦，让个人与团队都能借助 AI 按需组装自己的工程工作台。',
    pillars: [
      {
        id: 'ai',
        badge: '原生 AI 驱动',
        title: 'AI 是一等公民与常驻入口',
        description:
          '通过明确的工具契约接入大模型；所有修改操作强制经过「提案 → 确认 → 执行」，并与工作台共用同一份 Ctrl+Z 撤销栈。',
      },
      {
        id: 'human',
        badge: '人机协作',
        title: '保留直接操作的高效界面',
        description:
          '精细改模与荷载指定人工点击远快于自然语言。BiO 提供现代深色 3D 视口、三栏工作台与非模态属性面板，人机随时接管。',
      },
      {
        id: 'federated',
        badge: '联邦插件',
        title: '按需定制、热插拔切换工作台',
        description:
          '基于 Cordis 宿主的单向依赖边界，插件只依赖 @zhuoju36/bio-sdk。结构分析、二维 CAD 与 OCCT 三维 CAD 可按 Profile 独立装配。',
      },
      {
        id: 'deterministic',
        badge: '确定性纪律',
        title: '数值结果可追溯、缺数据显式报错',
        description:
          '计算结果全部来自确定性内核（femrs Rust/WASM、OCCT），每项特性均与解析解或独立路径对拍；绝不静默补零。',
      },
    ],
    tracksEyebrow: '双轨入口',
    tracksTitle: '既给工程师提供上手手册，也为插件作者铺平道路',
    userTrack: {
      badge: '最终用户 · 使用手册',
      title: '在本地跑通结构分析、CAD 与 AI 工作流',
      description:
        '从零开始的安装指南、工作台界面导览、结构建模与求解步骤、三维实体操作，以及 AI 助手的安全使用边界。',
      steps: [
        '使用 Node 24 LTS 与 pnpm 一键拉起本地工作台',
        '按需切换结构、二维图纸或建筑三维方案 Profile',
        '查看位移变形、跨间解析内力图与 AI 提案确认流程',
      ],
      cta: '查看使用手册',
      ctaLink: '/zh/guide/getting-started',
    },
    devTrack: {
      badge: '开发者 · 扩展生态',
      title: '仅依赖 @zhuoju36/bio-sdk 开发专业插件',
      description:
        '深入理解 sdk → host → core 单向依赖架构、Cordis 生命周期、服务槽位注册、AI 工具契约与中英文术语硬规范。',
      codeTitle: '基于 @zhuoju36/bio-sdk 的最小插件',
      cta: '查看开发者文档',
      ctaLink: '/zh/developers/quickstart-plugin',
    },
    statusEyebrow: '透明的当前状态',
    statusTitle: '已经能做的事，与尚未开始的能力',
    statusSubtitle:
      '我们如实区分当前 v0.2 alpha 已交付的能力与远期规划，不夸大未上线特性，方便工程团队做出准确评估。',
    statusLinkText: '查看完整路线图 →',
    capabilities: [
      {
        area: '结构建模与有限元求解（femrs WASM）',
        status: 'delivered',
        statusLabel: '已交付',
        details:
          '支持线性静力、重力、模态、屈曲、时程、几何非线性、弧长法、P-Δ 与施工阶段（线性 + 几何非线性）。',
      },
      {
        area: '现代 3D 界面与结果持久化',
        status: 'delivered',
        statusLabel: '已交付',
        details:
          '点线/填充面切换、跨间线荷载解析内力图、变截面指定、右栏三标签只读属性与服务端 gzip+v8 结果缓存。',
      },
      {
        area: '二维 CAD 与多内核三维建模（OCCT / Mesh / SDF）',
        status: 'delivered',
        statusLabel: '已交付',
        details:
          'DXF 与 SAP2000 .s2k 往返；OCCT WASM + 可选原生 OCCT sidecar；交互式点/圆/椭圆/弧/样条/NURBS 曲线、曲面与多重曲面（Split/Rebuild/Offset/Shell）；Manifold 网格布尔、libfive SDF 与 STEP/IGES/Rhino .3dm/glTF 交换。',
      },
      {
        area: 'Bundle 组合契约与可停靠工作台 UI',
        status: 'delivered',
        statusLabel: '已交付',
        details:
          '@zhuoju36/bio-bundle（base + addon 装配）、命令行停靠栏、窗口/交叉框选、Gumball/Osnap 与主题系统。',
      },
      {
        area: 'AI 助手与计算书辅助（P5）',
        status: 'partial',
        statusLabel: '部分交付',
        details:
          'AI 常驻面板与「提案→确认→执行」工具网关已上线；智能体起草计算书与端到端演示持续推进中。',
      },
      {
        area: 'IFC 交换框架（P3）与跨专业协调 Checker（P4）',
        status: 'planned',
        statusLabel: '未开始',
        details:
          'IFC profile / IDS 投影校验、空间索引与跨专业一致性检查器、施工图渲染出图将在后续阶段推进。',
      },
    ],
  },
  docs: {
    userSectionTitle: '使用手册（最终用户）',
    devSectionTitle: '开发者文档（插件生态）',
    onThisPage: '本页大纲',
    openMenu: '文档目录',
    closeMenu: '关闭目录',
    prevPage: '上一篇',
    nextPage: '下一篇',
    updatedLabel: '最近更新',
    missingTranslationTitle: '该文档暂无当前语言版本',
    missingTranslationBody: '以下展示的为参考语言版本，欢迎通过 GitHub PR 协助完善翻译。',
    missingTranslationLink: '切换阅读语言',
    copyCode: '复制',
    copiedCode: '已复制',
  },
  roadmap: {
    eyebrow: '项目现状与规划',
    title: '开发里程碑与架构原则',
    subtitle:
      '当前版本为 v0.2 alpha：结构专业已可端到端运行，下一步重点是补全 IFC 交换框架（P3）与跨专业协调层（P4）。',
    deliveredTitle: '各阶段交付进度',
    upcomingTitle: '六条不可妥协的设计原则',
    principlesTitle: '每条原则都明确写清“因此我们拒绝什么”',
    phases: [
      {
        id: 'P0',
        title: '仓库骨架与核心契约包',
        status: 'delivered',
        statusLabel: '已交付',
        summary: '在 @zhuoju36/bio-core 中定义标识、空间、模型、协调、profile、事件、插件清单与版本范围契约。',
      },
      {
        id: 'P1',
        title: 'Cordis 宿主适配层与 SDK 边界',
        status: 'delivered',
        statusLabel: '已交付',
        summary: '实现拓扑清单装载、事件桥接、版本兼容门禁，并用 @zhuoju36/bio-sdk 隔离宿主运行时。',
      },
      {
        id: 'P2 / P2.5',
        title: '结构专业模型、femrs 接入与 3D 界面',
        status: 'delivered',
        statusLabel: '已交付',
        summary: '工程模型到分析 IR 派生、femrs WASM 求解、三栏 3D 视口与线性/非线性施工阶段分析。',
      },
      {
        id: 'P6–P10 / 三维 CAD',
        title: 'DXF/.s2k、交互式三维 CAD（NURBS/多重曲面/网格/SDF）、原生 Sidecar 与 Bundle',
        status: 'delivered',
        statusLabel: '已交付',
        summary:
          '完成 DXF/.s2k 往返、OCCT WASM 与可选原生 sidecar、交互式曲线与多重曲面分割/偏移壳、Manifold 网格布尔、libfive SDF、.3dm/glTF 交换、@zhuoju36/bio-bundle 装配及可逆 AI 工具网关。',
      },
      {
        id: 'P5',
        title: 'AI 起草计算书与渲染出图',
        status: 'partial',
        statusLabel: '部分交付',
        summary: 'AI 对话条与提案确认机制已交付，智能体自动起草计算书与完整出图流程仍在建设中。',
      },
      {
        id: 'P3',
        title: 'IFC 交换框架',
        status: 'planned',
        statusLabel: '未开始',
        summary: '各专业 IFC profile、IDS 声明、投影器与 CI 校验管线。',
      },
      {
        id: 'P4',
        title: '跨专业协调层落地',
        status: 'planned',
        statusLabel: '未开始',
        summary: '空间索引构建与首个跨专业一致性核对 Checker。',
      },
    ],
    principles: [
      { title: '1. 联邦优先于统一', reject: '拒绝一个试图服务全部专业的通用大一统模型。' },
      { title: '2. 共享服务，不共享模型', reject: '统一标识、空间、单位与材料身份；保持各专业领域语义独立。' },
      { title: '3. 交换视图，不做真相', reject: 'IFC 只是随时可重新生成的投影视图，不作为唯一真相源。' },
      { title: '4. 契约优先于实现', reject: '平台承诺的是接口与语义，不把调用方绑定到某个具体实现库。' },
      { title: '5. 确定性优先于智能', reject: '进入计算书的每个数值必须来自确定性求解器，并附带来源标记。' },
      { title: '6. 显式失败优先于静默降级', reject: '读不懂或缺数据时显式报错，绝不静默补零敷衍。' },
    ],
  },
  legal: {
    eyebrow: '合规、许可与工程边界',
    title: '免责声明、开源许可与隐私说明',
    subtitle: '清晰的工程责任边界与透明的开源合规信息，保护每一位用户与贡献者。',
    disclaimerTitle: '工程用途免责声明（硬性边界）',
    disclaimerPoints: [
      '本软件是设计辅助工具，不用于施工图审查、执业签字，也不作为竣工/验收依据。',
      '所有结构计算、规范验算、AI 输出与导出文件必须由注册工程师独立复核。',
      '软件按“现状”提供，不提供任何明示或默示担保；AI 可能出错或产生幻觉，不可逆操作必须人工确认。',
    ],
    licenseTitle: 'MIT OR Apache-2.0 双许可',
    licenseBody:
      'BiO 采用 MIT OR Apache-2.0 双许可分发，您可以任选其一使用或分发；社区贡献遵循 DCO（开发者原创声明）。',
    thirdPartyNote:
      '第三方组件（含 LGPL-2.1 的 OCCT / opencascade.js wasm、MPL-2.0 的 libfive、Apache-2.0 的 manifold-3d 及 MIT 的 three / cordis）的清单与分发义务详见主仓库 THIRD_PARTY_LICENSES.md。',
    privacyTitle: '本地优先与隐私流向',
    privacyPoints: [
      '本地优先：工程模型、求解缓存与插件配置均保留在你的本地设备或自建环境中。',
      '零遥测：BiO 平台自身不内置任何行为追踪或数据上报遥测。',
      'AI 数据流向：仅当你主动配置外部大模型 API 并发送指令时，上下文才会提交给你指定的模型服务商。',
    ],
    repoLinksTitle: '主仓库 zhuoju36/bio 权威合规文件',
  },
  footer: {
    tagline: 'AI 驱动、面向工程领域的联邦式插件化设计平台。',
    colDocs: '文档中心',
    colResources: '生态与仓库',
    colCompliance: '信任与合规',
    disclaimer:
      '设计辅助工具，不用于施工图审查、执业签字或竣工验收。所有计算、AI 输出与导出文件须由注册工程师复核。',
    copyright: 'MIT OR Apache-2.0 双许可 · 本地优先、无内置遥测',
  },
  notFound: {
    code: '404',
    title: '页面不存在',
    description: '你访问的页面或文档路径不存在，可能已被移动。',
    backHome: '返回首页',
    goGuide: '查看使用手册',
  },
}
