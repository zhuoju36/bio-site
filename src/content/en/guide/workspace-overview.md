---
title: Workspace & UI Overview
description: Navigate the 3-column workbench, Ribbon tabs, bottom result tables, AI bar, and plugin management
order: 2
updated: "2026-11-30"
---

# Workspace & UI Overview

BiO replaces cluttered modal popups with a crisp, high-density dark engineering interface. Panel widths, collapsed states, and right-stack split heights persist locally in the browser.

## Five-Zone Layout

1. **Top Ribbon**: Fixed tab order — **File / Model / Define / Load / Analysis / Results / View / Tools**. Plugins contribute commands to slots; disabled buttons always provide a `disabledReason` tooltip explaining why and how to unlock.
2. **Left Column (Model Tree & Files, default 248px)**: Displays the engineering model tree, storeys/groups, and workspace file browser. Toggle with `F9`.
3. **Center Column (3D Viewport + Bottom Panel)**:
   - **3D Viewport**: High-performance wireframe/point-line rendering by default (1 draw call per member), independent frame & surface display modes (Wireframe / Shaded / Hidden), top-left 3D axes gizmo, window/crossing marquee selection, Gumball/Osnap, dockable command line (`bio-ui` Dock), and `Delete`/`Backspace` selection removal.
   - **Bottom Panel (default 148px)**: Fixed three tabs — **Results Table / Validation Issues / Messages**. Toggle with `F11`.
4. **Right Column (Stacked Properties / Results, default 312px)**:
   - **Properties Panel**: Three read-only semantic tabs (**Geometry / Physical / Loads**). Multi-selection intersects shared fields and shows "Multiple" where values differ; modifications go through Ribbon **Assign** commands so every confirmation maps to one undoable command.
   - **Selected Results Panel**: Shows local 6-component end forces or nodal displacements/reactions when exactly one member or joint is selected.
5. **AI Bar & Status Bar**:
   - **AI Bar (38px)**: Persistent entry showing selection count and active units (`m·kN`).
   - **Status Bar (26px)**: Displays persistent unit conventions (`Units: m · kN`), lock state, and background progress.

## Settings & Plugin Management

Open **Settings → Plugin Management** to inspect active plugins (`name`, `id`, `trustLevel`, and `requires`) for the current profile:

- Disabling a dependency prompts for confirmation and cascades cleanly to dependent plugins;
- Disabled plugin sets persist per profile ID so switching disciplines never leaks settings;
- At least one enabled plugin is always enforced.

> [!TIP]
> Press `F9`, `F10`, or `F11` to quickly collapse the left, right, or bottom panel and maximize the 3D viewport on smaller displays.
