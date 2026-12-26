---
id: "ADR{{ID_CODE}}-{{NNN}}"
title: "{{Decision title}}"
type: architecture-decision-record
status: Proposed                # Proposed | Accepted | Rejected | Superseded
version: "0.1"
owner: "{{Name}}"
deciders: ["{{Name}}"]
date: "{{YYYY-MM-DD}}"
supersedes: "{{ADR ID or none}}"
sources: ["BR{{ID_CODE}}-{{NNN}}", "D-{{###}}"]
related: ["SD{{ID_CODE}}-{{NNN}}", "FSA{{ID_CODE}}-{{NNN}}"]
---

# ADR{{ID_CODE}}-{{NNN}} - {{Decision title}}

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | BR{{ID_CODE}}-{{NNN}} |

## 1. Context

<!-- The problem that forces a decision, and the constraints around it. -->

{{Context}}

## 2. Decision Drivers

- {{Driver, e.g. NFR-05 Performance}}

## 3. Options Considered

| Option | Description | Pros | Cons |
|---|---|---|---|
| 1 | {{Option}} | {{Pros}} | {{Cons}} |
| 2 | {{Option}} | {{Pros}} | {{Cons}} |

## 4. Decision

> [!IMPORTANT]
> **Chosen option:** {{Option}} - {{one-sentence rationale}}

## 5. Consequences

| Type | Consequence |
|---|---|
| Positive | {{Consequence}} |
| Negative | {{Consequence}} |
| Follow-up | {{Action or document to update}} |

## 6. Traceability

<!-- Every document this decision was generated from, with a relative link to it. -->

| Document | Title | Link |
|---|---|---|
| BR{{ID_CODE}}-{{NNN}} | {{Feature}} | {{Relative link}} |
