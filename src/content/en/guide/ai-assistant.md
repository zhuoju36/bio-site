---
title: AI Assistant & Safety Boundaries
description: How BiO's native AI assistant works with proposal confirmation, shared undo history, and deterministic discipline
order: 5
updated: "2026-11-30"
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

## 2. Deterministic Discipline & Explicit Failure

- **Lock & Solver Guards**: When a model is locked or a solve is running, the server gateway rejects all mutating AI tool calls.
- **Profile-Aware Capabilities**: AI sees only the tools registered by plugins active in the current profile. Asking for finite element solving inside a `cad-only` workbench produces an explicit missing-capability message rather than fabricated numbers.
- **Solver Provenance**: Any quantitative engineering claim must originate from deterministic solvers and remains subject to licensed engineer review.

## 3. Privacy & API Keys

BiO includes **zero built-in telemetry**. Only when you configure an LLM provider in Settings and submit a prompt are your query and compact workspace context sent to your chosen provider.
