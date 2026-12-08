---
title: Structural Analysis Workflow
description: Model frames, surfaces, cables and composites, run fem-rs (WASM & femrs --sidecar), and inspect unified D/C design clouds
order: 3
updated: "2026-12-08"
---

# Structural Analysis Workflow

BiO cleanly separates the **Engineering Model** (`member`, persistent `joint` entities, load patterns) from the derived **Analysis IR** (`node`, `element`). Editing the engineering model automatically invalidates stale solver outputs.

## 1. Modeling & Geometry Editing

- **Grids, Joints & Sketching**: Generate structural grids or snap to the active CPlane to draw frame, surface, and cable members. Persistent `joint` entities (`Document` v7+) support `join_joints` (merging coincident joints cleanly across references) and `split_joint` (detaching shared joints for zero-length links or independent local axes/supports).
- **Composite, Cable & Membrane Modeling**: `Document` v8 adds composite **SRC / CFST** sections (built from multi-material parts with a reference material) and **dual-α thermal materials**, alongside **Cable** and **Tension Membrane** (`tension-membrane`) modeling and **shell/membrane in-plane initial strain** (`setElementInitialStrain2D`).
- **Tapered Sections & Coordinates**: Select a joint to edit coordinates in one undoable transaction, or assign linear/stepped tapered frame sections (1–64 segments).
- **Color Modes & True Solid Sections**: Switch non-result views between **Default / Material / Section / Object Type / Group** coloring. In **Solid** display mode, `H`, `box`, `ring`, `circle`, `tee`, `channel`, `angle`, `zed`, composite, and custom polygon sections extrude with true profile geometry, centroid alignment, local `β` rotation, and end rigid offsets.
- **Load Preview by Category & Case**: In the **Loads** tab, independently toggle **Point / Frame / Surface** loads and filter by active load case and direction (Gravity / Global / Local) before running a solve.

## 2. Materials, Sections & Three-Layer Loads

BiO structures loading into three familiar layers:

1. **Load Patterns**: Dead, Live, Wind, Temperature (including member/material thermal `α` fallback), Prestress / Initial Strain, Support Settlement.
2. **Load Cases**: Linear static, gravity, modal, buckling, time-history, geometric nonlinear, arc-length, `P-Δ`, and linear/nonlinear staged construction (supporting `Shell4`, `Link`, nodal springs, and linear MPC / rigid diaphragms).
3. **Load Combinations**: Factored linear combinations across solved cases.

> [!NOTE]
> Support restraints, end releases, local `β` angles, sections, and load assignments run through the **Assign** tab while keeping the base Properties panel read-only—guaranteeing full `Ctrl+Z` undoability.

## 3. Solving & Inspecting Results (`fem-rs`)

Check **Validation Issues** in the bottom panel, then trigger analysis (`fem-rs` `0.1.1` on `main`, MIT, **674** passing tests):

- **WASM + Native Sidecar Execution**: Uses `@building-in-one/fem-wasm` (`0.1.0` on npm; `0.1.1` changes on upstream `fem-rs` `main`) in worker threads by default, or automatically dispatches to the multi-threaded native `femrs --sidecar` NDJSON solver (`GET /api/solver/sidecar` reports status) with transparent WASM fallback if no native binary is configured.
- **Deformed Shape**: Toggle **Show Undeformed** overlay and step/mode selectors (e.g., time-history steps or modal shapes).
- **Analytical Internal Force Diagrams**: Uniform and trapezoidal span line loads render exact quadratic/cubic moment curves with accurate zero-crossing color splits.
- **Frame Stress Contours**: Inspect axial, shear-`y`, shear-`z`, and Von Mises stresses in `MPa`.
- **Result Persistence**: Solved outputs persist as compressed gzip bundles keyed by `inputHash`, restoring immediately on project reopen.

## 4. Steel & Concrete Design Checks (Unified 0–1 D/C Clouds)

When `bio-plugin-steel-design` and `bio-plugin-concrete-design` are active in the `struct` profile, dedicated **Steel** and **Concrete** Ribbon tabs provide a **Preferences → Design Groups → Member Overrides** inheritance workflow (with per-row override inspection and reset):

- **Steel Design (`bio-plugin-steel-design`)**: Checks `Q235` / `Q355` / `Q390` / `Q420` `H`, box, and circular hollow (`ring`) frame members per GB 50017-2017 / JGJ 99 under axial-flexural combined action.
- **Concrete Design (`bio-plugin-concrete-design`)**: Computes longitudinal reinforcement (`As`), stirrup requirements (`Asv-s`), seismic detailing checks, and D/C ratios for rectangular beams and columns per GB 50010-2010 / GB 55008-2021 / GB/T 50011-2010 / JGJ 3-2010.
- **Unified 0–1 D/C Clouds & Reports**: Trigger **Run Check** to inspect station-level checks, visualize unified **0–1 D/C ratio contours** in the 3D viewport, and export **CSV / Markdown / HTML** calculation reports (stored in plugin sidecar JSON without modifying the base structural document).
- **Design Check Performance**: Lookup and caching optimizations deliver **114×** (steel) and **34.5×** (concrete) wall-clock speedups on the 10k-member × 10-combination synthetic design-station benchmark.

## 5. Import & Export

- **SAP2000 `.s2k`**: Import and export `.s2k` text models (`m` / `mm` unit support) with round-trip fidelity.
- **CSV Model & Results**: Export structured model and result tables directly from the UI or `struct.export_model` / `struct.export_results`.
- **DXF / DWG & 3D Exchange**: Supported in the corresponding 2D drafting (`cad-only`) and 3D CAD (`modeling` / `arch-scheme`) profiles.
