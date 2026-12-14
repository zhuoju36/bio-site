---
title: AI Assistant & Safety Boundaries
description: How BiO's 305+2 tool AI assistant works with policy gates, Pyodide Python sandbox, KV-Cache hygiene, and turn-level undo
order: 5
updated: "2026-12-14"
---

# AI Assistant & Safety Boundaries

BiO treats AI as a first-class collaborator inside the workbench while enforcing strict engineering guardrails: **AI cannot silently mutate your model without undo coverage or invent solver numbers.**

## 1. Policy Gate: Auto-Apply + Undo Audit

Every AI tool call passes through a strict client/server boundary:

| Policy Class | Behavior | Examples |
|---|---|---|
| **`read`** | Executes immediately and returns ground-truth model/result data | Inspect members, query reactions, list loads, `python.run_analysis` |
| **Document `write`** | Document-layer reversible edits **auto-apply**, audited to add `+1` entry on the real document undo stack per call | Add members, move joints, apply span loads, create surfaces, `python.run_batch_ops` |
| **`reject`** | Blocked unconditionally with actionable errors back to the model | File export/save, arbitrary host scripts, result deletion, non-document writes |

> [!TIP]
> AI document edits share the **exact same `Ctrl+Z` / `Ctrl+Y` command stack** as manual UI edits. Turn summaries report changed object counts along with a **one-click "Undo Turn"** bar (verifying history depth before reverting multi-step turns cleanly). For multi-step workflows, use `/plan` to generate a read-only plan for review and approval first.

## 2. 305 Registered Tools Across 20 Topics + Python Sandbox

- **305 Registered Tools (20 Topics)**: Spanning structural modeling (`joint`/`member`, composites, cables/membranes), loads & combinations, response spectra & units, solver result inspection, steel & concrete design preferences/results, 2D DXF drafting, 3D typed curves/NURBS/polysurfaces/blocks/groups, mesh booleans/QuadRemesh, client-side SDF trees, and architectural scheme add-on tooling (**`sunlight.*`**, **`site.*`**, **`metrics.*`**, and **`arch_mass.*`**).
- **Pyodide `0.27.5` Python Sandbox (`@building-in-one/bio-plugin-python-sandbox`)**: Provides **2** optional sandbox tools (`python.run_analysis` as `read`, and `python.run_batch_ops` as `reversible` via `bio.emit()`):
  - Runs inside an isolated Node `worker_threads` Pyodide `0.27.5` WASM environment with **no host filesystem access, no network access, hard timeouts, and memory limits**.
  - On-demand **SSE runtime downloader** with strict **SHA-256 checksum verification** (cached under `~/.bio/runtime/pyodide/` or `BIO_PYODIDE_DIR`).
  - Batch modeling/analysis proposals emitted via `bio.emit()` pass through `document-policy` validation and commit as **one atomic undoable transaction**—never bypassing solver provenance or undo accounting.
  - Includes a workbench Python Sandbox panel and policy toggle in Settings.
- **Profile-Scoped AI Rule Packs**: Based on the active workbench profile (`struct` / `arch` / `modeling` / `cad`), BiO injects the `common` pack plus the matching discipline pack into the system prompt with hot-reload caching and character budgets, without bypassing server-side tool or document guards.

## 3. Context Hygiene, KV-Cache & `/compact`

- **Prefix Caching & Injection Isolation**: Static rules and discipline instructions remain frozen at the leading `system` prefix, while dynamic workspace summaries and tool catalogs travel inside an `<untrusted_context>` block ahead of the active user turn.
- **Token Budgets & `/compact`**: Oversized tool JSON responses are pruned into valid structured previews, and the panel surfaces real upstream prompt tokens and KV-Cache hit rates. Run `/compact` anytime to summarize older turns (with automatic entity-preserving deterministic fallback offline).

## 4. Deterministic Discipline & Explicit Failure

- **Lock & Solver Guards**: When a model is locked or a solve is running, the server gateway rejects all mutating AI tool calls.
- **Engineer-Triggered Engineering Runs**: Solver runs (`struct.run`) and steel/concrete code-check runs remain manual UI/command triggers so AI never runs or invents unchecked calculations autonomously.
- **Profile-Aware Capabilities**: AI sees only the tools registered by plugins active in the current profile. Asking for finite element solving inside a `cad-only` or `bim` workbench produces an explicit missing-capability message rather than fabricated numbers.
- **Solver Provenance**: Any quantitative engineering claim must originate from deterministic engines (`femrs`, design code plugins, and architectural evaluation engines); Python sandbox outputs and scripts remain subject to licensed engineer review.

## 5. Privacy & API Keys

BiO includes **zero built-in telemetry**. Only when you configure an LLM provider in Settings and submit a prompt are your query and compact workspace context sent to your chosen provider.
