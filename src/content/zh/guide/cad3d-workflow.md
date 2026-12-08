---
title: 三维 CAD、曲面与网格工作流
description: 在 modeling 或 arch-scheme 工作台中使用 R2–R7 类型化曲线、NURBS/B-Rep、块与选择集、Manifold 网格、libfive SDF 与 geom-rs/3dm-sidecar
order: 4
updated: "2026-12-08"
---

# 三维 CAD、曲面与网格工作流

在默认的 **`modeling`** Profile 或 **`arch-scheme`**（对应官方装配包 `@building-in-one/bio-bundle-arch-scheme`）下，BiO 提供基于 **OCCT WASM + Manifold + libfive SDF + three.js** 的三维 CAD 工作台，接入统一视口 `@building-in-one/bio-viewport` 与可选原生几何 Sidecar，无需外部桌面 CAD 软件即可完成参数与自由曲面造型。

## 1. 类型化曲线（R2–R7）与交互式绘制

在三维视口中可直接通过连续取点或命令行停靠栏创建曲线，所有操作支持实时预览、`Backspace` 退回上一点、`Esc` 零写入取消以及 `Ctrl+Z` 一步撤销：

- **R2–R7 类型化曲线（`ArchDocument` v6）**：完整区分 **直线（Line）**、**圆（Circle）**、**圆弧（Arc）**、**多段线（Polyline）**、**复合曲线（PolyCurve）** 与 **NURBS 曲线**，并支持 R7 参数化字段 `GeoParameterization`（`domain`、`domainV`、`periodic`、`seam`），在 `.3dm` 往返中保持精确几何语义。
- **曲线求值与编辑**：直接支持解析长度计算、采样指纹、打断/修剪/连接/偏移及 NURBS 控制点可视化，不把解析曲线过早降级为折线。

## 2. NURBS 曲面与多重曲面（Polysurface）

- **曲面构造**：支持拉伸（Extrude）、旋转（Revolve）、放样（Loft）、扫掠（Sweep）、网面（Network）与嵌面（Patch），以及修剪（Trim）、文档级恢复修剪与缝合（Sew）。
- **多重曲面（Polysurface）面级编辑**：支持面/边子对象拾取，提供 **Split（按面/按边分割）**、**ExtractSrf（提取面）**、**Explode（炸开）**、**OffsetSrf / Shell（多面偏移与抽壳）** 以及 **Rebuild（重建）**，并通过 `editHistory` 记录每张面的派生溯源。
- **原生 B-rep 高级曲面编辑（需原生 OCCT Sidecar）**：连接 `bio-occt-sidecar` 后可启用真实 **FilletEdge（边倒角）**、**BlendEdge（变半径/G1·G2 边混接）**、**BlendSrf（G0/G1/G2 过渡曲面）**、**MatchSrf（NURBS 控制网精确边界匹配）** 与 **面级 Untrim（B-Rep 单张面自然域反修剪）**；纯浏览器 WASM 模式下未握手这些原生能力时，UI 与能力闸门会明确禁用并给出原因，不用网格近似假装成功。

## 3. 块、编组、选择集与用户数据（R5/R6）

- **块定义与块实例**：支持嵌套 `block-instance` 展开与非等比缩放保真、块浏览器双击聚焦/编辑，以及单步撤销炸开（`explode`）。
- **编组、选择集与元数据**：支持显式编组、命名选择集，以及与 Rhino 兼容的 `userStrings` / `userData` 往返保留。

## 4. 网格（Mesh）与隐式曲面（SDF）

- **网格子系统（`bio-mesh` + `bio-mesh-manifold`）**：基于 `manifold-3d` WASM 提供网格布尔（并/差/交）、体素/法线平滑、流形与焊接修复、`meshoptimizer` 减面、网格顶点/边/面子对象编辑，以及基于 `targetEdgeLength` 契约的四边重划分（**QuadRemesh**，带质量报告与可选四边拓扑元保留）。
- **SDF 隐式造型（`bio-sdf`）**：集成 `libfive` WASM 内核，支持 f-rep 树构造、校验与 Dual Contouring 网格提取。

## 5. 视口交互与快捷键

- **窗口选择 vs 交叉选择**：在空白处左→右拖拽为窗口选择（完全包含选中）；右→左拖拽为交叉选择（触碰即选中）；空白单击取消当前选中。
- **辅助工具**：支持可停靠命令行、Gumball 操作轴、Osnap 对象捕捉与 CPlane 工作平面。
- **快捷删除**：聚焦视口时按 `Delete` 或 `Backspace` 可直接删除当前选中对象（含块实例、编组与网格子对象）。

## 6. 三维格式交换与净室几何内核（`geom-rs`）

| 格式 / 组件 | 支持包 / 工具 | 说明 |
|---|---|---|
| **STEP / IGES / BREP / STL** | `bio-solid` (`opencascade.js`) | 精确 B-rep 实体与网格导入导出 |
| **Rhino `.3dm`（WASM + 原生）** | `bio-3dm` (`rhino3dm` WASM) 与 `tools/3dm-sidecar` | 往返读写类型化曲线、参数化域、块/编组与 `userStrings`；经 **440 个** `tools/geom-fuzz` 用例对拍验证 |
| **glTF 2.0 / GLB** | `bio-gltf` | 轻量可视化与下游展示导出 |
| **OBJ / STL / PLY** | `bio-mesh` | 通用三角网格读写 |

除开箱即用的 OCCT WASM（与可选 `BIO_OCCT_NATIVE_BIN`）外，独立净室 Rust 几何内核 **`geom-rs`**（`0.1.0`，`MIT OR Apache-2.0`）已在 **6 个已实现 crate**（`geom-core`、`geom-nurbs`、`geom-mesh`、`geom-sidecar`、`geom-ops`、`geom-adv`；另含 3 个预留空壳 crate `geom-brep`、`geom-kernel`、`geom-wasm`）上实现 NURBS 求值/求交、B-Rep 三角化与几何算子，直接消费 `3dm-sidecar` NDJSON（不含 OCCT 源码，不直接解析 `.3dm` 二进制或 STEP/IGES），全仓累计 **1,097 项**测试与 **200 例**统一算例库（**198 pass / 2 na / 0 fail**）。

> [!TIP]
> BiO 坚持 **WASM 优先、原生按需（ADR-0054）**：默认零原生编译即可运行；按需配置 `bio-occt-sidecar` 或 `tools/3dm-sidecar` 可获得原生吞吐量与大体积 `.3dm` 流式读取能力。
