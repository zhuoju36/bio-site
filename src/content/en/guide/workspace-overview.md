---
title: Workspace & UI Overview
description: Navigate the 3-column workbench, unified 3D viewport and CommandDock, Ribbon tabs, compact Settings, and plugin management
order: 2
updated: "2026-12-14"
---

# Workspace & UI Overview

BiO replaces cluttered modal popups with a crisp, high-density engineering interface supporting dark and light themes. Panel widths, collapsed states, and right-stack split heights persist locally in your browser.

## Five-Zone Layout

1. **Top Ribbon**: Profile- and plugin-driven tabs (e.g., **File / Model / Define / Load / Analysis / Results / View / Steel / Concrete / Tools** in `struct`, **Draw / Manage** in `cad-only`, optional **Sunlight / Site / Metrics / Massing** tabs in `arch-scheme`, **BIM View** in `bim`). Disabled commands always surface a `disabledReason` tooltip explaining why and how to unlock them.
2. **Left Column (Model Tree & Files, default 248px)**: Keyboard-navigable (`Enter`/`Space`/`Delete`) model tree, storeys/groups, linked IFC trees (`bim`), and the workspace file explorer. Toggle with `F9`.
3. **Center Column (Viewport + CommandDock + Bottom Panel)**:
   - **Unified 3D Viewport (`@building-in-one/bio-viewport`)**: Shared `three.js` host serving `struct`, `modeling`, `arch-scheme`, and `bim` via `SceneProvider` contracts. Supports wireframe/shaded/solid section modes, top-left 3D axes gizmo, window/crossing marquee selection, CPlane workplanes, Gumball/Osnap, and `Delete`/`Backspace` removal.
   - **Unified CommandDock (`@building-in-one/bio-command`)**: Autocomplete, history, and step-by-step interactive prompting for Rhino-style 3D commands (`modeling` / `arch-scheme`) and AutoCAD-style 2D drafting commands (`cad-only`).
   - **Bottom Panel (default 148px)**: **Results Table / Validation Issues / Messages** (and clash/clearance diagnostics in `bim`). Toggle with `F11`.
4. **Right Column (Stacked Properties / Results, default 312px)**:
   - **Properties Panel**: Three read-only semantic tabs (**Geometry / Physical / Loads**). Multi-selection intersects shared fields and shows "Multiple" where values differ; edits run through controlled Ribbon actions so each confirmation maps to one undoable command.
   - **Selected Results Panel**: Displays 6-component end forces or nodal displacements/reactions when a single member or joint is selected. Toggle with `F10`.
5. **AI Bar & Status Bar**:
   - **AI Bar (38px)**: Shows selection count, active unit preset, and quick triggers for the AI assistant and Python sandbox panel.
   - **Status Bar (26px)**: Displays active units (configurable in Settings), model lock state, solver backend status, and background task progress.

## Discipline Highlights (`cad-only`, `arch-scheme` & `bim`)

- **2D Drafting (`cad-only`)**: Backed by `@building-in-one/draft-wasm`, featuring crosshair/pickbox selection, AutoCAD-style step-by-step command prompts (`@dx,dy` & polar coordinates), inline layer/block/text/dimension style managers, aligned text & multi-line **MTEXT**, and optional `draft-sidecar` streaming for large DWG files.
- **Architectural Scheme & Add-ons (`arch-scheme`)**: Combines conceptual 3D massing with modular add-ons for **GB 50180 Sunlight Analysis**, **Site Planning**, **Architectural Metrics Comparison**, and **Building Massing / Floor Slicing**.
- **BIM / IFC Viewing (`bim`)**: Loads multi-file linked IFC projects with alignment transforms, property inspection, and cross-link clash/clearance diagnostics while strictly treating IFC as a read-only exchange view.

## Compact Settings, Plugin Catalog & Self-Update

Open **Settings** to configure display options, unit presets, AI providers, the Python sandbox runtime (`Pyodide 0.27.5`), and plugin lifecycles:

- **Plugin Management**: Inspect active plugins (`name`, `id`, `trustLevel`, and `requires`) per profile. Disabling a prerequisite prompts for confirmation and cascades cleanly; disabled sets persist per profile ID.
- **Plugin Catalog & External Plugins**: Browse and search the in-app plugin catalog, or manage external packages in `~/.bio/plugins` via `bio plugin` CLI commands (`list` / `install` / `update` / `remove`).
- **Online Self-Update**: Check for updates and roll back cleanly via `@building-in-one/bio-updater`.

> [!TIP]
> Press `F9`, `F10`, or `F11` to quickly collapse the left, right, or bottom panel and maximize the viewport on smaller displays.
