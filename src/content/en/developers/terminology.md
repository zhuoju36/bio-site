---
title: Authoritative Terminology (Platform & Built-in Profiles)
description: Unified vocabulary across BiO's base platform and all five built-in profiles (cad-only, modeling, arch-scheme, struct, bim)
order: 3
updated: "2026-12-08"
---

# Authoritative Terminology

To keep platform contracts, plugin APIs, documentation, and UI copy unambiguous across disciplines, BiO maintains a unified glossary organized by the **Base Architecture** and the **Five Built-in Profiles / Official Suites** (`cad-only`, `modeling`, `arch-scheme`, `struct`, `bim`), aligned with `bio/docs/terminology.md`.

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
| `profile` / `BioProfile` | **投影 / 工作台配方** | Either a lossy projection to IFC or an assembled runtime workbench (`cad-only`, `modeling`, `arch-scheme`, `struct`, `bim`) |
| `bundle` / `BioBundleManifest` | **套件包（Bundle）** | Composable distribution unit (`base` + `addon`), resolved into `BioBundleLock` |
| `trustLevel` | **可信级别** | `official` \| `partner` \| `community` \| `experimental` — reflects verification rigor, not commercial tiers |
| `provides` / `capabilities` | **提供槽位 / 能力标签** | Machine-facing service slots vs human-readable capability tags |
| `requires` / `recommends` | **硬依赖 / 软依赖** | Hard dependencies fail loading when missing; soft dependencies degrade gracefully with diagnostics |

### 1.2 Coordination, UI Shell & AI / Sandbox Runtime

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `spatial index` | **空间索引** | Shared spatial lookup and bounding-box index (`L1s`) |
| `SpatialNode` | **空间节点** | Tree node inside the spatial index — unrelated to FEM solver `node` |
| `contributor` | **参与方** | A discipline model participating in cross-discipline coordination |
| `checker` | **规则** | A cross-discipline consistency or clash-detection rule |
| `issue` | **问题** | A conflict or validation diagnostic emitted by coordination or `validate*` functions |
| `Ribbon` / `Slot` / `Dock` | **功能区 / 槽位 / 停靠栏** | Structural UI primitives owned by `@building-in-one/bio-ui` |
| `CommandDock` | **统一命令坞** | Pure-TS command registry, parser, autocomplete, and history state machine (`@building-in-one/bio-command`, workspace package on `main`, not yet published to npm) |
| `ViewportHost` / `SceneProvider` | **统一三维视口宿主 / 场景提供者** | Shared `three.js` viewport contract (`@building-in-one/bio-viewport`, workspace package on `main`, not yet published to npm) consumed by 3D profiles |
| `CPlane` | **工作平面** | Active construction plane used for viewport sketching and snapping |
| `proposal` / `plan` | **计划 / 修改提案** | Read-only `/plan` approval draft prior to execution into shared undo history |
| `PythonSandbox` (`bio.emit()`) | **Python 沙箱** | Isolated Pyodide `0.27.5` Worker (`@building-in-one/bio-plugin-python-sandbox`) providing `python.run_analysis` and `python.run_batch_ops` |

---

## 2. 2D Drafting Suite (`cad-only`)

> Packages: `@building-in-one/bio-draft`, `@building-in-one/bio-plugin-cad`, `@building-in-one/draft-wasm` (`0.1.0` on npm; `0.1.1` changes on upstream `draft-rs` `main`: `draft-io` / `draft-geom`), and optional `draft-sidecar`.

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `DraftEntity` | **图元** | Flat 2D/3D drafting primitive with **no engineering semantics** (lines, arcs, circles — not beams or walls) |
| `EntityKind` | **图元种类** | `line` \| `circle` \| `arc` \| `polyline` \| `point` \| `text` \| `polyline3d` \| `face3d` \| `hatch` \| `insert` \| `viewport` \| `dimension` \| `other` |
| `MTEXT` | **多行文字** | Multi-line formatted CAD text with true alignment rendering |
| `DraftLoop` | **边界环** | Closed `[x, y, z]` vertex boundary loop for `hatch` entities |
| `bulge` | **凸度** | Curvature parameter for arc segments in polylines |
| `layer` / `elevation` | **图层 / 标高** | Drafting organizational layer and Z-height |
| `snap` | **对象捕捉** | Precision geometric snapping (endpoints, midpoints, intersections, perpendiculars) |
| `intersect` | **交点打断** | Geometric intersection & splitting backed by `draft-geom` |
| `window / crossing selection` | **窗口选择 / 交叉选择** | Left-to-right marquee selects enclosed entities; right-to-left selects touching entities |
| `DXF` / `DWG` (`draft-sidecar`) | **交换图纸格式 / DWG 原生外挂** | 2D drawing exchange via `@building-in-one/draft-wasm` (`0.1.0` on npm; `0.1.1` on `draft-rs` `main`) and optional native `draft-sidecar` streaming for large DWG files |

---

## 3. 3D Modeling & Architectural Scheme Suites (`modeling`, `arch-scheme`)

> Packages: `@building-in-one/bio-geo`, `bio-geo-model`, `bio-solid`, `bio-mesh`, `bio-mesh-manifold`, `bio-sdf`, `bio-3dm`, `bio-3dm-native`, `bio-gltf`, `bio-occt-native`, `bio-plugin-cad3d`, `bio-bundle-arch-scheme`, plus `geom-rs` (`0.1.0`) and `tools/3dm-sidecar`.

### 3.1 Document, Kernels & Capability Gates

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `ArchDocument` | **三维几何文档** | Unified 3D geometry document model (v6 typed curves & parameterization) with reference graph and validation (`bio-geo`) |
| `SolidKernel` | **三维实体内核** | Abstract B-Rep kernel SPI (`bio-solid`): OCCT WASM by default, optional native OCCT sidecar |
| `geom-rs` | **净室 Rust 几何内核** | Clean-room Rust NURBS/B-Rep/Mesh kernel (`0.1.0`, `MIT OR Apache-2.0`; 6 implemented crates, consumes `3dm-sidecar` NDJSON) |
| `KernelCapabilities` | **内核能力表** | Explicit runtime capability flags gating unimplemented native features |
| `sidecar` (`bio-occt-sidecar` / `3dm-sidecar`) | **原生外挂进程** | Optional native OCCT or OpenNURBS `.3dm` NDJSON sidecar binaries |

### 3.2 Typed Curves, Parameterization, NURBS Surfaces & Blocks

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `typed curves` (R2–R7) | **类型化曲线** | Distinct `line`, `arc`, `ellipse`, `polyline`, `polycurve`, and `nurbs-curve` storage without lossy flattening |
| `GeoParameterization` | **参数化域字段** | Curve/surface `domain`, `domainV`, `periodic`, `periodicV`, `seam`, and `seamV` metadata |
| `NURBS` | **非均匀有理 B 样条** | Defined by `controlPoints`, `degree`, `knots`, and `multiplicities` |
| `Polysurface` | **多重曲面** | Persistent composite surface storing exact B-Rep, topology, and display mesh |
| `sub-object` | **子对象** | Pickable internal `face`, `edge`, or `vertex` of a polysurface or mesh |
| `Split` / `ExtractSrf` / `Explode` | **分割 / 提取面 / 炸开** | Face-level polysurface editing operations |
| `OffsetSrf` / `Shell` / `Rebuild` | **曲面偏移 / 抽壳 / 重建** | Thickening/offsetting and B-Rep recapture operations |
| `block-definition` / `block-instance` | **块定义 / 块实例** | Reusable geometry definitions and transformed (including nested) instances |
| `selection set` / `userStrings` / `userData` | **选择集 / 用户字符串 / 用户数据** | Named selection groups and Rhino-compatible custom metadata preserved across `.3dm` I/O |
| `Gumball` / `Osnap` | **操作轴 / 三维捕捉** | Interactive 3D transform manipulator and 3D object snapping |

### 3.3 Mesh, SDF & 3D Exchange

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `MeshData` / `MeshKernel` | **网格数据 / 网格内核** | Triangle mesh SPI with `manifold-3d` booleans, `meshoptimizer` decimation, welding, and manifold validation |
| `SDF` / `f-rep` | **带符号距离场 / 函数表示** | Implicit modeling via `libfive` WASM and Dual Contouring mesh extraction |
| `B-Rep` | **边界表示** | Exact topological boundary representation (vertices, edges, loops, faces, shells) |
| `STEP` / `IGES` / `BREP` / `.3dm` / `glTF` | **三维交换格式** | Neutral CAD exchange, Rhino OpenNURBS (`bio-3dm` / `3dm-sidecar`), and lightweight 3D delivery (`bio-gltf`) |

---

## 4. BIM / IFC Viewing Suite (`bim`)

> Packages: `@building-in-one/bio-ifc`, `@building-in-one/bio-ifc-webifc`, `@building-in-one/bio-plugin-ifc`, `@building-in-one/bio-plugin-bim`.

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `IFC Link` | **IFC 链接文件** | Multi-file read-only IFC reference assembled into a BIM viewer project (`bim-project`) |
| `Clash / Collision Check` | **碰撞检查** | MVP geometric clash detection across linked IFC elements |
| `exchange view` | **只读交换视图** | Strictly read-only projection from IFC (`web-ifc`) — never treated as an editable master model |

---

## 5. Structural Design Suite (`struct`)

> Packages: `@building-in-one/bio-struct-model`, `@building-in-one/bio-struct-analysis`, `@building-in-one/bio-struct-from-draft`, `@building-in-one/bio-struct-orchestrator`, `@building-in-one/bio-struct-solver-femrs`, `@building-in-one/bio-plugin-struct*`, `@building-in-one/bio-plugin-library-cn`, `@building-in-one/bio-plugin-norm-cn`, `@building-in-one/bio-plugin-steel-design`, `@building-in-one/bio-plugin-concrete-design`.

### 5.1 Engineering Model vs Analysis IR (Strict Separation)

| Domain Layer | Code Identifier | Chinese Standard | Meaning |
|---|---|---|---|
| **Engineering Model** (`ProjectDocument` v7/v8) | `joint` | **节点** | Persistent physical connection entity where members meet (`join_joints` / `split_joint`, snapping, support anchors) |
| **Engineering Model** (`ProjectDocument` v7/v8) | `member` | **构件** | Structural entity (`frame` / `surface` / `solid` / `cable`) |
| **Engineering Model** (Specializations) | `beam` / `column` / `brace` / `wall` / `slab` | **梁 / 柱 / 支撑 / 墙 / 板** | Discipline roles registered by specializations — **never** present in Analysis IR |
| **Analysis IR** (`AnalysisModel`) | `node` / `AnalysisNode` | **结点** | Finite element solver point (coordinates, DOFs, displacements, reactions) |
| **Analysis IR** (`AnalysisModel`) | `element` / `AnalysisElement` | **单元** | Discretized solver element (`frame` / `shell` / `solid` / `truss` / `cable` / `tension-membrane`) |

> [!CAUTION]
> Never use `node` for a physical engineering `joint`, or `joint` for a solver `node`. In Chinese, **节点** (`joint`) = user-selectable engineering point; **结点** (`node`) = solver DOF point.

### 5.2 Engineering Modeling, Composites & Materials

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `grid` / `grid axis` | **轴网 / 轴线** | Engineering positioning and organizational grid |
| `storey` | **层 / 楼层** | Building storey grouping in multistory specializations (used for inter-storey drift metrics) |
| `opening` | **洞口** | Cutout on slab/wall surface members |
| `section` / `taper` | **截面 / 变截面** | Cross-section assignment; tapered frames support `i/j` end sections (linear/stepped segments) |
| `composite` (`SRC` / `CFST`) | **组合截面（型钢混凝土 / 钢管混凝土）** | Document v8 multi-material composite sections (`parts` + `referenceMaterialId`) |
| `dual-α` | **双热膨胀系数** | Dual thermal expansion coefficient support for composite thermal loading |
| `cable` / `tension-membrane` | **索 / 张拉膜** | Tension-only cable and tension membrane structural modeling |
| `support` / `footing` / `foundation` | **支座 / 基础 / 地基基础** | Boundary supports anchored on `joint` IDs and substructure elements |
| `import snapshot` | **导入即快照** | Material/section library entries are copied as snapshots on import to insulate models from upstream edits |

### 5.3 Finite Element Analysis, Sidecar & Design Checks

| English Term / Identifier | Chinese Standard | Meaning |
|---|---|---|
| `DOF` | **自由度** | Nodal translational and rotational degrees of freedom |
| `constraint` / `restraint` | **约束 / 支座约束** | Boundary or internal DOF constraints (fixed, pinned, spring, rigid link / MPC) |
| `end release` / `local axis` / `β angle` | **端部释放 / 局部轴 / β 角** | Frame end moment/shear releases and local axis orientation |
| `initial strain` (`setElementInitialStrain2D`) | **面内初始应变** | Shell/membrane in-plane initial strain loading in `fem-rs` |
| `load pattern` / `load case` / `load combination` | **荷载样式 / 荷载工况 / 荷载组合** | Three-layer loading system (static, gravity, modal, buckling, time-history, nonlinear, arc-length, `P-Δ`, staged construction) |
| `staged construction` | **施工阶段** | Sequential activation/deactivation of members (including `Shell4`, `Link`, nodal springs, and MPC) |
| `femrs --sidecar` | **原生求解外挂进程** | Multi-threaded native NDJSON `fem-rs` solver (`0.1.1` on `main`) with transparent fallback to `@building-in-one/fem-wasm` (`0.1.0` on npm) |
| `D/C` (`0–1` design cloud) | **需求能力比（D/C 比值云图）** | Unified `0–1` utilization ratio visualization across steel (`bio-plugin-steel-design`) and concrete (`bio-plugin-concrete-design`) checks |
| `CheckSpec` | **规范验算契约** | Metric-based code check contract — core **never** embeds copyrighted code text |
| `.s2k` | **SAP2000 文本格式** | Text interchange format for structural round-trip import/export |
