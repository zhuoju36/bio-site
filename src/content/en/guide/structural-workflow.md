---
title: Structural Analysis Workflow
description: Create frames and surfaces, assign sections and load combinations, run femrs, and inspect analytical diagrams
order: 3
updated: "2026-12-01"
---

# Structural Analysis Workflow

BiO cleanly separates the **Engineering Model** (`member`, `joint`, load patterns) from the derived **Analysis IR** (`node`, `element`). Editing the engineering model automatically invalidates stale solver outputs.

## 1. Modeling & Geometry Editing

- **Grids & Sketching**: Generate structural grids or snap to the active CPlane to draw frame and surface members.
- **Coordinates & Tapered Sections**: Select a derived node to run **Assign → Joint → Coordinates…** (moving its entire coordinate cluster in one undoable transaction), or assign linear/stepped tapered frame sections (1–64 segments).
- **Color Modes & True Solid Sections**: Switch non-result views between **Default / Material / Section / Object Type / Group** coloring. In **Solid** display mode, `H`, `box`, `ring`, `circle`, `tee`, `channel`, `angle`, `zed`, and custom polygon sections extrude with true profile geometry, centroid alignment, local `beta` rotation, and end rigid offsets.
- **Load Preview by Category & Case**: In the **Loads** tab, independently toggle **Point / Frame / Surface** loads and filter by active load case and direction (Gravity / Global / Local) even before running a solve.

## 2. Materials, Sections & Three-Layer Loads

BiO structures loading into three familiar layers:

1. **Load Patterns**: Dead, Live, Wind, Temperature, Prestress, Support Settlement.
2. **Load Cases**: Linear static, gravity, modal, buckling, time-history, geometric nonlinear, arc-length, and linear/nonlinear staged construction.
3. **Load Combinations**: Factored linear combinations across solved cases.

> [!NOTE]
> All support restraints, end releases, local $\beta$ angles, sections, and load assignments run through the **Assign** tab while keeping the Properties panel read-only—guaranteeing full `Ctrl+Z` undoability.

## 3. Solving & Inspecting Results

Check **Validation Issues** in the bottom panel, then run analysis (async Worker execution keeps the UI responsive):

- **Deformed Shape**: Toggle **Show Undeformed** overlay and step/mode selectors (e.g. 501 time-history steps or 6 modal shapes).
- **Analytical Internal Force Diagrams**: Uniform and trapezoidal span line loads render exact quadratic/cubic moment curves with accurate zero-crossing color splits.
- **Frame Stress Contours**: Inspect axial, shear-$y$, shear-$z$, and Von Mises stresses in `MPa`.
- **Result Persistence**: Solved outputs persist as compressed gzip+v8 bundles keyed by `inputHash`, restoring immediately on project reopen.

## 4. Steel Design Checks (GB 50017-2017)

When `bio-plugin-steel-design` is active, the **Steel Design** Ribbon tab provides a **Preferences → Design Groups → Member Overrides** inheritance workflow (with per-row override inspection and reset):

- **Strength & Stability Checks**: Checks `Q235` / `Q355` / `Q390` / `Q420` `H`, box, and circular hollow (`ring`) frame members under axial-flexural combined action per GB 50017-2017; unsupported members or combinations are explicitly marked skipped with reasons.
- **Design Dialog, D/C Contours & Reports**: Trigger **Run Check** to inspect station-level checks, visualize 3D **D/C ratio contours**, and export **CSV / Markdown / HTML** calculation reports (stored in plugin sidecar JSON without modifying the base structural document).

## 5. Import & Export

- **SAP2000 `.s2k`**: Import and export `.s2k` text models (`m` / `mm` unit support) with full round-trip fidelity.
- **DXF & STEP**: Supported in the corresponding 2D drafting (`cad-only`) and 3D CAD (`arch-scheme`) profiles.
