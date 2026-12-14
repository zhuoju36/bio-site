---
title: 快速开始与本地运行
description: 通过 npx 或源码（Node 24 LTS + pnpm）启动 BiO，切换五大工作台 Profile 并按需挂载扩展插件
order: 1
updated: "2026-12-14"
---

# 快速开始与本地运行

BiO（Building in One）是一个开源、组合式的建筑工程设计平台，将二维制图、三维几何建模、建筑前期方案分析、结构有限元与规范验算、BIM / IFC 只读协同查看以及原生 AI 助手（含 Pyodide Python 沙箱）组织在同一套插件运行时之上。

> [!WARNING]
> 本软件为**设计辅助工具**，不用于施工图审查、执业签字，也不作为竣工/验收依据。结构计算、规范验算、AI 输出与导出文件必须由注册工程师复核。详见 [关于与合规免责页](/zh/about#legal)。

## 环境要求

- **Node.js**：`24 LTS`（`>= 24.0.0`）
- **包管理器**（源码运行或二次开发时）：`pnpm 11+`
- **计算与几何内核**：
  - **结构有限元**：默认内置 `@building-in-one/fem-wasm` WebAssembly 求解器（通过 `FEMRS_MODULE` 可指定路径），也支持配置多线程原生 `femrs --sidecar` 求解器（`FEMRS_SIDECAR_BIN` 或 `~/.bio/runtime/femrs/`）处理大模型，并在缺失时自动回退 WASM。
  - **二维绘图**：默认内置 `@building-in-one/draft-wasm`（通过 `DRAFT_MODULE` 可指定路径），大体积 DWG 图纸可选配原生 `draft-sidecar`（`DRAFT_SIDECAR_BIN`）。
  - **三维建模**：开箱内置 OCCT WASM、Manifold 与 libfive，可选配原生 `bio-occt-sidecar`（`BIO_OCCT_NATIVE_BIN`）与 `tools/3dm-sidecar`。

## 方式 A：通过 `npx` 一键启动

无需克隆源码，直接运行 `@building-in-one/bio`：

```bash
# 默认启动三维建模工作台（浏览器访问 http://127.0.0.1:5199）
npx @building-in-one/bio

# 切换内置工作台 Profile（cad-only / modeling / arch-scheme / struct / bim）
npx @building-in-one/bio --profile struct
```

同时可通过 `bio plugin` 子命令管理存放在 `~/.bio/plugins`（或 `BIO_PLUGINS_DIR`）中的扩展包与第三方插件：

```bash
bio plugin list
bio plugin install <npm包名或本地插件目录>
bio plugin update [<插件id或npm包名>]
bio plugin remove <插件id或npm包名>
```

## 方式 B：从源码运行与自建插件联调

如果你需要查看或扩展工作台源码，可以克隆主仓库运行：

```bash
git clone https://github.com/zhuoju36/bio.git
cd bio
pnpm install
pnpm run build
```

常见启动示例：

```bash
# 1. 默认三维建模工作台
pnpm run demo:web

# 2. 结构设计工作台（支持 WASM 或原生 femrs --sidecar）
FEMRS_MODULE=/path/to/fem-rs/pkg/femrs.js BIO_PROFILE=struct pnpm run demo:web

# 3. 二维 CAD 图纸工作台
DRAFT_MODULE=/path/to/draft-rs/pkg/draft_io.js BIO_PROFILE=cad-only pnpm run demo:web

# 4. 建筑方案或 BIM/IFC 查看工作台
BIO_PROFILE=arch-scheme pnpm run demo:web
BIO_PROFILE=bim pnpm run demo:web
```

启动后在浏览器访问 `http://127.0.0.1:5199`。在 **设置** 对话框中可浏览与搜索官方插件目录、管理当前工作台启停插件、执行在线更新检查，或按需下载经过 SHA-256 校验的 **Pyodide `0.27.5`** 运行时（缓存至 `~/.bio/runtime/pyodide/`）以启用 AI Python 沙箱脚本。

## 五大基础工作台 Profile

BiO 通过 `--profile <id>`（或环境变量 `BIO_PROFILE`）将同一套运行时装配为五种专注的工作台：

| Profile ID | 定位 | 核心能力与计算后端 |
|---|---|---|
| `modeling` *（默认）* | 三维建模 | 三维 CAD（Rhino 风格命令行引导、工作平面、测量与标注、NURBS、B-Rep、块/编组、Manifold 网格、libfive SDF）、AI 助手 |
| `arch-scheme` | 建筑方案 | 建筑体块与曲面造型，可按需叠加日照分析、场地规划、经济技术指标与体块切片等扩展插件，搭配 AI 方案助手 |
| `struct` | 结构设计 | 持久节点/构件模型、`@building-in-one/fem-wasm` / `femrs --sidecar` 有限元求解、GB 50017 钢结构与 GB 50010 混凝土验算、AI 助手 |
| `cad-only` | 二维绘图 | `@building-in-one/draft-wasm`、AutoCAD 风格命令行逐步引导输入、MTEXT/块/样式管理、可选 `draft-sidecar` DWG、AI 助手 |
| `bim` | 只读 BIM / IFC 查看 | 多文件 IFC 链接管理、坐标对齐、空间模型树、只读属性面板与跨文件碰撞净距检查，配合统一三维视口 |

## 下一步

- 熟悉界面分区与快捷键：阅读 [界面与工作台导览](/zh/guide/workspace-overview)
- 完成第一个结构算例：阅读 [结构分析基础流程](/zh/guide/structural-workflow)
- 使用三维 CAD、建筑方案插件与网格/SDF：阅读 [三维 CAD、建筑方案与网格工作流](/zh/guide/cad3d-workflow)
- 想自己编写专业插件：跳转 [开发者：架构总览](/zh/developers/architecture)
