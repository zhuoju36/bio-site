---
title: Platform Architecture (L0–L5)
description: Understand BiO's composable plugin architecture, unidirectional dependencies, and the six design principles
order: 1
updated: "2026-11-30"
---

# Platform Architecture (L0–L5)

BiO is built around **contracts, not a monolithic universal model**. Engineering disciplines collaborate in a composable ecosystem where each domain plugin owns its internal representation and exposes explicit service slots.

## Layered Structure & Dependency Direction

```text
L5 Presentation (UI Shell)   → @building-in-one/bio-ui (Dock & Theme) + plugin client/ modules
L4 AI Runtime                → @building-in-one/bio-plugin-ai (tool consumer, not ruler)
L3 Capability SPI            → ctx.solver / ctx.structAnalysis / femrs WASM / OCCT (WASM + optional Native Sidecar)
L2 Discipline Models         → bio-struct-model / bio-draft / bio-geo / bio-solid / bio-mesh / bio-sdf
L1 Contracts & Exchange      → @building-in-one/bio-core + bio-3dm / bio-gltf / bio-bundle (composition & lock)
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
2. **Share Services, Not Models** — Unifies identity (GUID), spatial coordinates, units, and materials while keeping domain semantics separate.
3. **Exchange Views, Not Truth** — IFC is a regenerable projection view, never the master source of truth.
4. **Contracts over Implementations** — Promises interfaces and semantics so kernels and solvers remain swappable.
5. **Determinism over Intelligence** — Calculation report values must originate from deterministic solvers with provenance.
6. **Explicit Failure over Silent Degradation** — Missing fields or unreadable data fail loudly rather than defaulting silently to zero.

## Companion Repositories

- Main Platform: `https://github.com/zhuoju36/bio`
- Structural FEM Kernel (Rust → WASM): `femrs`
- 2D DXF/DWG I/O Kernel (Rust → WASM): `draft-rs`
