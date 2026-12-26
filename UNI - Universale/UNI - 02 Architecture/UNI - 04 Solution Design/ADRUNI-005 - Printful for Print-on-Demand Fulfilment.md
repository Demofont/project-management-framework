---
id: "ADRUNI-005"
title: "Printful for Print-on-Demand Fulfilment"
type: architecture-decision-record
status: Proposed
version: "0.1"
owner: "TBD"
deciders: ["TBD"]
date: "2026-11-29"
supersedes: "none"
sources: ["CSAUNI-001", "D-005", "CODE-universale@68e6d73"]
related: ["ISUNI-003"]
---

# ADRUNI-005 - Printful for Print-on-Demand Fulfilment

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Retrospective record of a choice found in the code; to be confirmed | CSAUNI-001, CODE-universale@68e6d73 |

> [!NOTE]
> Retrospective record. The code shows what was chosen, not why: drivers and deciders are [TBC] until confirmed (D-005).

## 1. Context

The landing page promises garments "made on demand". The backend has a client for the Printful API - catalogue, store products, orders and print files - in the code since 2025-04-26 ([ISUNI-003](ISUNI-003%20-%20Printful%20API.md)). No screen uses it, there is no checkout or payment, and products are not mapped to Printful variants.

## 2. Decision Drivers

- [TBC] - not recorded in the code or history.

## 3. Options Considered

| Option | Description | Pros | Cons |
|---|---|---|---|
| 1 | Printful API - implemented as a client | Production and shipping by the supplier; no stock | Supplier dependency (DEP-003); the order flow is not built |
| 2 | Not recorded [TBC] | - | - |

## 4. Decision

> [!IMPORTANT]
> **Chosen option:** 1, Printful - as implemented; the rationale and the order flow are [TBC] (Q-005).

## 5. Consequences

| Type | Consequence |
|---|---|
| Positive | The API client exists for catalogue, orders and files |
| Negative | Anyone can create orders through the public API (I-002); print area and variant are placeholders (I-016) |
| Follow-up | Define checkout, payment and the Printful order flow (Q-005) |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| D-005 | Decision Register | [Decision Register](../../UNI%20-%2001%20Business/UNI%20-%2000%20Registers/Decision%20Register.md) |
