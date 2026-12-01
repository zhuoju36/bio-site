---
title: AI Assistant & Safety Boundaries
description: How BiO's native AI assistant works with policy boundaries, KV-Cache context hygiene, and turn-level undo
order: 5
updated: "2026-12-02"
---

# AI Assistant & Safety Boundaries

BiO treats AI as a first-class collaborator inside the workbench while enforcing strict engineering guardrails: **AI cannot silently mutate your model without undo coverage or invent solver numbers.**

## 1. Policy Gate: Auto-Apply + Undo Audit

Every AI tool call passes through a strict client/server boundary:

| Policy Class | Behavior | Examples |
|---|---|---|
| **`read`** | Executes immediately and returns ground-truth model/result data | Inspect members, query reactions, list loads |
| **Document `write`** | Document-layer reversible edits **auto-apply**, audited to add `+1` entry on the real document undo stack per call | Add members, translate joints, apply span loads, create surfaces |
| **`reject`** | Blocked unconditionally with actionable errors back to the model | File export/save, arbitrary scripts, result deletion, non-document writes |

> [!TIP]
> AI document edits share the **exact same `Ctrl+Z` / `Ctrl+Y` command stack** as manual UI edits. Turn summaries report changed object counts along with a **one-click "Undo Turn"** bar (verifying history depth before reverting multi-step turns cleanly). For multi-step workflows, use `/plan` to generate a read-only plan for review and approval first.

## 2. Discipline Rule Packs & 254 Registered Tools

- **254 Registered Tools**: Spanning structural modeling, loads & combinations, response spectra & units, solver result inspection, steel design preferences/results, 2D DXF drafting, 3D NURBS surfaces & polysurfaces, mesh booleans / QuadRemesh, and client-side SDF trees.
- **Profile-Scoped AI Rule Packs**: Based on the active workbench profile, BiO injects the `common` pack plus the matching discipline pack (`struct` / `arch` / `modeling` / `cad`) into the system prompt with hot-reload caching and character budgets, without ever bypassing server-side tool or document guards.

## 3. Context Hygiene, KV-Cache & `/compact`

- **Prefix Caching & Injection Isolation**: Static rules and discipline instructions remain frozen at the leading `system` prefix, while dynamic workspace summaries and tool catalogs travel inside an `<untrusted_context>` block ahead of the active user turn.
- **Token Budgets & `/compact`**: Oversized tool JSON responses are pruned into valid structured previews, and the panel surfaces real upstream prompt tokens and KV-Cache hit rates. Run `/compact` anytime to summarize older turns (with automatic entity-preserving deterministic fallback offline).

## 4. Deterministic Discipline & Explicit Failure

- **Lock & Solver Guards**: When a model is locked or a solve is running, the server gateway rejects all mutating AI tool calls.
- **Engineer-Triggered Engineering Runs**: Solver runs (`struct.run`) and steel design checks remain manual UI/command triggers so AI never runs or invents unchecked calculations autonomously.
- **Profile-Aware Capabilities**: AI sees only the tools registered by plugins active in the current profile. Asking for finite element solving inside a `cad-only` workbench produces an explicit missing-capability message rather than fabricated numbers.
- **Solver Provenance**: Any quantitative engineering claim must originate from deterministic solvers and remains subject to licensed engineer review.

## 5. Privacy & API Keys

BiO includes **zero built-in telemetry**. Only when you configure an LLM provider in Settings and submit a prompt are your query and compact workspace context sent to your chosen provider.
