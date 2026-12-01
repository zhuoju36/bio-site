---
title: Getting Started & Local Setup
description: Run BiO locally with Node 24 LTS and pnpm, switch workbench profiles, and configure optional WASM kernels
order: 1
updated: "2026-11-30"
---

# Getting Started & Local Setup

BiO (Building in One) is currently in **v0.2 alpha**. The structural engineering discipline runs end-to-end (modeling, analysis derivation, solving, results, and staged construction) with an interactive 3D viewport and AI assistant.

> [!WARNING]
> BiO is a **design assistance tool** — not for construction drawing review, professional stamping, or acceptance. All structural calculations, code checks, AI outputs, and exports must be reviewed by a licensed engineer. See [About & Legal Disclaimer](/en/about#legal).

## Prerequisites

- **Node.js**: `24 LTS` (minimum supported by the repo is `>= 22.6.0`; Node 24 LTS is recommended)
- **Package Manager**: `pnpm 11+`
- **Optional WASM Kernels**:
  - Structural solving uses `femrs` WASM (`FEMRS_MODULE`)
  - 2D drafting (`cad-only` profile) uses `draft-rs` WASM (`DRAFT_MODULE`)

## Clone & Verify Repository

```bash
git clone https://github.com/zhuoju36/bio.git
cd bio
pnpm install
pnpm run build
```

Run the test suite and minimal plugin host demo:

```bash
pnpm test              # Run full workspace unit tests
pnpm run demo:plugin   # Minimal plugin loading & event bridge demo
```

## Launch the Interactive 3D Workbench

BiO uses the `BIO_PROFILE` environment variable to assemble different discipline workbenches from the same runtime:

### 1. Structural Engineering Workbench (default `struct`)

```bash
# Point to your compiled femrs WASM entry if not at the default sibling path
FEMRS_MODULE=/path/to/femrs/pkg/femrs.js pnpm run demo:web
```

Open `http://127.0.0.1:5199` in your browser. The `struct` profile deliberately omits 2D CAD plugins to keep the structural UI focused.

### 2. 2D CAD Drafting Workbench (`cad-only`)

```bash
DRAFT_MODULE=/path/to/draft-rs/pkg/draft_io.js \
BIO_PROFILE=cad-only \
pnpm run demo:web
```

### 3. Architectural 3D Massing (`arch-scheme`)

Uses the built-in OCCT WASM solid kernel (plus Manifold mesh booleans and libfive SDF) for interactive curves, NURBS surfaces, and solid modeling — no `femrs` or `draft-rs` needed:

```bash
BIO_PROFILE=arch-scheme pnpm run demo:web
```

> [!TIP]
> OCCT WASM works out of the box with zero native setup; if you want native OCCT 7.9.1 throughput, optionally set `BIO_OCCT_NATIVE_BIN` to a `bio-occt-sidecar` binary.

## Next Steps

- Learn the UI layout & shortcuts: [Workspace & UI Overview](/en/guide/workspace-overview)
- Walk through modeling and solving: [Structural Analysis Workflow](/en/guide/structural-workflow)
- Explore 3D curves, NURBS, meshes & SDF: [3D CAD, Surfaces & Mesh Workflows](/en/guide/cad3d-workflow)
- Build your own plugin: [Developer Guide: Architecture](/en/developers/architecture)
