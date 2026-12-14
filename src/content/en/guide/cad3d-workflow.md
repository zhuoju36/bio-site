---
title: 3D CAD, Architecture & Mesh Workflows
description: Use guided Rhino-style commands, CPlanes, measurements & dimensions, NURBS/B-Rep, architectural add-ons, and Mesh/SDF in modeling or arch-scheme
order: 4
updated: "2026-12-14"
---

# 3D CAD, Architecture & Mesh Workflows

Under the default **`modeling`** profile or the **`arch-scheme`** architectural workbench, BiO provides an interactive 3D CAD and spatial design environment powered by **OCCT WASM + Manifold + libfive SDF + three.js**, sharing the unified `@building-in-one/bio-viewport` host and optional native geometry sidecars.

## 1. Rhino-Style Command Prompts, CPlanes & Dimensions

Create and edit geometry interactively in the viewport or via the dockable **CommandDock** with step-by-step guided prompts, live previews, `Backspace` step-back, `Esc` clean cancel, and single-step `Ctrl+Z` undo:

- **Step-by-Step Guided Input**: Commands prompt sequentially for base points, directions, lengths, radii, or options—mirroring familiar desktop 3D CAD muscle memory.
- **Workplanes (CPlane)**: Switch across world XY/XZ/YZ presets, align custom 3-point/normal workplanes, and pair with Osnap object snaps for exact picking.
- **Measurement & Dimensioning**: Measure **distance, angle, area, and volume**, and place persistent **linear, aligned, angular, and radial** dimensions plus leader callouts.

## 2. Typed Curves, NURBS Surfaces & Polysurfaces

- **Precision Curves & Controls**: Distinct representations for **Line**, **Circle**, **Arc**, **Polyline**, **PolyCurve**, and **NURBS Curve** preserving parameterization across `.3dm` round-trips, with analytical length evaluation, split/trim/join/offset, and control-point visualization.
- **Surface Construction**: Extrude, Revolve, Loft, Sweep, Network, and Patch, plus Trim, document-level untrim, and Sew.
- **Polysurface Sub-Object Editing**: Pick face and edge sub-objects to run **Split** (by face/edge), **ExtractSrf**, **Explode**, **OffsetSrf / Shell**, and **Rebuild** with provenance history.
- **Native OCCT B-Rep Extensions (optional Sidecar)**: Connecting `bio-occt-sidecar` unlocks **FilletEdge**, variable-radius / G1·G2 **BlendEdge**, **BlendSrf**, exact G0/G1/G2 **MatchSrf** control-net boundary matching, and single-face B-Rep **Untrim**. Without a native handshake, these commands remain explicitly disabled rather than approximated with meshes.

## 3. Architectural Scheme Add-ons (`arch-scheme`)

Beyond conceptual 3D massing, storey elevations, reusable blocks, groups, and selection sets, `arch-scheme` supports four modular architectural add-ons:

1. **Site Planning (`bio-plugin-site`)**: Manage city latitude/longitude, true-north compass orientation, site boundary, 4-side setbacks, height limit envelopes, and surrounding terrain/occluders.
2. **Building Massing & Floor Slicing (`bio-plugin-arch-mass`)**: Tag 3D volumes as architectural buildings (program, FAR applicability, WWR), maintain storey elevation schedules and orthogonal grids, and slice closed meshes horizontally to compute exact **per-floor area** and **shape factor**.
3. **Sunlight Analysis (`bio-plugin-sunlight`)**: Simulate **GB 50180-2018 (4.0.9)** solar duration using 3D triangle-mesh BVH shadow rays over target building faces/samplers, visualize solar duration contours, and export Markdown / CSV reports.
4. **Architectural Metrics (`bio-plugin-metrics`)**: Compute gross floor area, countable area, footprint, building density, FAR, and height limit compliance in real time, and capture design snapshots for multi-scheme comparison.

## 4. Mesh & Signed Distance Fields (SDF)

- **Mesh Subsystem (`bio-mesh` + `bio-mesh-manifold`)**: `manifold-3d` WASM mesh booleans (union, difference, intersection), smoothing, welding/manifold validation, `meshoptimizer` decimation, mesh sub-object editing, and **QuadRemesh** (`targetEdgeLength` with optional quad topology metadata and quality reports).
- **SDF Modeling (`bio-sdf`)**: `libfive` WASM f-rep tree construction, validation, and Dual Contouring mesh extraction.

## 5. Viewport Selection & Format Exchange

- **Window vs Crossing Marquee**: Drag left-to-right for window selection; drag right-to-left for crossing selection; click empty canvas to clear selection; press `Delete` or `Backspace` while focused to delete selected objects (including block instances, groups, and mesh sub-objects).
- **3D Format Exchange**: Supports **STEP / IGES / BREP** (`bio-solid`), **Rhino `.3dm`** (`bio-3dm` and native `tools/3dm-sidecar` preserving parameterization, blocks/groups, and `userStrings`), **glTF 2.0 / GLB** (`bio-gltf`), and **OBJ / STL / PLY** (`bio-mesh`), complemented by the clean-room Rust geometry kernel `geom-rs`.
