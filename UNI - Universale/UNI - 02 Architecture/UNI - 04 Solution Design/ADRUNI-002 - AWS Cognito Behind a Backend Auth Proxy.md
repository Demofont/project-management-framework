---
id: "ADRUNI-002"
title: "AWS Cognito Behind a Backend Auth Proxy"
type: architecture-decision-record
status: Proposed
version: "0.1"
owner: "TBD"
deciders: ["TBD"]
date: "2026-11-29"
supersedes: "none"
sources: ["CSAUNI-001", "D-002", "CODE-universale@68e6d73"]
related: ["ISUNI-002"]
---

# ADRUNI-002 - AWS Cognito Behind a Backend Auth Proxy

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Retrospective record of a choice found in the code; to be confirmed | CSAUNI-001, CODE-universale@68e6d73 |

> [!NOTE]
> Retrospective record. The code shows what was chosen, not why: drivers and deciders are [TBC] until confirmed (D-002).

## 1. Context

User accounts live in an AWS Cognito user pool. The browser does not talk to Cognito: it sends user name and password to `/api/auth/*`, and the backend calls Cognito with an app client secret ([ISUNI-002](ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md)). The pool is created by hand; a Terraform note says this is "to protect user data". In the code since 2025-08-01.

## 2. Decision Drivers

- [TBC] - one stated reason: keeping the user pool out of Terraform protects user data (`terraform/main/outputs.tf`).

## 3. Options Considered

Options evidenced in the repository:

| Option | Description | Pros | Cons |
|---|---|---|---|
| 1 | Cognito, called by the backend with a client secret; pool created by hand - implemented | Secret stays on the server; one API for the frontend | Passwords pass through the backend; no token verification in the backend; pool not reproducible (R-004) |
| 2 | Cognito pool and app client from Terraform - module `cognito`, unused | Reproducible per environment | Recreating the pool by mistake deletes users - the stated reason against |
| 3 | Own tokens with `jsonwebtoken` and `JWT_SECRET` - dependency and setting exist, no code uses them | No supplier | Password storage, reset and email to build in-house |

## 4. Decision

> [!IMPORTANT]
> **Chosen option:** 1, Cognito behind a backend auth proxy - as implemented; the rationale beyond protecting user data is [TBC].

## 5. Consequences

| Type | Consequence |
|---|---|
| Positive | No AWS credentials or secrets in the browser |
| Negative | The backend issues tokens but never checks them, so roles have no effect (I-002); several frontend account calls have no backend endpoint (I-005); tokens kept in `localStorage` (I-015) |
| Follow-up | Confirm the pool settings per environment (Q-003) and the authorisation model (Q-004); apply token verification and roles to the API (A-003) |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| D-002 | Decision Register | [Decision Register](../../UNI%20-%2001%20Business/UNI%20-%2000%20Registers/Decision%20Register.md) |
