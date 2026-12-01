---
title: 三维 CAD、曲面与网格工作流
description: 使用 arch-scheme 工作台进行交互式曲线/NURBS 曲面/多重曲面编辑、Manifold 网格与 libfive SDF 建模、交换格式与可选原生 OCCT Sidecar
order: 4
updated: "2026-12-01"
---

# 三维 CAD、曲面与网格工作流

在 `BIO_PROFILE=arch-scheme`（对应官方装配包 `@building-in-one/bio-bundle-arch-scheme`）下，BiO 提供基于 **OCCT WASM + Manifold + libfive SDF + three.js** 的三维方案设计工作台，无需安装外部 CAD 桌面软件即可在浏览器中完成参数与自由曲面造型。

## 1. 交互式曲线与绘制体验

在三维视口中可直接通过连续取点或命令行停靠栏（Command-line Dock）创建基础曲线，所有操作支持实时预览、`Backspace` 退回上一点、`Esc` 零写入取消以及 `Ctrl+Z` 一步撤销：

- **基础图元**：点（`cad3d.geo.point`）、直线、连续多段线（`addCurve` 连续折线 + 闭合补边）。
- **解析曲线**：圆（圆心 + 半径点）、椭圆（中心 + 长/短轴端点）、三点弧 / 圆心模式弧（`cad3d.geo.arc`）。
- **自由曲线**：连续拟合样条（`cad3d.geo.spline`）与可控极点 NURBS 曲线（`cad3d.geo.nurbs`）。

## 2. NURBS 曲面与多重曲面（Polysurface）

- **曲面构造**：支持拉伸（Extrude）、旋转（Revolve）、放样（Loft）、扫掠（Sweep）、网面（Network）与嵌面（Patch），以及修剪（Trim）、文档级恢复修剪与缝合（Sew）。
- **多重曲面（Polysurface）面级编辑**：支持面/边子对象拾取，提供 **Split（按面/按边分割）**、**ExtractSrf（提取面）**、**Explode（炸开）**、**OffsetSrf / Shell（多面偏移与抽壳）** 以及 **Rebuild（重建）**，并通过 `editHistory` 记录每张面的派生溯源。
- **原生 B-rep 高级曲面编辑（需原生 OCCT Sidecar）**：连接 `bio-occt-sidecar` 后可启用真实 **FilletEdge（边倒角）**、**BlendEdge（变半径/G1·G2 边混接）**、**BlendSrf（G0/G1/G2 过渡曲面）**、**MatchSrf（NURBS 控制网精确边界匹配）** 与 **面级 Untrim（B-Rep 单张面自然域反修剪）**；纯浏览器 WASM 模式下未握手这些原生能力时，UI 与能力闸门会明确禁用并给出原因，不用网格近似假装成功。

## 3. 网格（Mesh）与隐式曲面（SDF）

除 B-rep 外，工作台还内建两套轻量几何子系统：

- **网格子系统（`bio-mesh` + `bio-mesh-manifold`）**：基于 `manifold-3d` WASM 提供网格布尔（并/差/交）、体素/法线平滑、流形与焊接修复、`meshoptimizer` 减面、网格顶点/边/面子对象编辑，以及基于 `targetEdgeLength` 契约的四边重划分（**QuadRemesh**，带质量报告与可选四边拓扑元保留）。
- **SDF 隐式造型（`bio-sdf`）**：集成 `libfive` WASM 内核，支持 f-rep 树构造、校验与 Dual Contouring 网格提取。

## 4. 视口交互与快捷键

- **窗口选择 vs 交叉选择**：在空白处左→右拖拽为窗口选择（完全包含选中）；右→左拖拽为交叉选择（触碰即选中）；空白单击取消当前选中。
- **辅助工具**：支持可停靠命令行、Gumball 操作轴、Osnap 对象捕捉与 CPlane 工作平面。
- **快捷删除**：聚焦视口时按 `Delete` 或 `Backspace` 可直接删除当前选中对象（含编组与网格子对象）。

## 5. 三维文件格式交换

| 格式 | 支持包 | 说明 |
|---|---|---|
| **STEP / IGES / BREP / STL** | `bio-solid` (`opencascade.js`) | 精确 B-rep 实体与网格导入导出 |
| **Rhino `.3dm`** | `bio-3dm` (`rhino3dm` WASM) | 导入为 `ArchDocument` 并导出 `.3dm` 字节 |
| **glTF 2.0 / GLB** | `bio-gltf` | 轻量可视化与下游展示导出 |
| **OBJ / STL / PLY** | `bio-mesh` | 通用三角网格读写 |

## 6. 可选原生 OCCT Sidecar（K3/K4）

BiO 坚持 **WASM 优先、原生按需（ADR-0054）**：默认浏览器/Node 无需任何原生编译即可使用 OCCT WASM。当需要原生桌面级 OCCT 7.9.1 吞吐量时，可通过 `BIO_OCCT_NATIVE_BIN` 指定本地构建的 `bio-occt-sidecar` 二进制（`@building-in-one/bio-occt-native` 提供版本握手、能力闸门与校验和检查）。
