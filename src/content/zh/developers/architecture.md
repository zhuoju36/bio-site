---
title: 平台架构总览（L0–L5）
description: 理解 BiO 组合式插件架构、单向依赖边界以及为什么插件只依赖 @building-in-one/bio-sdk
order: 1
updated: "2026-11-30"
---

# 平台架构总览（L0–L5）

BiO 的架构核心是**契约，而不是某个大而全的万能实现**。不同工程专业（结构、建筑方案、二维图纸、规范验算等）通过插件组合式协作，共享平台基础服务而不互相侵入内部领域模型。

## 分层与单向依赖

```text
L5 表现层（UI Shell）    → @building-in-one/bio-ui（含 Dock 与主题系统）+ 各插件 client/ 面板
L4 智能体（AI Runtime）   → @building-in-one/bio-plugin-ai（消费各专业注册的工具表）
L3 能力服务 SPI           → ctx.solver / ctx.structAnalysis / femrs WASM / OCCT (WASM + 可选 Native Sidecar)
L2 专业领域模型（独立自治）→ bio-struct-model / bio-draft / bio-geo / bio-solid / bio-mesh / bio-sdf
L1 平台契约与交换（零依赖）→ @building-in-one/bio-core + bio-3dm / bio-gltf / bio-bundle（组合与锁定）
L0 插件运行时             → @building-in-one/bio-sdk → @building-in-one/bio-host（Cordis 宿主适配）
```

依赖方向严格单向：

```text
@building-in-one/bio-sdk ──▶ @building-in-one/bio-host ──▶ @building-in-one/bio-core
```

> [!CAUTION]
> **插件作者黄金铁律**：业务插件的 `dependencies` 中**只允许依赖 `@building-in-one/bio-sdk`**，严禁直接 `import` 底层的 `cordis` 或 `@building-in-one/bio-host`。所有 `Service`、`Context`、`PluginContext` 与契约类型均由 `@building-in-one/bio-sdk` 统一导出。

## 六条可否决设计原则

1. **组合优先于统一**：拒绝试图用一套通用模型塞下所有工程专业。
2. **共享服务，不共享模型**：统一标识（GUID）、空间坐标、单位制与材料身份；领域语义各自独立。
3. **交换视图，不做真相**：IFC 随时从各专业模型投影重新生成，不把 IFC 当作编辑源。
4. **契约优先于实现**：对外承诺接口语义与校验契约，底层求解器或内核可热替换。
5. **确定性优先于智能**：数值计算必须由确定性引擎产出并带来源标记，AI 只负责调度工具与草拟辅助。
6. **显式失败优先于静默降级**：缺字段、读不懂图纸或版本不兼容时直接报错，绝不静默补零。

## 相关仓库

- 主仓库：`https://github.com/zhuoju36/bio`
- 结构有限元内核（Rust → WASM）：`femrs`
- 二维 DXF/DWG I/O 内核（Rust → WASM）：`draft-rs`
