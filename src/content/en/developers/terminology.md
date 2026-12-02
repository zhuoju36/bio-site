---
title: Authoritative Terminology (Platform & Official Suites)
description: Unified vocabulary across BiO's base platform and the four official suites (2D Drafting, 3D Modeling, Architectural Scheme, and Structural Design)
order: 3
updated: "2026-11-30"
---

# Authoritative Terminology

To keep platform contracts, plugin APIs, documentation, and UI copy unambiguous across disciplines, BiO maintains a unified glossary organized by the **Base Architecture** and the **Four Official Suites** (2D Drafting, 3D Modeling, Architectural Scheme, and Structural Design), aligned with `bio/docs/terminology.md`.

> [!WARNING]
> Contract identifiers are strictly English (`joint` vs `node`, `member` vs `element`). Chinese copy follows the exact mappings below and must never conflate **节点 (`joint`)** with **结点 (`node`)**.

---

## 1. Base Architecture Terms

### 1.1 Plugin Runtime, Contracts & Composition

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `discipline` | **专业** | Independent engineering domain (Architecture, Structural, MEP, etc.) |
| `base discipline` | **基础专业** | Domain-neutral geometry carrier that engineering disciplines may depend on (`bio-draft`, `bio-solid`) |
| `manifest` / `PluginManifest` | **插件清单** | Declarative metadata specifying plugin ID, entry, capabilities, slots, and dependencies |
| `profile` / `BioProfile` | **投影 / 工作台配方** | Either a lossy projection to IFC or an assembled runtime workbench (`struct`, `cad-only`, `arch-scheme`) |
| `bundle` / `BioBundleManifest` | **套件包（Bundle）** | Composable distribution unit (`base` + `addon`), resolved into `BioBundleLock` |
| `trustLevel` | **可信级别** | `official` \| `partner` \| `community` \| `experimental` — reflects verification rigor, not commercial tiers |
| `provides` / `capabilities` | **提供槽位 / 能力标签** | Machine-facing service slots vs human-readable capability tags |
| `requires` / `recommends` | **硬依赖 / 软依赖** | Hard dependencies fail loading when missing; soft dependencies degrade gracefully with diagnostics |

### 1.2 Coordination, UI Shell & AI Runtime

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `spatial index` | **空间索引** | Shared spatial lookup and bounding-box index (`L1s`) |
| `SpatialNode` | **空间节点** | Tree node inside the spatial index — unrelated to FEM solver `node` |
| `contributor` | **参与方** | A discipline model participating in cross-discipline coordination |
| `checker` | **规则** | A cross-discipline consistency or clash-detection rule |
| `issue` | **问题** | A conflict or validation diagnostic emitted by coordination or `validate*` functions |
| `Ribbon` / `Slot` / `Dock` | **功能区 / 槽位 / 停靠栏** | Structural UI primitives owned by `@building-in-one/bio-ui` |
| `CPlane` | **工作平面** | Active construction plane used for viewport sketching and snapping |
| `proposal` / `plan` | **计划 / 修改提案** | Read-only `/plan` approval draft (or legacy confirmation card) prior to execution into shared undo history |

---

## 2. Official 2D Drafting Suite

> Packages: `@building-in-one/bio-draft`, `@building-in-one/bio-plugin-cad`, `draft-rs` (`draft-io` / `draft-geom`), and the `cad-only` profile.

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `DraftEntity` | **图元** | Flat 2D/3D drafting primitive with **no engineering semantics** (lines, arcs, circles — not beams or walls) |
| `EntityKind` | **图元种类** | `line` \| `circle` \| `arc` \| `polyline` \| `point` \| `text` \| `polyline3d` \| `face3d` \| `hatch` \| `other` |
| `DraftLoop` | **边界环** | Closed `[x, y, z]` vertex boundary loop for `hatch` entities |
| `bulge` | **凸度** | Curvature parameter for arc segments in polylines |
| `layer` / `elevation` | **图层 / 标高** | Drafting organizational layer and Z-height |
| `snap` | **对象捕捉** | Precision geometric snapping (endpoints, midpoints, intersections, perpendiculars) |
| `intersect` | **交点打断** | Geometric intersection & splitting backed by `draft-geom` |
| `window / crossing selection` | **窗口选择 / 交叉选择** | Left-to-right marquee selects enclosed entities; right-to-left selects touching entities |
| `DXF` / `DWG` | **交换图纸格式** | 2D drawing exchange handled via `DRAFT_MODULE` (`draft-io`) or `ctx.sheet` |

---

## 3. Official 3D Modeling Suite

> Packages: `@building-in-one/bio-geo`, `bio-geo-model`, `bio-solid`, `bio-mesh`, `bio-mesh-manifold`, `bio-sdf`, `bio-3dm`, `bio-gltf`, `bio-occt-native`, and `bio-plugin-cad3d`.

### 3.1 Document, Kernels & Capability Gates

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `ArchDocument` | **三维几何文档** | Unified 3D geometry document model with reference graph and validation (`bio-geo`) |
| `SolidKernel` | **三维实体内核** | Abstract B-Rep kernel SPI (`bio-solid`): OCCT WASM by default, optional native OCCT sidecar |
| `KernelCapabilities` | **内核能力表** | Explicit runtime capability flags gating unimplemented native features |
| `sidecar` | **原生外挂进程** | Optional native OCCT 7.9.1 binary discovered via `BIO_OCCT_NATIVE_BIN` and protocol handshake |

### 3.2 Curves, NURBS Surfaces & Polysurfaces

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `NURBS` | **非均匀有理 B 样条** | Defined by `controlPoints`, `degree`, `knots`, and `multiplicities` |
| `spline` | **拟合样条曲线** | Interpolated smooth curve through ordered `fitPoints` |
| `Polysurface` | **多重曲面** | Persistent composite surface storing exact B-Rep, topology, and display mesh |
| `sub-object` | **子对象** | Pickable internal `face`, `edge`, or `vertex` of a polysurface or mesh |
| `Split` / `ExtractSrf` / `Explode` | **分割 / 提取面 / 炸开** | Face-level polysurface editing operations |
| `OffsetSrf` / `Shell` / `Rebuild` | **曲面偏移 / 抽壳 / 重建** | Thickening/offsetting and B-Rep recapture operations |
| `editHistory` | **面级编辑溯源** | Tracks `sourceId` and derived `faces` without triggering `sources` deletion protection |
| `Gumball` / `Osnap` | **操作轴 / 三维捕捉** | Interactive 3D transform manipulator and 3D object snapping |

### 3.3 Mesh, SDF & 3D Exchange

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `MeshData` / `MeshKernel` | **网格数据 / 网格内核** | Triangle mesh SPI with `manifold-3d` booleans, `meshoptimizer` decimation, welding, and manifold validation |
| `SDF` / `f-rep` | **带符号距离场 / 函数表示** | Implicit modeling via `libfive` WASM and Dual Contouring mesh extraction |
| `B-Rep` | **边界表示** | Exact topological boundary representation (vertices, edges, loops, faces, shells) |
| `STEP` / `IGES` / `BREP` / `.3dm` / `glTF` | **三维交换格式** | Neutral CAD exchange, Rhino OpenNURBS (`bio-3dm`), and lightweight 3D delivery (`bio-gltf`) |

---

## 4. Official Architectural Scheme Suite

> Package & Profile: `@building-in-one/bio-bundle-arch-scheme` (`arch-scheme`).

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `arch-scheme` | **建筑方案工作台** | Official base bundle assembling `bio-plugin-ai` + `bio-plugin-cad3d` (omits structural & 2D CAD) |
| `GeoLevelDef` (`level`) | **标高 / 楼层基准** | Vertical reference elevation inside an architectural scheme document |
| `GeoBlockDefinitionDef` | **块定义** | Reusable geometric component definition |
| `GeoBlockInstanceDef` | **块实例** | Transformed placement referencing a block definition |
| `GeoAnnotationDef` / `GeoLinearDimensionDef` / `GeoLeaderDef` | **注释 / 线性标注 / 引线** | Graphical dimensioning and callout annotations |
| `GeoStyle` | **对象样式** | Visual style, layer assignment, color, and visibility rules |
| `ai.chat` | **方案对话入口** | Natural-language assistant entry in `arch-scheme` (honestly reports chat/planning state until 3D tool bindings exist) |

---

## 5. Official Structural Design Suite

> Packages: `@building-in-one/bio-struct-model`, `@building-in-one/bio-struct-analysis`, `@building-in-one/bio-struct-from-draft`, `@building-in-one/bio-struct-orchestrator`, `@building-in-one/bio-struct-solver-femrs`, `@building-in-one/bio-plugin-struct*`, `@building-in-one/bio-plugin-library-cn`, `@building-in-one/bio-plugin-norm-cn`.

### 5.1 Engineering Model vs Analysis IR (Strict Separation)

| Domain Layer | Code Identifier | Chinese Standard | Meaning |
|---|---|---|---|
| **Engineering Model** (`ProjectDocument`) | `joint` | **节点** | Physical connection zone where members meet (model tree, snapping, support anchors) |
| **Engineering Model** (`ProjectDocument`) | `member` | **构件** | Structural entity (`frame` / `surface` / `solid`) |
| **Engineering Model** (Specializations) | `beam` / `column` / `brace` / `wall` / `slab` | **梁 / 柱 / 支撑 / 墙 / 板** | Discipline roles registered by specializations — **never** present in Analysis IR |
| **Analysis IR** (`AnalysisModel`) | `node` / `AnalysisNode` | **结点** | Finite element solver point (coordinates, DOFs, displacements, reactions) |
| **Analysis IR** (`AnalysisModel`) | `element` / `AnalysisElement` | **单元** | Discretized solver element (`frame` / `shell` / `solid` / `truss` / `cable`) |

> [!CAUTION]
> Never use `node` for a physical engineering `joint`, or `joint` for a solver `node`. In Chinese, **节点** (`joint`) = user-selectable engineering point; **结点** (`node`) = solver DOF point.

### 5.2 Engineering Modeling & Library Semantics

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `grid` / `grid axis` | **轴网 / 轴线** | Engineering positioning and organizational grid |
| `storey` | **层 / 楼层** | Building storey grouping in multistory specializations (used for inter-storey drift metrics) |
| `opening` | **洞口** | Cutout on slab/wall surface members |
| `section` / `taper` | **截面 / 变截面** | Cross-section assignment; tapered frames support `i/j` end sections (linear/stepped segments) |
| `support` / `footing` / `foundation` | **支座 / 基础 / 地基基础** | Boundary supports and substructure elements |
| `detailing` / `rebar` | **构造 / 配筋** | Detailing rules and reinforcement layout |
| `import snapshot` | **导入即快照** | Material/section library entries are copied as snapshots on import to insulate models from upstream edits |

### 5.3 Finite Element Analysis, Loading & Code Checks

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `DOF` | **自由度** | Nodal translational and rotational degrees of freedom |
| `constraint` / `restraint` | **约束 / 支座约束** | Boundary or internal DOF constraints (fixed, pinned, spring, rigid link) |
| `end release` / `local axis` / `β angle` | **端部释放 / 局部轴 / β 角** | Frame end moment/shear releases and local axis orientation |
| `stiffness matrix` | **刚度矩阵** | Element or global structural stiffness matrix |
| `tributary area` / `static condensation` | **从属面积 / 静力凝聚** | Load distribution area and internal DOF elimination |
| `load pattern` | **荷载样式** | Base load distribution definitions (Dead, Live, Wind, Temperature, Prestress, Settlement) |
| `load case` | **荷载工况** | Analysis configuration (linear static, gravity, modal, buckling, time-history, geometric nonlinear, arc-length, `P-Δ`, staged construction) |
| `load combination` | **荷载组合** | Factored linear combinations across solved cases |
| `staged construction` | **施工阶段** | Sequential activation/deactivation of members and loads (linear or geometric nonlinear) |
| `ElementTypeRegistry` / `StructSolverRegistry` | **单元注册表 / 求解器注册表** | Deterministic solver selection based on supported element capabilities (`femrs` WASM) |
| `CheckSpec` | **规范验算契约** | Metric-based code check contract — core **never** embeds copyrighted code text |
| `.s2k` | **SAP2000 文本格式** | Text interchange format for structural round-trip import/export |
