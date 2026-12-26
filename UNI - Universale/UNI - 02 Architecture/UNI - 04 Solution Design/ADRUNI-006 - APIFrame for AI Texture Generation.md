---
id: "ADRUNI-006"
title: "APIFrame for AI Texture Generation"
type: architecture-decision-record
status: Proposed
version: "0.1"
owner: "TBD"
deciders: ["TBD"]
date: "2026-11-29"
supersedes: "none"
sources: ["CSAUNI-001", "D-006", "CODE-universale@68e6d73"]
related: ["ISUNI-004"]
---

# ADRUNI-006 - APIFrame for AI Texture Generation

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Retrospective record of a choice found in the code; to be confirmed | CSAUNI-001, CODE-universale@68e6d73 |

> [!NOTE]
> Retrospective record. The code shows what was chosen, not why: drivers and deciders are [TBC] until confirmed (D-006).

## 1. Context

The landing page promises customisation with generative AI. The designer generates seamless textures with Midjourney through APIFrame: the backend passes prompts and status calls on, and imports the resulting images as textures ([ISUNI-004](ISUNI-004%20-%20APIFrame%20Midjourney%20API.md)). In the code since 2026-01-30; not on `main`.

## 2. Decision Drivers

- [TBC] - not recorded in the code or history.

## 3. Options Considered

| Option | Description | Pros | Cons |
|---|---|---|---|
| 1 | Midjourney through APIFrame - implemented | Seamless textures with the `--tile` suffix | Supplier dependency (DEP-004); terms for commercial print use [TBC] (Q-014) |
| 2 | Not recorded [TBC] | - | - |

## 4. Decision

> [!IMPORTANT]
> **Chosen option:** 1, APIFrame - as implemented; the rationale is [TBC].

## 5. Consequences

| Type | Consequence |
|---|---|
| Positive | AI textures without own models or GPUs |
| Negative | No sign-in, quota or prompt filter: anyone can use the account's credit, and images may show real people, brands or protected works (I-002, R-001) |
| Follow-up | Confirm the content rules and licence (Q-014); add limits per user once authentication exists (A-003) |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| D-006 | Decision Register | [Decision Register](../../UNI%20-%2001%20Business/UNI%20-%2000%20Registers/Decision%20Register.md) |
