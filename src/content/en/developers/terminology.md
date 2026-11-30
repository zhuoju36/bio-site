---
title: Authoritative Terminology
description: Precision vocabulary distinguishing Engineering Model (joint / member) from Analysis IR (node / element)
order: 3
updated: "2026-11-30"
---

# Authoritative Terminology

Structural engineering and finite element analysis share several overloaded terms — especially when translating between English APIs and Chinese UI/documentation. All BiO contracts, code comments, and docs follow `bio/docs/terminology.md` as the single source of truth.

## Core Distinction Matrix

| Domain Layer | Code Identifier (English) | Chinese Standard | Meaning |
|---|---|---|---|
| **Engineering Model** | `joint` | **节点** | Physical connection zone where members meet (model tree, snapping, support anchors) |
| **Engineering Model** | `member` | **构件** | Engineering structural entity (`frame` / `surface` / `solid`) |
| **Analysis Model IR** | `node` | **结点** | Finite element solver point (coordinates, DOFs, displacements, reactions) |
| **Analysis Model IR** | `element` | **单元** | Discretized solver element (`frame` / `shell` / `solid` / `truss`) |
| **Spatial Index** | `SpatialNode` | **空间节点** | Tree node inside the spatial index (`L1s`), unrelated to FEM nodes |

> [!WARNING]
> Never use `node` for a physical engineering `joint`, or `joint` for an FEM solver `node` in contract APIs. In Chinese copy, **节点** (`joint`) and **结点** (`node`) represent two distinct concepts.

## Platform Terms

- **`discipline`**: Engineering specialty (Architecture, Structural, MEP, etc.).
- **`profile`**: Either a lossy projection from a discipline model to IFC, or a workbench plugin assembly recipe (`struct`, `cad-only`, `arch-scheme`).
- **`manifest`**: Declarative metadata (`PluginManifest`) describing plugin identity, compatibility, and dependencies.
- **`trustLevel`**: `official` | `partner` | `community` | `experimental` — reflects verification rigor rather than commercial status.
