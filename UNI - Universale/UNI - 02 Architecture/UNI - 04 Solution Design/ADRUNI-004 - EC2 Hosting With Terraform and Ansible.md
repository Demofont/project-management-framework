---
id: "ADRUNI-004"
title: "EC2 Hosting With Terraform and Ansible"
type: architecture-decision-record
status: Proposed
version: "0.1"
owner: "TBD"
deciders: ["TBD"]
date: "2026-11-29"
supersedes: "none"
sources: ["CSAUNI-001", "D-004", "CODE-universale@68e6d73"]
related: ["AVUNI-005", "RBUNI-001"]
---

# ADRUNI-004 - EC2 Hosting With Terraform and Ansible

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Retrospective record of a choice found in the code; to be confirmed | CSAUNI-001, CODE-universale@68e6d73 |

> [!NOTE]
> Retrospective record. The code shows what was chosen, not why: drivers and deciders are [TBC] until confirmed (D-004).

## 1. Context

Each environment runs on two EC2 instances in AWS eu-west-3 - one for the frontend with Nginx, one for the backend with Node.js under systemd - behind an Application Load Balancer. Terraform creates the infrastructure; Ansible, run from GitHub Actions over SSH, clones the repository onto the servers, builds there and restarts the services ([AVUNI-005](../UNI%20-%2001%20Current%20State%20Architecture/AVUNI-005%20-%20Implementation%20and%20Deployment.md)). Terraform is in the code since 2025-03-29, the current backend playbook since 2025-08-02.

## 2. Decision Drivers

- [TBC] - not recorded in the code or history.

## 3. Options Considered

Options evidenced in the repository:

| Option | Description | Pros | Cons |
|---|---|---|---|
| 1 | EC2 instances, Terraform, Ansible over SSH, build on the server - implemented | Simple; full control of the servers | SSH open to the internet (I-008); builds and installs on production servers; one instance per tier (I-009) |
| 2 | Same, with deployment through AWS Systems Manager - playbook `deploy-backend.yml`, not used by the pipeline | No SSH needed for the backend | Why it was set aside is [TBC] |
| 3 | Docker containers - named in the README | Same image in every environment; build once | Not implemented; no container files in the repository (I-011) |

## 4. Decision

> [!IMPORTANT]
> **Chosen option:** 1, EC2 with Terraform and Ansible - as implemented; the rationale is [TBC].

## 5. Consequences

| Type | Consequence |
|---|---|
| Positive | Whole environment described as code, except Cognito and MongoDB Atlas |
| Negative | The backend always deploys `main`; Terraform applies without review; plan errors are ignored (I-007); state shares the assets bucket (R-002) |
| Follow-up | Restrict network access (I-008); fix branch handling and review of infrastructure changes (I-006, I-007); runbook [RBUNI-001](../../UNI%20-%2005%20Operations/UNI%20-%2002%20Runbooks/RBUNI-001%20-%20Universale%20Platform.md) |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| D-004 | Decision Register | [Decision Register](../../UNI%20-%2001%20Business/UNI%20-%2000%20Registers/Decision%20Register.md) |
