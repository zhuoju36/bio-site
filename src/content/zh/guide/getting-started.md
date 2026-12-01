---
title: 快速开始与本地运行
description: 在本地使用 Node 24 LTS 与 pnpm 启动 BiO 工作台，了解不同 Profile 与 WASM 依赖配置
order: 1
updated: "2026-11-30"
---

# 快速开始与本地运行

BiO（Building in One）当前处于 **v0.2 alpha**。结构工程专业已经支持端到端建模、求解与结果查看，并配有现代 3D 视口与 AI 助手。

> [!WARNING]
> 本软件为**设计辅助工具**，不用于施工图审查、执业签字，也不作为竣工/验收依据。结构计算、规范验算、AI 输出与导出文件必须由注册工程师复核。详见 [关于与合规免责页](/zh/about#legal)。

## 环境要求

- **Node.js**：`24 LTS`（主仓库最低要求 `>= 22.6.0`，推荐统一使用 Node 24 LTS）
- **包管理器**：`pnpm 11+`
- **Rust / WASM 内核（按需）**：
  - 使用结构有限元求解器需要同级目录 `../femrs` 编译产出的 WASM 模块（`FEMRS_MODULE`）
  - 使用 `cad-only` 二维图纸工作台需要 `draft-rs` 编译产出的 WASM 模块（`DRAFT_MODULE`）

## 安装与验证仓库

```bash
git clone https://github.com/zhuoju36/bio.git
cd bio
pnpm install
pnpm run build
```

运行测试与最小插件演示：

```bash
pnpm test              # 运行全仓单元测试
pnpm run demo:plugin   # 最小插件装载与事件分发演示
```

## 启动 Web 3D 工作台

BiO 通过环境变量 `BIO_PROFILE` 将同一套运行时装配为不同专业工作台：

### 1. 结构设计工作台（默认 `struct`）

```bash
# 若 femrs WASM 已构建到默认位置或通过环境变量指定
FEMRS_MODULE=/path/to/femrs/pkg/femrs.js pnpm run demo:web
```

启动后在浏览器访问 `http://127.0.0.1:5199`。该工作台刻意不加载二维 CAD 插件，保持结构界面纯粹高效。

### 2. 二维 CAD 图纸工作台（`cad-only`）

```bash
DRAFT_MODULE=/path/to/draft-rs/pkg/draft_io.js \
BIO_PROFILE=cad-only \
pnpm run demo:web
```

### 3. 建筑方案三维工作台（`arch-scheme`）

使用内置 OCCT WASM 实体内核（以及 Manifold 网格与 libfive SDF）进行自由曲线、NURBS 曲面与布尔建模，无需 `femrs` 与 `draft-rs`：

```bash
BIO_PROFILE=arch-scheme pnpm run demo:web
```

> [!TIP]
> 默认使用零编译的 OCCT WASM 内核；如需启用原生 OCCT 7.9.1 Sidecar，可通过 `BIO_OCCT_NATIVE_BIN` 指定 `bio-occt-sidecar` 可执行路径。

## 下一步

- 熟悉界面分区与快捷键：阅读 [界面与工作台导览](/zh/guide/workspace-overview)
- 完成第一个结构算例：阅读 [结构分析基础流程](/zh/guide/structural-workflow)
- 使用三维 CAD、NURBS 曲面与网格/SDF：阅读 [三维 CAD、曲面与网格工作流](/zh/guide/cad3d-workflow)
- 想自己编写专业插件：跳转 [开发者：架构总览](/zh/developers/architecture)
