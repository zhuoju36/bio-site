---
title: 三维 CAD、建筑方案与网格工作流
description: 在 modeling 或 arch-scheme 工作台中使用命令行引导、CPlane 工作平面、测量标注、NURBS/B-Rep、建筑方案插件与网格/SDF 工具
order: 4
updated: "2026-12-14"
---

# 三维 CAD、建筑方案与网格工作流

在默认的 **`modeling`** Profile 或 **`arch-scheme`** 建筑方案工作台下，BiO 提供基于 **OCCT WASM + Manifold + libfive SDF + three.js** 的三维 CAD 与方案推敲环境，接入统一视口 `@building-in-one/bio-viewport` 与可选原生几何 Sidecar。

## 1. Rhino 风格命令行引导、工作平面与测量标注

在三维视口中既可直接点画，也可通过底部命令行停靠栏（CommandDock）以逐步提示方式完成精确创建，支持实时预览、`Backspace` 退回上一点、`Esc` 零写入取消以及 `Ctrl+Z` 一步撤销：

- **逐步命令提示与参数化输入**：输入命令后按步骤提示起点/方向/长度/半径等参数，流畅对齐桌面 3D CAD 操作习惯。
- **工作平面（CPlane）控制**：支持切换世界 XY/XZ/YZ 预设平面、三点/法向自定义工作平面与还原，配合 Osnap 对象捕捉精确落点。
- **测量与标注**：支持 **距离 / 角度 / 面积 / 体积** 即时测量，以及 **线性 / 对齐 / 角度 / 半径** 三维标注与引线注释。

## 2. 类型化曲线、NURBS 曲面与多重曲面（Polysurface）

- **类型化曲线与编辑**：完整区分 **直线（Line）**、**圆（Circle）**、**圆弧（Arc）**、**多段线（Polyline）**、**复合曲线（PolyCurve）** 与 **NURBS 曲线**，并保留参数化域与 `.3dm` 精确语义；支持解析长度计算、打断、修剪、连接、偏移与 NURBS 控制点编辑。
- **曲面构造**：支持拉伸（Extrude）、旋转（Revolve）、放样（Loft）、扫掠（Sweep）、网面（Network）与嵌面（Patch），以及修剪（Trim）、文档级恢复修剪与缝合（Sew）。
- **多重曲面（Polysurface）面级编辑**：支持面/边子对象拾取，提供 **Split（按面/按边分割）**、**ExtractSrf（提取面）**、**Explode（炸开）**、**OffsetSrf / Shell（多面偏移与抽壳）** 以及 **Rebuild（重建）**，并记录每张面的派生历史。
- **原生 B-Rep 高级曲面编辑（需原生 OCCT Sidecar）**：连接 `bio-occt-sidecar` 后可解锁 **FilletEdge（边倒角）**、**BlendEdge（变半径/G1·G2 边混接）**、**BlendSrf（G0/G1/G2 过渡曲面）**、**MatchSrf（NURBS 控制网精确边界匹配）** 与 **面级 Untrim（B-Rep 单张面自然域反修剪）**；未连接原生服务时界面明确禁用并给出说明，不用网格近似代替。

## 3. 建筑方案专项扩展插件（`arch-scheme`）

在 `arch-scheme` 工作台下，除常规三维体块、楼层标高、块实例、编组与选择集外，还可按需加载四套专项插件，形成完整的前期设计分析闭环：

1. **建筑场地规划（`bio-plugin-site`）**：管理城市经纬度、真北方向罗盘、用地红线、四向退距、规划控高包络与周边遮挡/地形高程，生成共享场地上下文。
2. **建筑体块与楼层切片（`bio-plugin-arch-mass`）**：将三维体块标注为建筑单体（业态、计容属性、窗墙比），维护楼层表与正交轴网，通过水平三角网格剖切计算精确**逐层面积**与**体形系数**。
3. **建筑日照分析（`bio-plugin-sunlight`）**：遵循 **GB 50180-2018 4.0.9** 日照时数口径，利用场景三角网格 BVH 阴影射线对选中建筑立面/窗位或采样区域开展大寒日/冬至日太阳轨迹模拟，输出日照时长彩图并导出 Markdown / CSV 报告。
4. **经济技术指标（`bio-plugin-metrics`）**：基于体块逐层切片与场地上下文实时核算总建筑面积、计容面积、基底面积、建筑密度、容积率（FAR）与控高超限判定，并支持保存多方案快照横向对比。

## 4. 网格（Mesh）与隐式曲面（SDF）

- **网格子系统（`bio-mesh` + `bio-mesh-manifold`）**：基于 `manifold-3d` WASM 提供网格布尔（并/差/交）、体素/法线平滑、流形与焊接修复、`meshoptimizer` 减面、网格顶点/边/面子对象编辑，以及基于 `targetEdgeLength` 的四边重划分（**QuadRemesh**，带质量报告与可选四边拓扑元数据）。
- **SDF 隐式造型（`bio-sdf`）**：集成 `libfive` WASM 内核，支持 f-rep 树构造、校验与 Dual Contouring 网格提取。

## 5. 视口交互与三维格式交换

- **窗口选择 vs 交叉选择**：空白处左→右拖拽为窗口选择（完全包含选中）；右→左拖拽为交叉选择（触碰即选中）；空白单击取消选择；聚焦视口时按 `Delete` / `Backspace` 快捷删除。
- **主流格式交换**：支持 **STEP / IGES / BREP**（`bio-solid`）、**Rhino `.3dm`**（`bio-3dm` 与原生 `tools/3dm-sidecar` 保留参数化域、块/编组与 `userStrings`）、**glTF 2.0 / GLB**（`bio-gltf`）以及 **OBJ / STL / PLY**（`bio-mesh`），并配备净室 Rust 几何内核 `geom-rs` 处理几何求值与算子。
