---
title: 3D CAD, Surfaces & Mesh Workflows
description: Use modeling or arch-scheme for R2–R7 typed curves, NURBS/B-Rep, blocks & selection sets, Manifold mesh, libfive SDF, and geom-rs/3dm-sidecar
order: 4
updated: "2026-12-08"
---

# 3D CAD, Surfaces & Mesh Workflows

Under the default **`modeling`** profile—or **`arch-scheme`** (`@building-in-one/bio-bundle-arch-scheme`)—BiO provides an interactive 3D CAD workbench powered by **OCCT WASM + Manifold + libfive SDF + three.js**, sharing the unified `@building-in-one/bio-viewport` host and optional native geometry sidecars.

## 1. Typed Curves (R2–R7) & Interactive Drawing

Create curves directly in the 3D viewport or via the command dock with live preview, `Backspace` step-back, `Esc` clean cancel, and one-step `Ctrl+Z` undo:

- **Typed Curves (`ArchDocument` v6)**: Distinct typed representations for **Line**, **Circle**, **Arc**, **Polyline**, **PolyCurve**, and **NURBS Curve** (with R7 `GeoParameterization` fields `domain`, `domainV`, `periodic`, and `seam` preserved across `.3dm` round-trips).
- **Precision Curve Operations**: Evaluates analytical lengths, sampling signatures, split/trim/join/offset, and control-point visualization without collapsing analytic curves prematurely into polylines.

## 2. NURBS Surfaces & Polysurfaces

- **Surface Construction**: Extrude, Revolve, Loft, Sweep, Network, and Patch, plus Trim, document-level untrim, and Sew.
- **Polysurface Face-Level Editing**: Pick face and edge sub-objects to run **Split** (by face/edge), **ExtractSrf**, **Explode**, **OffsetSrf / Shell**, and **Rebuild**, with full `editHistory` provenance tracking.
- **Native OCCT B-rep Editing (requires Sidecar)**: When `bio-occt-sidecar` is connected, native bindings unlock **FilletEdge**, **BlendEdge** (variable-radius / G1·G2), **BlendSrf** (G0/G1/G2 transitions), **MatchSrf** (exact G0/G1/G2 NURBS control-net boundary matching), and single-face B-Rep **Untrim**. In WASM-only mode without a native handshake, these commands remain explicitly disabled rather than approximated with meshes.

## 3. Blocks, Groups, Selection Sets & User Data (R5/R6)

- **Block Definitions & Instances**: Nested `block-instance` expansion with non-uniform scale preservation, block explorer navigation, and single-undo explode.
- **Groups, Selection Sets & Metadata**: Organize geometry with explicit groups, named selection sets, and Rhino-compatible `userStrings` / `userData` preserved through `.3dm` import/export.

## 4. Mesh & Signed Distance Fields (SDF)

- **Mesh Subsystem (`bio-mesh` + `bio-mesh-manifold`)**: `manifold-3d` WASM mesh booleans (union, difference, intersection), smoothing, welding/manifold validation, `meshoptimizer` decimation, mesh sub-object editing, and **QuadRemesh** (`targetEdgeLength` contract with optional quad topology metadata and quality reports).
- **SDF Modeling (`bio-sdf`)**: `libfive` WASM f-rep tree construction, validation, and Dual Contouring mesh extraction.

## 5. Viewport Selection & Shortcuts

- **Window vs Crossing Marquee**: Drag left-to-right for window selection; drag right-to-left for crossing selection; click empty canvas to clear selection.
- **Precision Aids**: Dockable command line, Gumball manipulator, Osnap, and CPlane support.
- **Keyboard Delete**: Press `Delete` or `Backspace` while the viewport is focused to delete selected objects (including blocks, groups, and mesh sub-objects).

## 6. 3D Format Exchange & Geometry Kernel (`geom-rs`)

| Format / Component | Package / Tool | Notes |
|---|---|---|
| **STEP / IGES / BREP / STL** | `bio-solid` (`opencascade.js`) | Exact B-rep solid and tessellation I/O |
| **Rhino `.3dm` (WASM + Native)** | `bio-3dm` (`rhino3dm` WASM) & `tools/3dm-sidecar` | Round-trip typed curves, parameterization, blocks/groups, and `userStrings`; verified with **440** `tools/geom-fuzz` cases |
| **glTF 2.0 / GLB** | `bio-gltf` | Lightweight Web/3D visualization exchange |
| **OBJ / STL / PLY** | `bio-mesh` | Triangle mesh import/export |

Alongside OCCT WASM (and optional `BIO_OCCT_NATIVE_BIN`), the clean-room Rust geometry kernel **`geom-rs`** (`0.1.0`, `MIT OR Apache-2.0`) implements NURBS evaluation/intersection, B-Rep tessellation, and solid/curve operators across **6 implemented crates** (`geom-core`, `geom-nurbs`, `geom-mesh`, `geom-sidecar`, `geom-ops`, `geom-adv`; plus 3 shell crates `geom-brep`, `geom-kernel`, `geom-wasm`), consuming `3dm-sidecar` NDJSON with **1,097** workspace tests and a **200**-case kernel corpus (**198 pass / 2 na / 0 fail**).

> [!TIP]
> BiO follows **WASM-first, Native-on-demand (ADR-0054)**: zero native binaries are required out of the box, while optional `bio-occt-sidecar` and `tools/3dm-sidecar` unlock native throughput and large-`.3dm` streaming.
