---
id: "BA{{ID_CODE}}-{{NNN}}"
title: "{{Topic}}"
type: business-analysis
status: Draft                   # Draft | In Review | Approved (ready for requirements, gate G2) | Superseded
version: "0.1"
owner: "{{Name}}"
increment: "{{Increment 1}}"
last_updated: "{{YYYY-MM-DD}}"
sources: ["MTG-{{YYYY.MM.DD}}"]
related: ["BR{{ID_CODE}}-{{NNN}}"]
---

# BA{{ID_CODE}}-{{NNN}} - {{Topic}}

<!--
  Placeholders: {{ID_CODE}} is the project id_code from the Project Profile (e.g. UNI).
  Do not confuse with CODE-<repository>@<commit>, which cites source code in sources.
  Keep every numbered section below, in this order (1–6 only). Do not add sections.
  Remove this comment and all other guidance comments before review.
-->

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | MTG-{{YYYY.MM.DD}} |

## 1. Summary

<!-- At most five lines: what the topic is, where the analysis stands, what blocks it. -->

{{Summary}}

> [!IMPORTANT]
> **Readiness for requirements (G2):** {{Not ready, Ready with exceptions or Ready}} - {{reason, e.g. two blocking questions: Q-012, Q-019}}

## 2. Context and Problem Statement

<!-- Business problem or opportunity and why it matters: effort, client impact, risk, compliance. Include as-is behaviour, scope boundaries and unresolved conflicts here - do not add extra numbered sections. -->

{{Context}}

## 3. Decisions

<!-- Mirror of the Decision Register for this topic; the register wins when they differ. -->

| ID | Decision | Status | Date | Source |
|---|---|---|---|---|
| D-{{###}} | {{Decision}} | Agreed | {{YYYY-MM-DD}} | MTG-{{YYYY.MM.DD}} |

## 4. Open Questions

| ID | Question | Directed to | Priority | Status | Answer or notes |
|---|---|---|---|---|---|
| Q-{{###}} | {{Question?}} | {{Name}} | {{Blocking}} | Open | - |

## 5. Action Points

| ID | Action | Owner | Due | Status |
|---|---|---|---|---|
| A-{{###}} | {{Action}} | {{Name}} | {{YYYY-MM-DD}} | Open |

## 6. Traceability

<!-- Every document this document was generated from, with a relative link to it. -->

| Document | Title | Link |
|---|---|---|
| MTG-{{YYYY.MM.DD}} | {{Meeting name}} | {{Relative link}} |
