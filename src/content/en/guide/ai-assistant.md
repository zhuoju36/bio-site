---
title: AI Assistant & Safety Boundaries
description: How BiO's native AI assistant works with proposal confirmation, shared undo history, and deterministic discipline
order: 5
updated: "2026-12-01"
---

# AI Assistant & Safety Boundaries

BiO treats AI as a first-class collaborator inside the workbench while enforcing strict engineering guardrails: **AI cannot silently mutate your model or invent solver numbers.**

## 1. Proposal → Confirmation → Execution

Every AI tool belongs to one of three explicit impact levels:

| Impact Level | Behavior | Examples |
|---|---|---|
| **`read`** | Executes immediately and returns ground-truth model/result data | Inspect members, query reactions, list loads |
| **`reversible`** | **Produces a proposal card; requires user confirmation before applying** | Add members, translate joints, apply span loads |
| **`irreversible`** | Requires explicit user confirmation; never overwrites silently | Export files, clear persisted results |

> [!TIP]
> Confirmed `reversible` AI edits share the **exact same `Ctrl+Z` / `Ctrl+Y` command stack** as manual UI edits. Press `Ctrl+Z` once to revert an entire AI action cleanly.

## 2. Discipline Rule Packs & Tool Coverage

- **192 Registered Tools**: Spanning structural modeling, loads & combinations, solver result inspection, steel design preferences/results, 3D NURBS surfaces & polysurfaces, mesh booleans / QuadRemesh, and client-side SDF trees.
- **Profile-Scoped AI Rule Packs**: Based on the active workbench profile, BiO injects the `common` pack plus the matching discipline pack (`struct` / `arch` / `modeling` / `cad`) into the system prompt with hot-reload caching and character budgets, without ever bypassing server-side tool or document guards.

## 3. Deterministic Discipline & Explicit Failure

- **Lock & Solver Guards**: When a model is locked or a solve is running, the server gateway rejects all mutating AI tool calls.
- **Engineer-Triggered Engineering Runs**: Solver runs (`struct.run`) and steel design checks remain manual UI/command triggers so AI never runs or invents unchecked calculations autonomously.
- **Profile-Aware Capabilities**: AI sees only the tools registered by plugins active in the current profile. Asking for finite element solving inside a `cad-only` workbench produces an explicit missing-capability message rather than fabricated numbers.
- **Solver Provenance**: Any quantitative engineering claim must originate from deterministic solvers and remains subject to licensed engineer review.

## 3. Privacy & API Keys

BiO includes **zero built-in telemetry**. Only when you configure an LLM provider in Settings and submit a prompt are your query and compact workspace context sent to your chosen provider.
