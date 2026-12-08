---
title: 权威术语表（基础架构与五大内置套件）
description: 系统收录 BiO 基础架构及二维绘图、三维建模、建筑方案、结构设计与 BIM 查看五大内置 Profile 的中英文术语规范
order: 3
updated: "2026-12-08"
---

# 权威术语表

为保证平台契约、插件文档与界面文案的严格一致，BiO 按**基础架构**与**五大内置 Profile / 官方套件（`cad-only`、`modeling`、`arch-scheme`、`struct`、`bim`）**分类维护统一术语（与主仓库 `bio/docs/terminology.md` 及各包契约保持对齐）。

> [!WARNING]
> 在契约与代码标识符中一律使用英文；中文仅用于文档与 UI 文案。跨套件交互时，**「节点」(`joint`) 与「结点」(`node`)**、**「构件」(`member`) 与「单元」(`element`)** 属于不同模型层，严禁混用。

---

## 1. BiO 基础架构术语（Platform & Architecture）

### 1.1 插件运行、组合契约与装配

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `discipline` | **专业** | 建筑 / 结构 / 给排水 / 暖通 / 电气等独立自治专业 |
| `base discipline` | **基础专业** | 无工程领域语义、可被各专业依赖的底层载体（如二维图纸 `bio-draft`、三维实体 `bio-solid`） |
| `manifest` / `PluginManifest` | **插件清单** | 描述插件身份、能力、服务槽位与依赖关系的声明元数据 |
| `profile` / `BioProfile` | **投影 / 工作台配方** | 既指专业模型向 IFC 的有损投影，也指运行时装配出的一套完整工作台（`cad-only`、`modeling`、`arch-scheme`、`struct`、`bim`） |
| `bundle` / `BioBundleManifest` | **套件包（Bundle）** | 可组合的插件发行包：分为基础套件（`base`）与扩展套件（`addon`），解析后生成 `BioBundleLock`（锁定清单） |
| `trustLevel` | **可信级别** | `official` / `partner` / `community` / `experimental`，反映代码与契约可验证程度，不代表商业分成 |
| `provides` / `capabilities` | **提供槽位 / 能力标签** | `provides` 供其他插件 `inject` 依赖；`capabilities` 用于能力表判定与人机检索 |
| `requires` / `recommends` | **硬依赖 / 软依赖** | 缺 `requires` 导致装载失败；缺 `recommends` 降级运行并给出诊断提示 |

### 1.2 协调层、界面外壳与 AI / 沙箱机制

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `spatial index` | **空间索引** | L1s 共享空间定位与包围盒检索机制 |
| `SpatialNode` | **空间节点** | 空间索引树中的节点，与有限元求解结点无关 |
| `contributor` | **参与方** | 参与跨专业协调的某一个专业模型 |
| `checker` | **规则** | 一条跨专业一致性或冲突核对规则 |
| `issue` | **问题** | 协调层或校验器（`validate*`）产出的矛盾/校验条目（畸形输入报问题而不抛异常） |
| `Ribbon` / `Slot` / `Dock` | **功能区 / 槽位 / 停靠栏** | `@building-in-one/bio-ui` 外壳提供的界面骨架与插件注入位 |
| `CommandDock` | **统一命令坞** | `@building-in-one/bio-command`（`main` 分支工作区包，尚未发布至 npm）提供的纯 TS 命令注册、解析、补全与历史状态机 |
| `ViewportHost` / `SceneProvider` | **统一三维视口宿主 / 场景提供者** | `@building-in-one/bio-viewport`（`main` 分支工作区包，尚未发布至 npm）提供的统一 `three.js` 视口契约，由各三维专业插件实现提供者接入 |
| `CPlane` | **工作平面** | 视口绘图与捕捉所依赖的当前基准平面 |
| `proposal` / `plan` | **计划 / 修改提案** | `/plan` 模式下的只读审批计划（确认写入后进共享命令撤销栈） |
| `PythonSandbox` (`bio.emit()`) | **Python 沙箱** | 基于 Pyodide `0.27.5` 隔离 Worker 的沙箱插件（`@building-in-one/bio-plugin-python-sandbox`），提供 `python.run_analysis` 与 `python.run_batch_ops` |

---

## 2. 二维绘图套件（`cad-only`）

> 对应包：`@building-in-one/bio-draft`、`@building-in-one/bio-plugin-cad`、`@building-in-one/draft-wasm`（npm 已发布 `0.1.0`，上游 `draft-rs` `main` 分支包含 `0.1.1` 演进：`draft-io` / `draft-geom`）与可选 `draft-sidecar`。

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `DraftEntity` | **图元** | 二维图纸中的扁平几何载体，**不含工程语义**（只有线/圆/弧，没有梁/墙） |
| `EntityKind` | **图元种类** | `line` / `circle` / `arc` / `polyline` / `point` / `text` / `polyline3d` / `face3d` / `hatch` / `insert` / `viewport` / `dimension` / `other` |
| `MTEXT` | **多行文字** | 支持真实对齐渲染与样式管理的多行 CAD 文字 |
| `DraftLoop` | **边界环** | `hatch`（填充）的一条封闭顶点环 `[x, y, z]` |
| `bulge` | **凸度** | 多段线相邻顶点之间圆弧段的弯曲参数 |
| `layer` / `elevation` | **图层 / 标高** | 图元的组织分层与所在 Z 向高度 |
| `snap` | **对象捕捉** | 端点、中点、交点、垂足等绘图精确定位捕捉 |
| `intersect` | **交点打断** | 由 `draft-geom` 内核提供的线/弧相交计算与打断操作 |
| `window / crossing selection` | **窗口选择 / 交叉选择** | 左→右拖拽仅选中完全包含图元；右→左拖拽触碰即选中 |
| `DXF` / `DWG` (`draft-sidecar`) | **交换图纸格式 / DWG 原生外挂** | 经由 `@building-in-one/draft-wasm`（npm `0.1.0`，`draft-rs` `main` 分支 `0.1.1`）与可选原生 `draft-sidecar` 完成读写与大文件流式解析 |

---

## 3. 三维建模与建筑方案套件（`modeling`、`arch-scheme`）

> 对应包：`@building-in-one/bio-geo`、`bio-geo-model`、`bio-solid`、`bio-mesh`、`bio-mesh-manifold`、`bio-sdf`、`bio-3dm`、`bio-3dm-native`、`bio-gltf`、`bio-occt-native`、`bio-plugin-cad3d`、`bio-bundle-arch-scheme`，以及 `geom-rs`（`0.1.0`）与 `tools/3dm-sidecar`。

### 3.1 文档、内核与边界

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `ArchDocument` | **三维几何文档** | `bio-geo` 定义的三维几何对象存储与引用图文档（v6 支持类型化曲线与参数化域） |
| `SolidKernel` | **三维实体内核** | `bio-solid` 抽象的 B-Rep 内核 SPI（默认 OCCT WASM，可选原生 Sidecar） |
| `geom-rs` | **净室 Rust 几何内核** | 独立净室 Rust NURBS/B-Rep/网格内核（`0.1.0`，`MIT OR Apache-2.0`；6 个已实现 crate，消费 `3dm-sidecar` NDJSON） |
| `KernelCapabilities` | **内核能力表** | 运行时能力闸门（明确标识支持或禁用能力，如 `stepImport`、`brepFillet`） |
| `sidecar` (`bio-occt-sidecar` / `3dm-sidecar`) | **原生外挂进程** | 可选本地原生 OCCT 或 OpenNURBS `.3dm` NDJSON 外挂进程 |

### 3.2 类型化曲线、参数化、NURBS 曲面与块

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `typed curves`（R2–R7） | **类型化曲线** | 分别保存 `line`、`arc`、`ellipse`、`polyline`、`polycurve` 与 `nurbs-curve`，保持解析保真 |
| `GeoParameterization` | **参数化域字段** | 曲线/曲面可选的 `domain`、`domainV`、`periodic`、`periodicV`、`seam`、`seamV` 参数域元数据 |
| `NURBS` | **非均匀有理 B 样条** | 由控制极点（`controlPoints`）、次数（`degree`）、节点矢量（`knots`）与重数（`multiplicities`）定义 |
| `Polysurface` | **多重曲面** | 持久化存储的「精确 B-Rep + 拓扑 + 显示网格」复合曲面对象 |
| `sub-object` | **子对象** | 多重曲面或网格内部可独立拾取编辑的面（`face`）、边（`edge`）、顶点（`vertex`） |
| `Split` / `ExtractSrf` / `Explode` | **分割 / 提取面 / 炸开** | 多重曲面面级编辑命令 |
| `OffsetSrf` / `Shell` / `Rebuild` | **曲面偏移 / 抽壳 / 重建** | 多面几何厚度生成与重建恢复路径 |
| `block-definition` / `block-instance` | **块定义 / 块实例** | 可复用几何原型定义及支持嵌套与非等比缩放的实例引用 |
| `selection set` / `userStrings` / `userData` | **选择集 / 用户字符串 / 用户数据** | 命名选择集与兼容 Rhino `.3dm` 往返的自定义属性元数据 |
| `Gumball` / `Osnap` | **操作轴 / 三维捕捉** | 视口内交互式平移/旋转/缩放手柄与三维几何捕捉 |

### 3.3 网格、SDF 与三维交换格式

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `MeshData` / `MeshKernel` | **网格数据 / 网格内核** | 通用三角网格契约与 `manifold-3d` WASM 布尔、减面（`decimation`）、焊接（`weld`）与流形校验 |
| `SDF` / `f-rep` | **带符号距离场 / 函数表示** | 基于 `libfive` WASM 的隐式实体建树与 Dual Contouring 提网格 |
| `B-Rep` | **边界表示** | 精确拓扑实体几何（包含点、边、环、面、壳） |
| `STEP` / `IGES` / `BREP` / `.3dm` / `glTF` | **三维交换格式** | 分别用于工业 CAD 交换、Rhino OpenNURBS 读写（`bio-3dm` / `3dm-sidecar`）与轻量可视化输出（`bio-gltf`） |

---

## 4. BIM / IFC 查看套件（`bim`）

> 对应包：`@building-in-one/bio-ifc`、`@building-in-one/bio-ifc-webifc`、`@building-in-one/bio-plugin-ifc`、`@building-in-one/bio-plugin-bim`。

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `IFC Link` | **IFC 链接文件** | 多文件只读 IFC 工程（`bim-project`）中的外链模型条目 |
| `Clash / Collision Check` | **碰撞检查** | 跨链接 IFC 构件的碰撞检查 MVP |
| `exchange view` | **只读交换视图** | 通过 `web-ifc` 解析生成的只读视图，绝不作为可编辑主文档源 |

---

## 5. 结构设计套件（`struct`）

> 对应包：`@building-in-one/bio-struct-model`、`@building-in-one/bio-struct-analysis`、`@building-in-one/bio-struct-from-draft`、`@building-in-one/bio-struct-orchestrator`、`@building-in-one/bio-struct-solver-femrs`、`@building-in-one/bio-plugin-struct*`、`@building-in-one/bio-plugin-library-cn`、`@building-in-one/bio-plugin-norm-cn`、`@building-in-one/bio-plugin-steel-design`、`@building-in-one/bio-plugin-concrete-design`。

### 5.1 工程模型 vs 分析模型 IR（硬规则区分）

| 所属模型 | 英文标识符 | 中文规范用词 | 说明 |
|---|---|---|---|
| **工程模型**（`ProjectDocument` v7/v8） | `joint` | **节点** | 持久物理连接实体（`join_joints` / `split_joint`、模型树、点画、支座锚点、孤立点） |
| **工程模型**（`ProjectDocument` v7/v8） | `member` | **构件** | 工程实体统称；几何维度包含 `frame`（框架）/ `surface`（面）/ `solid`（体块）/ `cable`（索） |
| **工程模型**（特化角色） | `beam` / `column` / `brace` / `wall` / `slab` | **梁 / 柱 / 支撑 / 墙 / 板** | 多高层等特化插件赋予构件的工程角色，**不进入**分析模型 IR |
| **分析模型 IR**（`AnalysisModel`） | `node` / `AnalysisNode` | **结点** | 有限元求解点：坐标 + 自由度 + 位移/内力/反力结果 |
| **分析模型 IR**（`AnalysisModel`） | `element` / `AnalysisElement` | **单元** | 离散化计算单元：杆系单元（`frame`）/ 壳单元（`shell`）/ 实体单元（`solid`）/ 桁架（`truss`）/ 索（`cable`）/ 张拉膜（`tension-membrane`） |

> [!CAUTION]
> **简记口诀**：用户在界面中能选中、能点画的工程交汇点写「**节点**」（代码用 `joint`）；求解器结果里的自由度位置写「**结点**」（代码用 `node`）。

### 5.2 工程建模、组合截面与材料

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `grid` / `grid axis` | **轴网 / 轴线** | 结构定位与组织的纯工程参照体系 |
| `storey` | **层 / 楼层** | 多高层特化中的竖向楼层分组（用于层间位移角等指标统计） |
| `opening` | **洞口** | 板或墙等面构件上的开洞 |
| `section` / `taper` | **截面 / 变截面** | 构件断面定义；变截面支持 `i/j` 两端截面与线性/阶梯分段 |
| `composite` (`SRC` / `CFST`) | **组合截面（型钢混凝土 / 钢管混凝土）** | `Document` v8 多材料组合截面（`parts` + `referenceMaterialId`） |
| `dual-α` | **双热膨胀系数** | 面向组合材料温度荷载的双 `α` 热膨胀参数 |
| `cable` / `tension-membrane` | **索 / 张拉膜** | 仅受拉索单元与张拉膜结构行为 |
| `support` / `footing` / `foundation` | **支座 / 基础 / 地基基础** | 锚固于 `joint` ID 的边界支座与下部结构 |
| `import snapshot` | **导入即快照** | 材料/截面库导入文档时复制快照，避免外部库升级污染已算工程 |

### 5.3 有限元分析、Sidecar 与规范验算

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `DOF` | **自由度** | 结点在空间中的平动与转动未知量分量 |
| `constraint` / `restraint` | **约束 / 支座约束** | 固定、铰接、弹簧或刚性连接（MPC）自由度约束 |
| `end release` / `local axis` / `β angle` | **端部释放 / 局部轴 / β 角** | 杆系构件端部的弯矩/剪力释放及局部坐标系旋转角 |
| `initial strain` (`setElementInitialStrain2D`) | **面内初始应变** | `fem-rs` 支持的壳/膜单元面内初始应变荷载 |
| `load pattern` / `load case` / `load combination` | **荷载样式 / 荷载工况 / 荷载组合** | 三层荷载体系（线性静力、重力、模态、屈曲、时程、几何非线性、弧长法、`P-Δ`、施工阶段） |
| `staged construction` | **施工阶段** | 随施工步激活/钝化构件（含 `Shell4`、`Link`、节点弹簧与 MPC）的线性或几何非线性分析 |
| `femrs --sidecar` | **原生求解外挂进程** | 多线程原生 NDJSON `fem-rs` 求解器（`main` 分支 `0.1.1`），未配置时透明回退 `@building-in-one/fem-wasm`（npm `0.1.0`） |
| `D/C`（统一 `0–1` 云图） | **需求能力比（D/C 比值云图）** | 钢结构（`bio-plugin-steel-design`）与混凝土（`bio-plugin-concrete-design`）共用的统一 `0–1` 利用率云图 |
| `CheckSpec` | **规范验算契约** | 按指标 ID 声明验算需求，核心**不含**受版权保护的规范条文全文 |
| `.s2k` | **SAP2000 文本格式** | 结构模型往返导入/导出的文本交换文件 |
