---
id: "STK-UNI"
title: "Stakeholders"
type: stakeholders
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73"]
related: ["PRF-UNI"]
---

# STK-UNI - Stakeholders

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Delivery Lead) | Created from the git history and configuration of the codebase | CODE-universale@68e6d73 |

> [!NOTE]
> Only people and parties visible in the code and its history are listed. Business roles such as project owner, sponsor, Product Owner and gate approvers are `TBD` (Q-010).

## 1. People

| Name | Role | What to ask them |
|---|---|---|
| Artemios-Arthur Hovhannisyan (git author) | Main developer: 390 of 397 commits on `development` | Intent behind the design, live environments, open questions in the registers |
| `Demofont` (git author) | Contributor: 7 commits on `development` | [TBC] |
| `Cursor Agent` (git author) | AI coding agent: 1 commit on a work branch | - |
| TBD | Project owner, sponsor | Goals, scope, approvals |
| TBD | Product Owner | Priorities, release scope |
| TBD | Administrator of the platform | Who manages catalogue, assets and users (Q-004) |

## 2. Teams, Mailboxes and Forums

| Name | Kind | Evidence |
|---|---|---|
| `theUniversale` | GitHub organisation owning the repository | Git remote |
| `support@theuniversale.com` | Support mailbox; default address for alerts | `terraform/main/variables.tf` (`alert_email`) |

## 3. External Parties

| Party | Role | Contract owner |
|---|---|---|
| Amazon Web Services | Hosting, identity (Cognito), storage, DNS | TBD |
| MongoDB Atlas | Managed database | TBD |
| Printful | Print-on-demand supplier | TBD |
| APIFrame | Image generation service relaying Midjourney | TBD |
| GitHub | Source control and CI/CD | TBD |
