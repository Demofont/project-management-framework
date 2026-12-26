---
id: "ADRUNI-003"
title: "File-Based Asset Storage With JSON Metadata"
type: architecture-decision-record
status: Proposed
version: "0.1"
owner: "TBD"
deciders: ["TBD"]
date: "2026-11-29"
supersedes: "none"
sources: ["CSAUNI-001", "D-003", "CODE-universale@68e6d73"]
related: ["ISUNI-005"]
---

# ADRUNI-003 - File-Based Asset Storage With JSON Metadata

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Retrospective record of a choice found in the code; to be confirmed | CSAUNI-001, CODE-universale@68e6d73 |

> [!NOTE]
> Retrospective record. The code shows what was chosen, not why: drivers and deciders are [TBC] until confirmed (D-003).

## 1. Context

3D models, materials, textures and images are files. Each asset gets a folder `<type>/<id>/` with the original file and a `metadata.json`; the backend lists assets by reading those files. The same layout runs on local disk in development and on Amazon S3 in production ([ISUNI-005](ISUNI-005%20-%20Asset%20Storage%20Layout.md)). The storage service with both providers is in the code since 2025-09-06; `main` still has a placeholder.

## 2. Decision Drivers

- [TBC] - not recorded in the code or history.

## 3. Options Considered

Options evidenced in the repository:

| Option | Description | Pros | Cons |
|---|---|---|---|
| 1 | Files with a `metadata.json` per asset, local disk or S3 - implemented | One layout for development and production; no database needed for assets | Every list reads all metadata; no integrity with MongoDB; no queries on metadata |
| 2 | Files in storage, metadata in MongoDB - the `Asset` model exists since 2025-05-22, unused | Fast lists, queries and references | Two places to keep consistent |

## 4. Decision

> [!IMPORTANT]
> **Chosen option:** 1, file-based storage with JSON metadata - as implemented; the rationale is [TBC].

## 5. Consequences

| Type | Consequence |
|---|---|
| Positive | Development works without cloud storage; assets can be copied as folders |
| Negative | List cost grows with the number of assets; deleting an asset leaves MongoDB records pointing to it (AVUNI-004); the bucket also holds Terraform state (R-002) |
| Follow-up | Set the storage provider and bucket in the deployment before the next release (R-005); decide on the unused `Asset` model (I-012) |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| D-003 | Decision Register | [Decision Register](../../UNI%20-%2001%20Business/UNI%20-%2000%20Registers/Decision%20Register.md) |
