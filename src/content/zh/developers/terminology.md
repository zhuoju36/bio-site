---
title: 权威术语表（基础架构与四大官方套件）
description: 系统收录 BiO 基础架构及二维绘图、三维建模、建筑方案、结构设计四大官方套件中英文术语规范
order: 3
updated: "2026-11-30"
---

# 权威术语表

为保证平台契约、插件文档与界面文案的严格一致，BiO 按**基础架构**与**四大官方套件（二维绘图、三维建模、建筑方案、结构设计）**分类维护统一术语（与主仓库 `bio/docs/terminology.md` 及各包契约保持对齐）。

> [!WARNING]
> 在契约与代码标识符中一律使用英文；中文仅用于文档与 UI 文案。跨套件交互时，**「节点」(`joint`) 与「结点」(`node`)**、**「构件」(`member`) 与「单元」(`element`)** 属于不同模型层，严禁混用。

---

## 1. BiO 基础架构术语（Platform & Architecture）

### 1.1 插件运行、联邦契约与装配

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `discipline` | **专业** | 建筑 / 结构 / 给排水 / 暖通 / 电气等联邦自治专业 |
| `base discipline` | **基础专业** | 无工程领域语义、可被各专业依赖的底层载体（如二维图纸 `bio-draft`、三维实体 `bio-solid`） |
| `manifest` / `PluginManifest` | **插件清单** | 描述插件身份、能力、服务槽位与依赖关系的声明元数据 |
| `profile` / `BioProfile` | **投影 / 工作台配方** | 既指专业模型向 IFC 的有损投影，也指运行时装配出的一套完整工作台（如 `struct` / `cad-only` / `arch-scheme`） |
| `bundle` / `BioBundleManifest` | **套件包（Bundle）** | 可组合的插件发行包：分为基础套件（`base`）与扩展套件（`addon`），解析后生成 `BioBundleLock`（锁定清单） |
| `trustLevel` | **可信级别** | `official` / `partner` / `community` / `experimental`，反映代码与契约可验证程度，不代表商业分成 |
| `provides` / `capabilities` | **提供槽位 / 能力标签** | `provides` 供其他插件 `inject` 依赖；`capabilities` 用于能力表判定与人机检索 |
| `requires` / `recommends` | **硬依赖 / 软依赖** | 缺 `requires` 导致装载失败；缺 `recommends` 降级运行并给出诊断提示 |

### 1.2 协调层、界面外壳与 AI 机制

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `spatial index` | **空间索引** | L1s 共享空间定位与包围盒检索机制 |
| `SpatialNode` | **空间节点** | 空间索引树中的节点，与有限元求解结点无关 |
| `contributor` | **参与方** | 参与跨专业协调的某一个专业模型 |
| `checker` | **规则** | 一条跨专业一致性或冲突核对规则 |
| `issue` | **问题** | 协调层或校验器（`validate*`）产出的矛盾/校验条目（畸形输入报问题而不抛异常） |
| `Ribbon` / `Slot` / `Dock` | **功能区 / 槽位 / 停靠栏** | `bio-ui` 外壳提供的界面骨架与插件注入位 |
| `CPlane` | **工作平面** | 视口绘图与捕捉所依赖的当前基准平面 |
| `proposal` | **修改提案** | AI 工具在 `reversible` / `irreversible` 级别下生成的待人工确认修改计划（确认后进共享命令撤销栈） |

---

## 2. 官方二维绘图套件（2D Drafting Suite）

> 对应包：`@building-in-one/bio-draft`、`@building-in-one/bio-plugin-cad`、`draft-rs`（`draft-io` / `draft-geom`）与 `cad-only` 工作台。

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `DraftEntity` | **图元** | 二维图纸中的扁平几何载体，**不含工程语义**（只有线/圆/弧，没有梁/墙） |
| `EntityKind` | **图元种类** | `line` / `circle` / `arc` / `polyline` / `point` / `text` / `polyline3d` / `face3d` / `hatch` / `other` |
| `DraftLoop` | **边界环** | `hatch`（填充）的一条封闭顶点环 `[x, y, z]` |
| `bulge` | **凸度** | 多段线相邻顶点之间圆弧段的弯曲参数 |
| `layer` / `elevation` | **图层 / 标高** | 图元的组织分层与所在 Z 向高度 |
| `snap` | **对象捕捉** | 端点、中点、交点、垂足等绘图精确定位捕捉 |
| `intersect` | **交点打断** | 由 `draft-geom` 内核提供的线/弧相交计算与打断操作 |
| `window / crossing selection` | **窗口选择 / 交叉选择** | 左→右拖拽仅选中完全包含图元；右→左拖拽触碰即选中 |
| `DXF` / `DWG` | **交换图纸格式** | 经由 `DRAFT_MODULE`（`draft-io`）或 `ctx.sheet` 完成读写转换 |

---

## 3. 官方三维建模套件（3D Modeling Suite）

> 对应包：`@building-in-one/bio-geo`、`bio-geo-model`、`bio-solid`、`bio-mesh`、`bio-mesh-manifold`、`bio-sdf`、`bio-3dm`、`bio-gltf`、`bio-occt-native`、`bio-plugin-cad3d`。

### 3.1 文档、内核与边界

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `ArchDocument` | **三维几何文档** | `bio-geo` 定义的三维几何对象存储与引用图文档 |
| `SolidKernel` | **三维实体内核** | `bio-solid` 抽象的 B-Rep 内核 SPI（默认 OCCT WASM，可选原生 Sidecar） |
| `KernelCapabilities` | **内核能力表** | 运行时能力闸门（明确标识支持或禁用能力，如 `stepImport`、`brepFillet`） |
| `sidecar` | **原生外挂进程** | 可选本地原生 OCCT 7.9.1 进程（通过 `BIO_OCCT_NATIVE_BIN` 与协议握手接入） |

### 3.2 曲线、NURBS 曲面与多重曲面

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `NURBS` | **非均匀有理 B 样条** | 由控制极点（`controlPoints`）、次数（`degree`）、节点矢量（`knots`）与重数（`multiplicities`）定义 |
| `spline` | **拟合样条曲线** | 通过有序拟合点（`fitPoints`）插值生成的连续曲线 |
| `Polysurface` | **多重曲面** | 持久化存储的「精确 B-Rep + 拓扑 + 显示网格」复合曲面对象 |
| `sub-object` | **子对象** | 多重曲面或网格内部可独立拾取编辑的面（`face`）、边（`edge`）、顶点（`vertex`） |
| `Split` / `ExtractSrf` / `Explode` | **分割 / 提取面 / 炸开** | 多重曲面面级编辑命令 |
| `OffsetSrf` / `Shell` / `Rebuild` | **曲面偏移 / 抽壳 / 重建** | 多面几何厚度生成与重建恢复路径 |
| `editHistory` | **面级编辑溯源** | 记录派生面来自哪个 `sourceId` 的哪几张面；**不触发**删除引用保护（区别于 `sources`） |
| `Gumball` / `Osnap` | **操作轴 / 三维捕捉** | 视口内交互式平移/旋转/缩放手柄与三维几何捕捉 |

### 3.3 网格、SDF 与三维交换格式

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `MeshData` / `MeshKernel` | **网格数据 / 网格内核** | 通用三角网格契约与 `manifold-3d` WASM 布尔、减面（`decimation`）、焊接（`weld`）与流形校验 |
| `SDF` / `f-rep` | **带符号距离场 / 函数表示** | 基于 `libfive` WASM 的隐式实体建树与 Dual Contouring 提网格 |
| `B-Rep` | **边界表示** | 精确拓扑实体几何（包含点、边、环、面、壳） |
| `STEP` / `IGES` / `BREP` / `.3dm` / `glTF` | **三维交换格式** | 分别用于工业 CAD 交换、Rhino OpenNURBS 读写（`bio-3dm`）与轻量可视化输出（`bio-gltf`） |

---

## 4. 官方建筑方案套件（Architectural Scheme Suite）

> 对应包与配方：`@building-in-one/bio-bundle-arch-scheme`（`arch-scheme` Profile）。

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `arch-scheme` | **建筑方案工作台** | 官方基础套件，固定组合 `bio-plugin-ai` + `bio-plugin-cad3d`（刻意不加载结构与二维 CAD） |
| `GeoLevelDef` (`level`) | **标高 / 楼层基准** | 建筑方案文档中的竖向参考高程层 |
| `GeoBlockDefinitionDef` | **块定义** | 可复用的方案构件/单元几何原型定义 |
| `GeoBlockInstanceDef` | **块实例** | 块定义在三维场景中的变换实例化引用 |
| `GeoAnnotationDef` / `GeoLinearDimensionDef` / `GeoLeaderDef` | **注释 / 线性标注 / 引线** | 方案表达与尺寸读取的几何注释对象 |
| `GeoStyle` | **对象样式** | 控制图层、线型、颜色与显隐属性 |
| `ai.chat` | **方案对话入口** | 建筑方案工作台中的自然语言辅助入口（在对应工具未绑定前诚实提示仅支持对话与计划） |

---

## 5. 官方结构设计套件（Structural Design Suite）

> 对应包：`@building-in-one/bio-struct-model`、`@building-in-one/bio-struct-analysis`、`@building-in-one/bio-struct-from-draft`、`@building-in-one/bio-struct-orchestrator`、`@building-in-one/bio-struct-solver-femrs`、`@building-in-one/bio-plugin-struct*`、`@building-in-one/bio-plugin-library-cn`、`@building-in-one/bio-plugin-norm-cn`。

### 5.1 工程模型 vs 分析模型 IR（硬规则区分）

| 所属模型 | 英文标识符 | 中文规范用词 | 说明 |
|---|---|---|---|
| **工程模型** (`ProjectDocument`) | `joint` | **节点** | 构件交汇的物理区域（模型树、点画、支座锚点、孤立点） |
| **工程模型** (`ProjectDocument`) | `member` | **构件** | 工程实体统称；通用几何维度为 `frame`（框架）/ `surface`（面）/ `solid`（体块） |
| **工程模型**（特化角色） | `beam` / `column` / `brace` / `wall` / `slab` | **梁 / 柱 / 支撑 / 墙 / 板** | 多高层等特化插件赋予构件的工程角色，**不进入**分析模型 IR |
| **分析模型 IR** (`AnalysisModel`) | `node` / `AnalysisNode` | **结点** | 有限元求解点：坐标 + 自由度 + 位移/内力/反力结果 |
| **分析模型 IR** (`AnalysisModel`) | `element` / `AnalysisElement` | **单元** | 离散化计算单元：杆系单元（`frame`）/ 壳单元（`shell`）/ 实体单元（`solid`）/ 桁架（`truss`）/ 索（`cable`） |

> [!CAUTION]
> **简记口诀**：用户在界面中能选中、能点画的工程交汇点写「**节点**」（代码用 `joint`）；求解器结果里的自由度位置写「**结点**」（代码用 `node`）。

### 5.2 工程建模、构造与图纸提取

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `grid` / `grid axis` | **轴网 / 轴线** | 结构定位与组织的纯工程参照体系 |
| `storey` | **层 / 楼层** | 多高层特化中的竖向楼层分组（用于层间位移角等指标统计） |
| `opening` | **洞口** | 板或墙等面构件上的开洞 |
| `section` / `taper` | **截面 / 变截面** | 构件断面定义；变截面支持 `i/j` 两端截面与线性/阶梯分段 |
| `support` / `footing` / `foundation` | **支座 / 基础 / 地基基础** | 边界支撑构件与下部结构 |
| `detailing` / `rebar` | **构造 / 配筋** | 混凝土或钢结构的构造与钢筋配置 |
| `import snapshot` | **导入即快照** | 材料/截面库导入文档时复制快照，避免外部库升级污染已算工程 |

### 5.3 有限元分析、荷载与校验机制

| 英文标识符 / 术语 | 中文规范用词 | 说明 |
|---|---|---|
| `DOF` | **自由度** | 结点在空间中的平动与转动未知量分量 |
| `constraint` / `restraint` | **约束 / 支座约束** | 固定、铰接、弹簧或刚性链自由度约束 |
| `end release` / `local axis` / `β angle` | **端部释放 / 局部轴 / β 角** | 杆系构件端部的弯矩/剪力释放及局部坐标系旋转角 |
| `stiffness matrix` | **刚度矩阵** | 单元或整体结构刚度方程矩阵 |
| `tributary area` / `static condensation` | **从属面积 / 静力凝聚** | 面荷载导算区域与内部自由度消去技术 |
| `load pattern` | **荷载样式** | 恒载、活载、风荷载、温度、预应力、支座沉降等荷载原型 |
| `load case` | **荷载工况** | 定义求解方式（线性静力、重力、模态、屈曲、时程、几何非线性、弧长法、`P-Δ`、施工阶段） |
| `load combination` | **荷载组合** | 按分项系数叠加的线性组合 |
| `staged construction` | **施工阶段** | 随施工步激活/钝化构件与荷载的线性或几何非线性分析 |
| `ElementTypeRegistry` / `StructSolverRegistry` | **单元注册表 / 求解器注册表** | 求解器声明支持单元并通过可判定筛选器选择求解后端（`femrs` WASM） |
| `CheckSpec` | **规范验算契约** | 按指标 ID 声明验算需求，核心**不含**受版权保护的规范条文全文 |
| `.s2k` | **SAP2000 文本格式** | 结构模型往返导入/导出的文本交换文件 |
