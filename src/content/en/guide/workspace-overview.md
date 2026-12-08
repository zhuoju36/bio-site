---
title: Workspace & UI Overview
description: Navigate the 3-column workbench, unified 3D viewport and CommandDock, Ribbon tabs, compact Settings, and plugin catalog
order: 2
updated: "2026-12-08"
---

# Workspace & UI Overview

BiO replaces cluttered modal popups with a crisp, high-density engineering interface (supporting dark and light themes). Panel widths, collapsed states, and right-stack split heights persist locally in the browser.

## Five-Zone Layout

1. **Top Ribbon**: Profile-specific command tabs (e.g., **File / Model / Define / Load / Analysis / Results / View / Tools** in `struct`, **Draw / Manage** in `cad-only`, **BIM View** in `bim`). Plugins contribute commands to slots; disabled buttons always display a `disabledReason` tooltip explaining why and how to unlock.
2. **Left Column (Model Tree & Files, default 248px)**: Displays the engineering model tree, storeys/groups, linked IFC trees (`bim`), and the workspace file browser. Toggle with `F9`.
3. **Center Column (Viewport + CommandDock + Bottom Panel)**:
   - **Unified 3D Viewport (`@building-in-one/bio-viewport`, workspace package on `main`, not yet published to npm)**: Shared `three.js` viewport host serving `struct`, `modeling`, `arch-scheme`, and `bim` via `SceneProvider` contracts. Supports wireframe/shaded/solid section modes, top-left 3D axes gizmo, window/crossing marquee selection, Gumball/Osnap, and `Delete`/`Backspace` selection removal.
   - **Unified CommandDock (`@building-in-one/bio-command`, workspace package on `main`, not yet published to npm)**: Pure-TypeScript command registry, parser, autocomplete, history, and session state machine driving the dockable command bar (including 2D CAD commands in `cad-only`).
   - **Bottom Panel (default 148px)**: **Results Table / Validation Issues / Messages** (and clash/collision diagnostics in `bim`). Toggle with `F11`.
4. **Right Column (Stacked Properties / Results, default 312px)**:
   - **Properties Panel**: Three read-only semantic tabs (**Geometry / Physical / Loads**). Multi-selection intersects shared fields and shows "Multiple" where values differ; modifications go through Ribbon **Assign** commands (or inline property editors where explicitly enabled) so every confirmation maps to one undoable command.
   - **Selected Results Panel**: Shows local 6-component end forces or nodal displacements/reactions when a single member or joint is selected. Toggle the right column with `F10`.
5. **AI Bar & Status Bar**:
   - **AI Bar (38px)**: Persistent entry showing selection count, active units (`m·kN`), and quick access to the AI assistant & Python sandbox panel.
   - **Status Bar (26px)**: Displays unit conventions (`Units: m · kN`), model lock state, solver backend status, and background task progress.

## Profile Highlights (`cad-only` & `bim`)

- **2D Drafting (`cad-only`)**: Backed by `@building-in-one/draft-wasm` (`0.1.0` on npm; `0.1.1` changes on upstream `draft-rs` `main`, providing `draft-io` / `draft-geom`), featuring click-click box selection with crosshair/pickbox cursor, inline layer/block/text-style/dimension-style managers, real aligned text & multi-line **MTEXT**, and optional `draft-sidecar` streaming for large DWG files.
- **BIM / IFC Viewing (`bim`)**: Combines `bio-plugin-ifc` (Node-side `web-ifc`) and `bio-plugin-bim` (`SceneProvider`) to open multi-file linked IFC projects, inspect property sets, and run the MVP collision check—while strictly treating IFC as a read-only exchange view rather than a master editable model.

## Compact Settings, Plugin Catalog & Self-Update

Open **Settings** to configure display, AI providers, Python sandbox runtime (`Pyodide 0.27.5`), and plugin lifecycle:

- **Plugin Management**: Inspect active plugins (`name`, `id`, `trustLevel`, and `requires`) per profile. Disabling a dependency prompts for confirmation and cascades cleanly; disabled sets persist per profile ID.
- **Plugin Catalog & External Plugins**: Browse/search the in-app plugin catalog or manage external packages in `~/.bio/plugins` via `bio plugin` CLI commands (`list` / `install` / `update` / `remove`, implemented on `main`).
- **Online Self-Update**: Check for updates and roll back cleanly via `@building-in-one/bio-updater` snapshots.

> [!TIP]
> Press `F9`, `F10`, or `F11` to quickly collapse the left, right, or bottom panel and maximize the viewport on smaller displays.
