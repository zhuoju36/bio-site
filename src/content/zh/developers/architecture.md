---
title: 平台架构总览（L0–L5）
description: 理解 BiO 组合式插件架构、48 个工作区包、单向依赖边界与配套 Rust 内核生态
order: 1
updated: "2026-12-08"
---

# 平台架构总览（L0–L5）

BiO 的架构核心是**契约，而不是某个大而全的万能实现**。当前 `main` 分支（`package.json` 版本 `0.1.1`）包含 `packages/` 下 **48 个**工作区包及 `@building-in-one/bio-server`（`examples/bio-demo-web`），而当前 npm 已发布的版本为 `0.1.0`（`@building-in-one/bio`、`@building-in-one/bio-sdk`、`@building-in-one/fem-wasm`、`@building-in-one/draft-wasm`）。不同工程专业通过插件组合式协作，共享平台基础服务而不互相侵入内部领域模型。

## 分层与单向依赖

```text
L5 表现层（UI Shell）    → @building-in-one/bio-ui + bio-viewport + bio-command + 各插件 client/ 模块
L4 智能体与脚本运行时     → @building-in-one/bio-plugin-ai（16 主题 270 工具）+ bio-plugin-python-sandbox（Pyodide 0.27.5）
L3 能力服务 SPI           → ctx.solver / ctx.structAnalysis / fem-wasm（+ femrs --sidecar）/ OCCT（+ 原生）/ geom-rs / draft-wasm（+ draft-sidecar）/ web-ifc
L2 专业领域模型（独立自治）→ bio-struct-model / bio-draft / bio-geo + bio-geo-model / bio-solid / bio-mesh / bio-sdf / bio-ifc
L1 平台契约与交换（零依赖）→ @building-in-one/bio-core + bio-3dm（+ 3dm-native）/ bio-gltf / bio-bundle / bio-settings / bio-updater
L0 插件运行时             → @building-in-one/bio-sdk → @building-in-one/bio-host（Cordis 宿主适配）
```

依赖方向严格单向：

```text
@building-in-one/bio-sdk ──▶ @building-in-one/bio-host ──▶ @building-in-one/bio-core
```

> [!CAUTION]
> **插件作者黄金铁律（ADR-0002）**：业务插件的 `dependencies` 中**只允许依赖 `@building-in-one/bio-sdk`**，严禁直接 `import` 底层的 `cordis` 或 `@building-in-one/bio-host`。所有 `Service`、`Context`、`PluginContext` 与契约类型均由 `@building-in-one/bio-sdk` 统一导出。

## 六条不可违背的设计原则

1. **组合优先于统一**：拒绝试图用一套通用模型塞下所有工程专业。
2. **共享服务，不共享模型**：统一标识（GUID）、空间坐标、单位制与撤销历史；领域语义各自独立。
3. **交换视图，不做真相**：IFC（`bio-plugin-ifc` / `bio-plugin-bim`）随时从专业模型投影或只读查看，绝不把 IFC 当作主编辑源。
4. **契约优先于实现**：对外承诺接口语义与校验契约，底层求解器或几何内核（`fem-wasm`、`femrs --sidecar`、`draft-wasm`、OCCT、`geom-rs`）可按契约替换。
5. **确定性优先于智能**：数值计算必须由确定性引擎产出并附带 `inputHash` 溯源，AI 只负责调度工具与辅助分析。
6. **显式失败优先于静默降级**：缺字段、版本不兼容或未握手的原生能力直接报错拒绝，绝不静默补零或假装近似成功。

## 生态核心仓库

| 仓库 | 版本与许可 | 定位与已验证范围 |
|---|---|---|
| `bio` | `0.1.1`（`main`；npm `0.1.0`）· `MIT OR Apache-2.0` | `main` 分支包含 **48 个**工作区包 + `@building-in-one/bio-server`；5 种工作台 Profile（`cad-only`、`modeling`、`arch-scheme`、`struct`、`bim`；npm `0.1.0` 包含前 4 种），**270 项** AI 工具（**16 个**主题）+ **2 项** Python 沙箱工具，`tools/3dm-sidecar`（**440 个** `tools/geom-fuzz` 用例） |
| `fem-rs` | `0.1.1`（`main`；npm `0.1.0`）· `MIT` | Rust 结构有限元内核（`@building-in-one/fem-wasm` npm 已发布 `0.1.0` + `main` 分支提供原生多线程 `femrs --sidecar` NDJSON 服务）；支持施工阶段（`Shell4`/`Link`/弹簧/MPC）与壳/膜面内初始应变（`setElementInitialStrain2D`）；**674 项**测试通过 |
| `draft-rs` | `0.1.1`（`main`；npm `0.1.0`）· `MIT` | Rust 二维 CAD I/O 与几何内核（`@building-in-one/draft-wasm` npm 已发布 `0.1.0`，含 `draft-io` DXF/DWG 与 `draft-geom`）；**66 项**测试通过，覆盖率 **89.5%** |
| `geom-rs` | `0.1.0` · `MIT OR Apache-2.0` | 净室 Rust NURBS/B-Rep/网格几何内核（**6 个**已实现 crate：`geom-core`、`geom-nurbs`、`geom-mesh`、`geom-sidecar`、`geom-ops`、`geom-adv`；3 个空壳 crate：`geom-brep`、`geom-kernel`、`geom-wasm`）；消费 `3dm-sidecar` NDJSON（不含 OCCT 源码，不直接解析 `.3dm` 或 STEP/IGES）；**1,097 项**测试与 **200 例**算例库（**198 pass / 2 na / 0 fail**） |
