---
title: 快速开始与本地运行
description: 通过 npx 或源码（Node 24 LTS + pnpm 11）启动 BiO，切换五大内置 Profile 并配置 WASM 或原生 Sidecar 内核
order: 1
updated: "2026-12-08"
---

# 快速开始与本地运行

BiO（Building in One）是一个开源、组合式的建筑工程设计平台（当前 npm 已发布 `0.1.0` 版本，包含 `@building-in-one/bio`、`@building-in-one/bio-sdk`、`@building-in-one/fem-wasm` 与 `@building-in-one/draft-wasm`；`bio` 主仓库 `main` 分支 `package.json` 版本为 `0.1.1`，包含 **48 个**工作区包及 `@building-in-one/bio-server`）。结构工程、二维绘图、三维 NURBS/B-Rep/网格/SDF 建模、IFC/BIM 只读协同查看以及原生 AI 助手（含可选 Pyodide Python 沙箱）均由同一套插件运行时按需装配。

> [!WARNING]
> 本软件为**设计辅助工具**，不用于施工图审查、执业签字，也不作为竣工/验收依据。结构计算、规范验算、AI 输出与导出文件必须由注册工程师复核。详见 [关于与合规免责页](/zh/about#legal)。

## 环境要求

- **Node.js**：`24 LTS`（主仓库 `package.json` 要求 `>= 24.0.0`）
- **包管理器**（源码构建时）：`pnpm 11+`（仓库声明 `pnpm@11.17.0`）
- **WASM 与可选原生内核**：
  - 结构有限元求解使用 `@building-in-one/fem-wasm`（npm 已发布 `0.1.0`，上游 `fem-rs` `main` 分支包含 `0.1.1` 演进；通过 `FEMRS_MODULE` 配置），也支持通过 `main` 分支提供的原生多线程 `femrs --sidecar` NDJSON 求解器（`FEMRS_SIDECAR_BIN` 或 `~/.bio/runtime/femrs/`）加速并在缺失时透明回退 WASM。
  - 二维绘图（`cad-only`）使用 `@building-in-one/draft-wasm`（npm 已发布 `0.1.0`，上游 `draft-rs` `main` 分支包含 `0.1.1` 演进；通过 `DRAFT_MODULE` 配置），大体积 DWG 可选配原生 `draft-sidecar`（`DRAFT_SIDECAR_BIN`）。
  - 三维建模（`modeling` / `arch-scheme`）开箱内置 OCCT WASM、Manifold 与 libfive，可选配原生 `bio-occt-sidecar`（`BIO_OCCT_NATIVE_BIN`）与 `tools/3dm-sidecar`。

## 方式 A：通过 `npx` 一键体验

无需克隆源码，可直接运行当前 npm 已发布的 `0.1.0` CLI（`@building-in-one/bio`，`0.1.0` 包含 `cad-only`、`modeling`、`arch-scheme`、`struct` 4 种 Profile）：

```bash
# 默认启动三维建模工作台（浏览器访问 http://127.0.0.1:5199）
npx @building-in-one/bio

# 切换 0.1.0 已发布版本内置的 4 种 Profile（cad-only / modeling / arch-scheme / struct）
npx @building-in-one/bio --profile struct
```

在 `main` 分支源码（或后续 npm 版本）中，CLI 进一步新增了第 5 个 `--profile bim` 工作台与 `bio plugin` 子命令，用于管理 `~/.bio/plugins`（或 `BIO_PLUGINS_DIR`）中的外部用户插件：

```bash
# 已在 main 分支实现（需从 pnpm 工作区源码运行或等待下一版 npm 发布）
bio plugin list
bio plugin install <npm包名或本地插件目录>
bio plugin update [<插件id或npm包名>]
bio plugin remove <插件id或npm包名>
```

> [!NOTE]
> 当前 npm 上已发布的版本为 **`0.1.0`**（`@building-in-one/bio`、`@building-in-one/bio-sdk`、`@building-in-one/fem-wasm`、`@building-in-one/draft-wasm`），`npx @building-in-one/bio` 运行该 `0.1.0` 版本并提供 4 种 Profile（`cad-only`、`modeling`、`arch-scheme`、`struct`）。`bio` `main` 分支（以及上游 `fem-rs` / `draft-rs` `main`）中的 `0.1.1` 演进内容——包括第 5 个 `--profile bim` 工作台、`bio plugin` CLI 子命令（`list`、`install`、`update`、`remove`）、`bio-viewport`、`bio-command`、`bio-plugin-python-sandbox`、`bio-plugin-bim`、`bio-plugin-ifc` 与 `femrs --sidecar` 客户端——当前需通过 `pnpm` 工作区源码运行或等待下一版 npm 发布。

## 方式 B：从源码克隆与运行（`main`）

```bash
git clone https://github.com/zhuoju36/bio.git
cd bio
pnpm install
pnpm run build
```

运行测试与最小插件演示：

```bash
pnpm test              # 构建、AI 工具手册/品牌校验与全仓单元测试
pnpm run demo:plugin   # 最小插件装载与事件分发演示
```

## 五大内置工作台 Profile

BiO 通过 `--profile <id>`（或环境变量 `BIO_PROFILE`）将同一套运行时装配为五种专业工作台（定义见 `packages/bio-cli/src/args.ts`）：

| Profile ID | 定位 | 核心能力与计算后端 |
|---|---|---|
| `modeling` *（默认）* | 三维建模 | 三维 CAD（R2–R7 类型化曲线、NURBS、B-Rep、块/编组、Manifold 网格、libfive SDF）、AI 助手 |
| `arch-scheme` | 建筑方案 | 复用三维 CAD + AI 基础组合，承载建筑方案专业语义 |
| `struct` | 结构设计 | 工程模型（`joint`/`member`）、`@building-in-one/fem-wasm`（npm `0.1.0`）/ `femrs --sidecar`（`main`）、GB 50017 钢结构与 GB 50010 混凝土验算、AI 助手 |
| `cad-only` | 二维绘图 | `@building-in-one/draft-wasm`（npm `0.1.0`；`draft-io`/`draft-geom`）、MTEXT/块/样式管理、可选 `draft-sidecar` DWG、CommandDock、AI 助手 |
| `bim`*（`main`）* | 只读 BIM / IFC 查看 | `bio-plugin-ifc` + `bio-plugin-bim`、多文件 IFC 链接、模型树/属性与碰撞检查 MVP、统一三维视口（需从 `main` 源码运行） |

从源码启动示例：

```bash
# 1. 默认三维建模工作台
pnpm run demo:web

# 2. 结构设计工作台（使用 WASM 或可选原生 femrs --sidecar）
FEMRS_MODULE=/path/to/fem-rs/pkg/femrs.js BIO_PROFILE=struct pnpm run demo:web

# 3. 二维 CAD 图纸工作台
DRAFT_MODULE=/path/to/draft-rs/pkg/draft_io.js BIO_PROFILE=cad-only pnpm run demo:web

# 4. 建筑方案或 BIM/IFC 查看工作台
BIO_PROFILE=arch-scheme pnpm run demo:web
BIO_PROFILE=bim pnpm run demo:web
```

启动后在浏览器访问 `http://127.0.0.1:5199`。在 **设置** 对话框中可管理插件、浏览插件目录、执行在线自更新检查，或按需通过 SSE 流式下载带 SHA-256 校验的 **Pyodide `0.27.5`** 运行时（缓存至 `~/.bio/runtime/pyodide/`）以启用 AI Python 沙箱脚本。

## 下一步

- 熟悉界面分区与快捷键：阅读 [界面与工作台导览](/zh/guide/workspace-overview)
- 完成第一个结构算例：阅读 [结构分析基础流程](/zh/guide/structural-workflow)
- 使用三维 CAD、NURBS 曲面与网格/SDF：阅读 [三维 CAD、曲面与网格工作流](/zh/guide/cad3d-workflow)
- 想自己编写专业插件：跳转 [开发者：架构总览](/zh/developers/architecture)
