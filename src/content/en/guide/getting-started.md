---
title: Getting Started & Local Setup
description: Launch BiO with npx or from source (Node 24 LTS + pnpm), switch across five workbench profiles, and add extension plugins
order: 1
updated: "2026-12-14"
---

# Getting Started & Local Setup

BiO (Building in One) is an open-source, composable AEC design platform assembling 2D CAD drafting, 3D NURBS/B-Rep/mesh/SDF modeling, conceptual architectural evaluation, structural FEA & code checks, read-only BIM/IFC viewing, and an integrated AI assistant (with Pyodide Python sandbox) on one plugin runtime.

> [!WARNING]
> BiO is a **design assistance tool** — not for construction drawing review, professional stamping, or acceptance. All structural calculations, code checks, AI outputs, and exports must be reviewed by a licensed engineer. See [About & Legal Disclaimer](/en/about#legal).

## Prerequisites

- **Node.js**: `24 LTS` (`>= 24.0.0`)
- **Package Manager** (when running from source): `pnpm 11+`
- **Geometry & Solver Engines**:
  - **Structural FEA**: Ships with the `@building-in-one/fem-wasm` WebAssembly solver (`FEMRS_MODULE`), and supports the multi-threaded native `femrs --sidecar` solver (`FEMRS_SIDECAR_BIN` or `~/.bio/runtime/femrs/`) for large models with automatic WASM fallback.
  - **2D Drafting**: Powered by `@building-in-one/draft-wasm` (`DRAFT_MODULE`), with optional native `draft-sidecar` (`DRAFT_SIDECAR_BIN`) for large DWG files.
  - **3D Modeling**: Includes OCCT WASM, Manifold, and libfive out of the box, with optional native `bio-occt-sidecar` (`BIO_OCCT_NATIVE_BIN`) and `tools/3dm-sidecar`.

## Option A: Instant Launch via `npx`

Launch `@building-in-one/bio` without cloning the repository:

```bash
# Default 3D modeling workbench (opens http://127.0.0.1:5199)
npx @building-in-one/bio

# Switch across built-in workbench profiles (cad-only / modeling / arch-scheme / struct / bim)
npx @building-in-one/bio --profile struct
```

Use `bio plugin` subcommands to install and manage external add-on bundles or community plugins stored in `~/.bio/plugins` (or `BIO_PLUGINS_DIR`):

```bash
bio plugin list
bio plugin install <npm-package-or-local-dir>
bio plugin update [<plugin-id-or-package>]
bio plugin remove <plugin-id-or-package>
```

## Option B: Run from Source

If you want to inspect source modules or build custom plugins locally:

```bash
git clone https://github.com/zhuoju36/bio.git
cd bio
pnpm install
pnpm run build
```

Launch examples:

```bash
# 1. Default 3D modeling workbench
pnpm run demo:web

# 2. Structural engineering workbench (with optional WASM or native femrs --sidecar)
FEMRS_MODULE=/path/to/fem-rs/pkg/femrs.js BIO_PROFILE=struct pnpm run demo:web

# 3. 2D CAD drafting workbench
DRAFT_MODULE=/path/to/draft-rs/pkg/draft_io.js BIO_PROFILE=cad-only pnpm run demo:web

# 4. Architectural scheme or BIM/IFC viewer
BIO_PROFILE=arch-scheme pnpm run demo:web
BIO_PROFILE=bim pnpm run demo:web
```

Open `http://127.0.0.1:5199` in your browser. Inside **Settings**, you can search the plugin catalog, toggle active plugins per profile, check for online updates, or download the SHA-256 verified **Pyodide `0.27.5`** runtime (`~/.bio/runtime/pyodide/`) for isolated Python sandbox scripts.

## Five Built-in Workbench Profiles

BiO uses `--profile <id>` (or `BIO_PROFILE`) to compose focused discipline workbenches from a single runtime:

| Profile ID | Role | Key Capabilities & Backends |
|---|---|---|
| `modeling` *(default)* | 3D Modeling | 3D CAD (Rhino-style command prompts, CPlane workplanes, 3D measure & dimensions, NURBS, B-Rep, blocks/groups, Manifold mesh, libfive SDF), AI assistant |
| `arch-scheme` | Architectural Scheme | 3D massing & levels with modular add-ons for site planning, floor slicing, GB 50180 sunlight, and metrics comparison, plus AI scheme copilot |
| `struct` | Structural Engineering | Persistent engineering model (`joint`/`member`), `@building-in-one/fem-wasm` / `femrs --sidecar`, GB 50017 steel & GB 50010 concrete checks, AI assistant |
| `cad-only` | 2D CAD Drafting | `@building-in-one/draft-wasm`, AutoCAD-style guided command prompts, MTEXT/blocks/styles, optional `draft-sidecar` DWG, AI assistant |
| `bim` | Read-Only BIM / IFC Viewer | Multi-file IFC linking, coordinate alignment, spatial model tree, read-only property inspector, and cross-link clash checks on the unified 3D viewport |

## Next Steps

- Learn the UI layout & shortcuts: [Workspace & UI Overview](/en/guide/workspace-overview)
- Walk through modeling and solving: [Structural Analysis Workflow](/en/guide/structural-workflow)
- Explore 3D modeling, architectural add-ons & meshes: [3D CAD, Architecture & Mesh Workflows](/en/guide/cad3d-workflow)
- Build your own plugin: [Developer Guide: Architecture](/en/developers/architecture)
