---
id: "ADRUNI-001"
title: "MongoDB Atlas as Operational Database"
type: architecture-decision-record
status: Proposed
version: "0.1"
owner: "TBD"
deciders: ["TBD"]
date: "2026-11-29"
supersedes: "none"
sources: ["CSAUNI-001", "D-001", "CODE-universale@68e6d73"]
related: ["AVUNI-004"]
---

# ADRUNI-001 - MongoDB Atlas as Operational Database

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Retrospective record of a choice found in the code; to be confirmed | CSAUNI-001, CODE-universale@68e6d73 |

> [!NOTE]
> Retrospective record. The code shows what was chosen, not why: drivers and deciders are [TBC] until confirmed (D-001).

## 1. Context

The backend keeps categories, products, mesh configurations, model placements and subscriptions as MongoDB documents through Mongoose 8, in a MongoDB Atlas cluster reached with a `mongodb+srv` connection string from pipeline secrets. MongoDB has been in the code since 2025-03-29 and Mongoose since 2025-04-01. Assets are not in the database ([ADRUNI-003](ADRUNI-003%20-%20File-Based%20Asset%20Storage%20With%20JSON%20Metadata.md)).

## 2. Decision Drivers

- [TBC] - not recorded in the code or history.

## 3. Options Considered

Options evidenced in the repository:

| Option | Description | Pros | Cons |
|---|---|---|---|
| 1 | MongoDB Atlas, managed - implemented | No database servers to run; flexible documents for 3D setup data | Supplier dependency (DEP-002); tier, region and backups unknown (Q-009) |
| 2 | MongoDB on its own EC2 instance - Terraform module `mongodb` and playbook `install-mongodb.yml`, both unused | Everything in one AWS account | Patching, backups and availability to run in-house |
| 3 | PostgreSQL - named in the README | Relational integrity for orders and products | Not implemented; the README is outdated (I-011) |

## 4. Decision

> [!IMPORTANT]
> **Chosen option:** 1, MongoDB Atlas - as implemented; the rationale is [TBC].

## 5. Consequences

| Type | Consequence |
|---|---|
| Positive | No database server in the AWS estate |
| Negative | References between documents and to assets are plain strings without integrity checks (AVUNI-004); the backend keeps running without the database (I-009) |
| Follow-up | Confirm tier, region, backups and network access (Q-009); remove the unused module and playbook (I-012) |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| D-001 | Decision Register | [Decision Register](../../UNI%20-%2001%20Business/UNI%20-%2000%20Registers/Decision%20Register.md) |
