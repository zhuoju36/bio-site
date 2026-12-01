---
title: 3D CAD, Surfaces & Mesh Workflows
description: Interactive curves, NURBS surfaces and polysurface editing, Manifold mesh & libfive SDF modeling, 3D exchange, and optional Native OCCT Sidecar
order: 4
updated: "2026-11-30"
---

# 3D CAD, Surfaces & Mesh Workflows

Under `BIO_PROFILE=arch-scheme` (assembled by `@building-in-one/bio-bundle-arch-scheme`), BiO provides an architectural massing and 3D CAD workbench powered by **OCCT WASM + Manifold + libfive SDF + three.js**.

## 1. Interactive Curve Creation

Create curves directly in the 3D viewport or via the dockable command-line input with live preview, `Backspace` step-back, `Esc` clean cancel, and one-step `Ctrl+Z` undo:

- **Basic Primitives**: Point (`cad3d.geo.point`), Line, and continuous Polyline (`addCurve`).
- **Analytic Curves**: Circle (center + radius point), Ellipse (center + major/minor endpoints), and 3-point or center-mode Arc (`cad3d.geo.arc`).
- **Freeform Curves**: Interpolated Spline (`cad3d.geo.spline`) and explicit control-pole NURBS curve (`cad3d.geo.nurbs`).

## 2. NURBS Surfaces & Polysurfaces

- **Surface Construction**: Extrude, Revolve, Loft, Sweep, Network, and Patch, plus Trim and Sew.
- **Polysurface Face-Level Editing**: Pick face and edge sub-objects to run **Split** (by face/edge), **ExtractSrf**, **Explode**, **OffsetSrf / Shell**, and **Rebuild**, with full `editHistory` provenance tracking.
- **Explicitly Gated Operations**: Face-level `Untrim`, `FilletEdge`, and `BlendEdge` require native B-rep edge/face bindings and are **explicitly disabled** in the capability gate rather than approximated with meshes.

## 3. Mesh & Signed Distance Fields (SDF)

- **Mesh Subsystem (`bio-mesh` + `bio-mesh-manifold`)**: `manifold-3d` WASM mesh booleans (union, difference, intersection), smoothing, welding/manifold validation, `meshoptimizer` decimation, and mesh sub-object editing.
- **SDF Modeling (`bio-sdf`)**: `libfive` WASM f-rep tree construction, validation, and Dual Contouring mesh extraction.

## 4. Viewport Selection & Shortcuts

- **Window vs Crossing Marquee**: Drag left-to-right for window selection; drag right-to-left for crossing selection; click empty canvas to clear selection.
- **Precision Aids**: Dockable command line, Gumball manipulator, Osnap, and CPlane support.
- **Keyboard Delete**: Press `Delete` or `Backspace` while the viewport is focused to delete selected objects (including groups and mesh sub-objects).

## 5. 3D Format Exchange

| Format | Package | Notes |
|---|---|---|
| **STEP / IGES / BREP / STL** | `bio-solid` (`opencascade.js`) | Exact B-rep solid and tessellation I/O |
| **Rhino `.3dm`** | `bio-3dm` (`rhino3dm` WASM) | Import/export `ArchDocument` to `.3dm` |
| **glTF 2.0 / GLB** | `bio-gltf` | Lightweight Web/3D visualization exchange |
| **OBJ / STL / PLY** | `bio-mesh` | Triangle mesh import/export |

## 6. Optional Native OCCT Sidecar (K3/K4)

BiO follows **WASM-first, Native-on-demand (ADR-0054)**: zero native binaries are required out of the box. When higher native OCCT 7.9.1 throughput is needed, set `BIO_OCCT_NATIVE_BIN` to a verified `bio-occt-sidecar` binary (`@building-in-one/bio-occt-native` enforces protocol handshake, capability gates, and checksum verification).
