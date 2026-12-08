---
title: Platform Architecture (L0–L5)
description: Understand BiO's composable plugin architecture, 48 workspace packages, unidirectional dependencies, and companion Rust kernels
order: 1
updated: "2026-12-08"
---

# Platform Architecture (L0–L5)

BiO is built around **contracts, not a monolithic universal model**. On `main` (`package.json` version `0.1.1`), the platform spans **48** workspace packages under `packages/` plus `@building-in-one/bio-server` (`examples/bio-demo-web`), while npm currently serves `0.1.0` (`@building-in-one/bio`, `@building-in-one/bio-sdk`, `@building-in-one/fem-wasm`, `@building-in-one/draft-wasm`). Engineering disciplines collaborate in a composable ecosystem where each domain plugin owns its internal representation and exposes explicit service slots.

## Layered Structure & Dependency Direction

```text
L5 Presentation (UI Shell)   → @building-in-one/bio-ui + bio-viewport + bio-command + plugin client/ modules
L4 AI & Scripting Runtime    → @building-in-one/bio-plugin-ai (270 tools / 16 topics) + bio-plugin-python-sandbox (Pyodide 0.27.5)
L3 Capability SPI            → ctx.solver / ctx.structAnalysis / fem-wasm (+ femrs --sidecar) / OCCT (+ native) / geom-rs / draft-wasm (+ draft-sidecar) / web-ifc
L2 Discipline Models         → bio-struct-model / bio-draft / bio-geo + bio-geo-model / bio-solid / bio-mesh / bio-sdf / bio-ifc
L1 Contracts & Exchange      → @building-in-one/bio-core + bio-3dm (+ 3dm-native) / bio-gltf / bio-bundle / bio-settings / bio-updater
L0 Plugin Runtime            → @building-in-one/bio-sdk → @building-in-one/bio-host (Cordis adapter)
```

Dependencies are strictly unidirectional:

```text
@building-in-one/bio-sdk ──▶ @building-in-one/bio-host ──▶ @building-in-one/bio-core
```

> [!CAUTION]
> **Golden Rule for Plugin Authors (ADR-0002)**: Plugins MUST ONLY depend on `@building-in-one/bio-sdk`. Never import `cordis` or `@building-in-one/bio-host` directly. `Service`, `Context`, `PluginContext`, and all contract types are re-exported by `@building-in-one/bio-sdk`.

## Six Non-Negotiable Design Principles

1. **Composition over Unification** — Rejects a single universal model trying to serve every discipline.
2. **Share Services, Not Models** — Unifies identity (GUID), spatial coordinates, units, and undo history while keeping domain semantics separate.
3. **Exchange Views, Not Truth** — IFC (`bio-plugin-ifc` / `bio-plugin-bim`) is a regenerable read-only exchange view, never the master source of truth.
4. **Contracts over Implementations** — Promises interfaces and semantics so kernels and solvers (`fem-wasm`, `femrs --sidecar`, `draft-wasm`, OCCT, `geom-rs`) remain swappable.
5. **Determinism over Intelligence** — Calculation report values must originate from deterministic solvers with `inputHash` provenance.
6. **Explicit Failure over Silent Degradation** — Missing fields, unsupported file versions, or unshaken native capabilities fail loudly rather than defaulting silently to zero.

## Ecosystem Repositories

| Repository | Version & License | Role & Verified Scope |
|---|---|---|
| `bio` | `0.1.1` (`main`; `0.1.0` on npm) · `MIT OR Apache-2.0` | **48** workspace packages + `@building-in-one/bio-server` on `main`; 5 workbench profiles (`cad-only`, `modeling`, `arch-scheme`, `struct`, `bim`; `0.1.0` on npm has the first 4), **270** AI tools (**16** topics) + **2** Python sandbox tools, `tools/3dm-sidecar` (`440` `tools/geom-fuzz` cases) |
| `fem-rs` | `0.1.1` (`main`; `0.1.0` on npm) · `MIT` | Rust structural FEM kernel (`@building-in-one/fem-wasm` published as `0.1.0` on npm + multi-threaded native `femrs --sidecar` NDJSON server on `main`); staged construction (`Shell4`/`Link`/springs/MPC) & shell/membrane initial strain (`setElementInitialStrain2D`); **674** passing tests |
| `draft-rs` | `0.1.1` (`main`; `0.1.0` on npm) · `MIT` | Rust 2D CAD I/O & geometry kernel (`@building-in-one/draft-wasm` published as `0.1.0` on npm, with `draft-io` DXF/DWG & `draft-geom`); **66** passing tests, **89.5%** coverage |
| `geom-rs` | `0.1.0` · `MIT OR Apache-2.0` | Clean-room Rust NURBS/B-Rep/Mesh kernel (**6** implemented crates: `geom-core`, `geom-nurbs`, `geom-mesh`, `geom-sidecar`, `geom-ops`, `geom-adv`; 3 shell crates: `geom-brep`, `geom-kernel`, `geom-wasm`); consumes `3dm-sidecar` NDJSON (no OCCT source, no direct `.3dm` or STEP/IGES parser); **1,097** workspace tests, **200**-case corpus (**198 pass / 2 na / 0 fail**) |
