# BiO Website & Documentation Plan (`site-plan.md`)

> **Status**: v1.0 Draft (2026-11-30)  
> **Repository**: `bio-site` (Official website & unified documentation for [BiO — Building in One](https://github.com/zhuoju36/bio))  
> **Languages**: Bilingual from day one — English (`/en/`) & Simplified Chinese (`/zh/`)  
> **Deployment**: Cloudflare Pages (pure static / SSG pre-rendered `dist/`, platform-agnostic)

---

## 1. 站点定位（Positioning）

`bio-site` 是开源工程设计平台 **BiO（Building in One）** 的官方门户与统一文档站，承担两项同等重要的职责：

1. **对外展示与信任建立（Official Site）**：向全球工程界与开源社区清晰传达 BiO 的核心理念（原生 AI 驱动、人机协作、组合式插件架构、现代 3D 体验）、当前真实进展（如 `v0.2 alpha` 已交付能力与路线图）以及明确的工程免责边界。
2. **双轨文档中心（Unified Docs）**：在同一个站点内，同时服务**最终用户（基本使用手册）**与**开发者（架构与插件开发指南）**，降低从“了解 → 本地试用 → 编写自己的专业插件”的全链路门槛。

---

## 2. 目标受众与核心诉求（Target Audiences）

| 受众 | 典型画像 | 来网站想解决什么问题 | 核心入口 |
| --- | --- | --- | --- |
| **最终用户（End Users）** | 结构工程师、建筑师、高校师生、工程技术爱好者 | 1. BiO 能做什么、不能做什么？<br>2. 怎么在本地安装和运行？<br>3. 怎么完成一个从建模到求解、看结果、用 AI 助手的基础流程？<br>4. 能否导入/导出 DXF、SAP2000 `.s2k`、STEP？ | 首页 → **使用手册（User Guide）** |
| **开发者（Developers）** | 想为自己团队定制工程工作流的工程师、插件作者、开源贡献者 | 1. 组合式插件架构和 6 条设计原则是什么？<br>2. 如何用 `@building-in-one/bio-sdk` 写出第一个插件？<br>3. 如何向 AI 助手注册自己的工具契约？<br>4. 源码结构、测试与贡献（DCO / 双许可）流程是什么？ | 首页 → **开发者文档（Developer Guide）** |
| **评估者 / 社区（Evaluators）** | 技术负责人、开源社区关注者 | 1. 项目当前成熟度、测试覆盖率与路线图？<br>2. 开源许可（MIT / Apache-2.0）、第三方组件（含 LGPL/MPL）与隐私/免责合规情况？ | 首页 → **路线图 / 合规与许可** |

---

## 3. 站点地图与信息架构（Sitemap）

所有内容页面均挂载在语言前缀 `/en/...` 与 `/zh/...` 下；根路径 `/` 根据浏览器 `Accept-Language`（优先记住用户上次手动选择）自动重定向到 `/zh/` 或 `/en/`（默认兜底 `/en/`）。

```text
/                              → 自动语言路由（/en/ 或 /zh/）
├── /:lang/                    → 首页（Landing Page）
├── /:lang/suites              → 四大基础套件介绍（面向最终用户，介绍二维绘图 / 三维建模 / 建筑方案 / 结构设计功能特点）
├── /:lang/guide/              → 【最终用户】基本使用手册（User Manual）
│   ├── getting-started        → 快速开始（环境要求 Node 24 LTS / pnpm、安装与启动）
│   ├── workspace-overview     → 界面与工作台导览（Ribbon、左/中/右栏、底栏、AI 条、状态栏）
│   ├── structural-workflow    → 结构分析基础流程（建模 → 截面/材料 → 荷载 → 求解 → 结果查看）
│   ├── cad3d-workflow         → 三维 CAD 与建筑方案基础（OCCT 实体、拉伸/布尔、STEP 导入导出）
│   ├── ai-assistant           → AI 助手使用说明（模型配置、策略边界与 undo 对账、KV-Cache 与复合撤销）
│   ├── import-export          → 文件与数据交换（DXF、SAP2000 .s2k、STEP、结果持久化）
│   ├── plugin-management      → 工作台与插件管理（切换 Profile、启用/禁用插件）
│   └── faq                    → 常见问题与工程边界（含术语速查：节点 vs 结点）
├── /:lang/developers/         → 【开发者】架构与插件开发指南（Developer Guide）
│   ├── architecture           → 平台架构总览（6 条设计原则、单向依赖、组合协作路线）
│   ├── quickstart-plugin      → 编写第一个插件（基于 bio-example-hello-plugin 与 @building-in-one/bio-sdk）
│   ├── core-contracts         → 核心契约与宿主机制（bio-core、Cordis 宿主、事件与槽位）
│   ├── ai-tool-contract       → 为 AI 助手提供工具（工具注册、可逆编辑、确认网关）
│   ├── ui-and-tokens          → 界面扩展与设计规范（Slot、Ribbon、Design Tokens）
│   ├── terminology            → 中英文术语权威对照（对齐 bio/docs/terminology.md）
│   └── contributing           → 本地开发、测试、DCO 与贡献指南
├── /:lang/roadmap             → 现状与路线图（已交付能力矩阵 + P3/P4/P5 规划）
└── /:lang/about               → 关于（作者信息、联系方式、合规与免责；`/:lang/legal` 重定向至此页 `#legal`）
```

---

## 4. 首页叙事结构（Landing Page Structure）

首页保持克制、高信息密度的工程审美，不堆砌空泛营销词，首页不展示顶部横幅，按以下 6 个模块组织：

1. **Hero 区**：
   - 一句话定位：AI-driven, plugin-based engineering design platform / AI 驱动、面向工程领域的插件化设计平台。
   - 两个明确的主 CTA：**阅读使用手册（User Guide）** + **开发者入门（Developer Docs）**，以及次级按钮 **GitHub**。
   - 右侧/下方展示 `bio` 真实 3D 工作台截图（点线/实体视口、内力图或三维 CAD 界面，非概念假图）。
2. **四大核心特性卡片**：
   - **原生 AI 驱动**：AI 是一等公民，通过工具契约、写后 undo 对账与可撤销工具边界安全协作（含 254 条 AI 工具与专业规则包）。
   - **人机协作设计**：保留现代桌面级 3D 交互界面，精细修改由人直接操作，效率优先。
   - **组合式插件架构**：核心只提供契约与运行时，专业模型由插件提供，热插拔切换工作台。
   - **确定性数值纪律**：计算结果全部来自确定性有限元/几何内核（`femrs`、OCCT），缺数据显式报错，不静默降级。
3. **四大基础套件 2×2 概览区（面向最终用户）**：
   - 展示**二维绘图**、**三维建模**、**建筑方案**与**结构设计**四套开箱即用工作台的功能亮点与适用场景（不出现面向开发者的架构术语），提供直达 `/:lang/suites#<id>` 详情链接。
4. **双轨入口区（Users vs Developers）**：
   - 左侧「我是工程师 / 最终用户」：3 步快速开始 + 结构分析 / 3D CAD / AI 助手手册直达。
   - 右侧「我是开发者 / 插件作者」：极简 `@building-in-one/bio-sdk` 代码示例 + 架构与插件开发直达。
5. **当前能力与透明路线图摘要**：
   - 清晰列出「已经能做的事」（结构静力/模态/屈曲/时程/非线性/施工阶段、GB 50017 钢结构验算、真实截面实体与荷载工况预览、OCCT 3D CAD 与原生 Blend/MatchSrf/Untrim、QuadRemesh、DXF/`.s2k`/STEP）与「尚未开始」（IFC 交换、出图详图），体现开源工程项目的诚实与严谨。
6. **Footer**：开源双许可（MIT OR Apache-2.0）、本地优先无遥测声明、免责声明、GitHub / Issues 链接、语言切换。

---

## 5. 迭代计划（Phased Rollout）

### Phase 1 — MVP（首版上线）
- 双语架构（`/en/` 与 `/zh/` 完整切换、语言记忆、根路径自动跳转）。
- 首页（Landing Page）完整实现（含真实截图、响应式适配、亮/暗主题）。
- **使用手册 MVP**：快速开始、界面导览、结构分析基础流程、AI 助手使用、FAQ。
- **开发者文档 MVP**：平台架构总览、编写第一个插件、中英文术语约定、贡献指南。
- 路线图页 + 合规与免责页。
- 预渲染（SSG）+ 基础 SEO（`<title>`、`<meta description>`、`hreflang`、OG 标签、`sitemap.xml`）+ Cloudflare Pages 自动部署配置。

### Phase 2 — 内容深化与检索
- 补齐使用手册进阶章节（三维 CAD 完整教程、`.s2k` / DXF 导入导出详解、插件管理）。
- 补齐开发者进阶章节（核心契约深度指南、AI 工具契约、UI Slot 扩展）。
- 客户端全文搜索（支持中英文分词，零后端依赖，如 Pagefind 或轻量本地索引）。
- 与 `bio` 主仓库的半自动同步脚本（同步最新版本号、测试数、真机截图与术语表校验）。

### Phase 3 — 生态与交互增强（远期）
- 插件目录页（展示官方与社区插件清单及可信级别）。
- 在线只读示例/轻量 WASM 演示（视浏览器包体与性能评估决定）。

---

## 6. 内容口径与合规红线（Content Rules）

1. **诚实反映当前状态**：严禁把路线图中的未交付能力（如 IFC 交换、规范验算条文、施工图出图）写成“已支持”。
2. **术语严格一致**：中文文档必须遵守 `bio/docs/terminology.md`（例如工程模型用「**节点** `joint` / **构件** `member`」，有限元分析模型用「**结点** `node` / **单元** `element`」）。
3. **工程免责不可隐藏**：Footer 与使用手册首页必须有清晰可见的免责入口，明确“设计辅助工具，结果须由注册工程师复核”。
4. **双语同步原则**：导航、首页、核心文档路由在 `en` 与 `zh` 下保持结构 1:1 对称；若个别长文暂缺某一语言版本，需显式提示并提供另一语言链接，不可出现死链或静默空白。
