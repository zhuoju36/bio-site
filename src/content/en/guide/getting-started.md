---
title: Getting Started & Local Setup
description: Launch BiO with npx or from source (Node 24 LTS + pnpm 11), switch across all 5 profiles, and configure WASM or native sidecar kernels
order: 1
updated: "2026-12-08"
---

# Getting Started & Local Setup

BiO (Building in One) is an open-source, composable AEC design platform (npm currently serves `0.1.0` packages including `@building-in-one/bio`, `@building-in-one/bio-sdk`, `@building-in-one/fem-wasm`, and `@building-in-one/draft-wasm`; the `bio` workspace on `main` has `package.json` version `0.1.1` with **48** workspace packages + `@building-in-one/bio-server`). Structural engineering, 2D drafting, 3D NURBS/B-Rep/mesh/SDF modeling, read-only IFC/BIM viewing, and an integrated AI assistant with an optional Pyodide Python sandbox assemble cleanly from one plugin runtime.

> [!WARNING]
> BiO is a **design assistance tool** — not for construction drawing review, professional stamping, or acceptance. All structural calculations, code checks, AI outputs, and exports must be reviewed by a licensed engineer. See [About & Legal Disclaimer](/en/about#legal).

## Prerequisites

- **Node.js**: `24 LTS` (`>= 24.0.0` required in `package.json`)
- **Package Manager** (when building from source): `pnpm 11+` (`11.17.0` in repo)
- **WASM & Optional Native Kernels**:
  - Structural solving uses `@building-in-one/fem-wasm` (`0.1.0` on npm; `0.1.1` changes on upstream `fem-rs` `main`) via `FEMRS_MODULE`, with an optional multi-threaded native `femrs --sidecar` NDJSON solver (`FEMRS_SIDECAR_BIN` or `~/.bio/runtime/femrs/`, on `main`) and transparent WASM fallback.
  - 2D drafting (`cad-only` profile) uses `@building-in-one/draft-wasm` (`0.1.0` on npm; `0.1.1` changes on upstream `draft-rs` `main`) via `DRAFT_MODULE` and an optional native `draft-sidecar` (`DRAFT_SIDECAR_BIN`) for large DWG files.
  - 3D modeling (`modeling` / `arch-scheme`) includes OCCT WASM, Manifold, and libfive out of the box, with optional native `bio-occt-sidecar` (`BIO_OCCT_NATIVE_BIN`) and `tools/3dm-sidecar`.

## Option A: Instant Launch via `npx`

Try the published `0.1.0` CLI (`@building-in-one/bio`) without cloning the repository (supporting 4 profiles in `0.1.0`: `cad-only`, `modeling`, `arch-scheme`, and `struct`):

```bash
# Default 3D modeling workbench (opens http://127.0.0.1:5199)
npx @building-in-one/bio

# Switch across the 4 profiles in published 0.1.0 (cad-only, modeling, arch-scheme, struct)
npx @building-in-one/bio --profile struct
```

On `main` (source / upcoming release), the CLI also adds the 5th `--profile bim` workbench and `bio plugin` subcommands to manage external user plugins stored in `~/.bio/plugins` (or `BIO_PLUGINS_DIR`):

```bash
# Implemented on main (run from pnpm workspace source or wait for the next npm release)
bio plugin list
bio plugin install <npm-package-or-local-dir>
bio plugin update [<plugin-id-or-package>]
bio plugin remove <plugin-id-or-package>
```

> [!NOTE]
> Published on npm today is **`0.1.0`** (`@building-in-one/bio`, `@building-in-one/bio-sdk`, `@building-in-one/fem-wasm`, `@building-in-one/draft-wasm`), where `npx @building-in-one/bio` includes 4 profiles (`cad-only`, `modeling`, `arch-scheme`, `struct`). The `0.1.1` changes on `bio` `main` (and upstream `fem-rs` / `draft-rs` `main`)—including the 5th `--profile bim` workbench, `bio plugin` CLI subcommands (`list`, `install`, `update`, `remove`), `bio-viewport`, `bio-command`, `bio-plugin-python-sandbox`, `bio-plugin-bim`, `bio-plugin-ifc`, and the `femrs --sidecar` client—require running from source (`pnpm` workspace) or waiting for the next npm release.

## Option B: Clone & Run from Source (`main`)

```bash
git clone https://github.com/zhuoju36/bio.git
cd bio
pnpm install
pnpm run build
```

Verify workspace tests and the minimal plugin host demo:

```bash
pnpm test              # Build, AI-tools/brand checks, and workspace unit tests
pnpm run demo:plugin   # Minimal plugin loading & event bridge demo
```

## Five Built-in Workbench Profiles

BiO uses `--profile <id>` (or `BIO_PROFILE`) to assemble the exact discipline workbench from the same runtime (`packages/bio-cli/src/args.ts`):

| Profile ID | Role | Key Capabilities & Backends |
|---|---|---|
| `modeling` *(default)* | 3D Modeling | 3D CAD (typed curves R2–R7, NURBS, B-Rep, blocks/groups, Manifold mesh, libfive SDF), AI assistant |
| `arch-scheme` | Architectural 3D Massing | Same core 3D CAD + AI composition with architectural scheme semantics |
| `struct` | Structural Engineering | Engineering model (`joint`/`member`), `@building-in-one/fem-wasm` (`0.1.0` on npm) / `femrs --sidecar` (`main`), GB 50017 steel & GB 50010 concrete checks, AI assistant |
| `cad-only` | 2D CAD Drafting | `@building-in-one/draft-wasm` (`0.1.0` on npm; `draft-io`/`draft-geom`), MTEXT/blocks/styles, optional `draft-sidecar` DWG, CommandDock, AI assistant |
| `bim` *(`main`)* | Read-only BIM / IFC Viewer | `bio-plugin-ifc` + `bio-plugin-bim`, multi-file IFC linking, properties/tree, collision MVP, unified 3D viewport (available on `main` / source) |

Launch examples from source:

```bash
# 1. Default 3D modeling workbench
pnpm run demo:web

# 2. Structural engineering workbench (with optional WASM or native femrs --sidecar)
FEMRS_MODULE=/path/to/fem-rs/pkg/femrs.js BIO_PROFILE=struct pnpm run demo:web

# 3. 2D CAD drafting workbench
DRAFT_MODULE=/path/to/draft-rs/pkg/draft_io.js BIO_PROFILE=cad-only pnpm run demo:web

# 4. Architectural 3D massing or BIM/IFC viewer
BIO_PROFILE=arch-scheme pnpm run demo:web
BIO_PROFILE=bim pnpm run demo:web
```

Open `http://127.0.0.1:5199` in your browser. Inside **Settings**, you can manage plugins, browse the plugin catalog, run online self-update checks, or install the optional **Pyodide `0.27.5`** runtime (downloaded via SSE with SHA-256 verification to `~/.bio/runtime/pyodide/`) for AI Python sandbox scripts.

## Next Steps

- Learn the UI layout & shortcuts: [Workspace & UI Overview](/en/guide/workspace-overview)
- Walk through modeling and solving: [Structural Analysis Workflow](/en/guide/structural-workflow)
- Explore 3D curves, NURBS, meshes & SDF: [3D CAD, Surfaces & Mesh Workflows](/en/guide/cad3d-workflow)
- Build your own plugin: [Developer Guide: Architecture](/en/developers/architecture)
