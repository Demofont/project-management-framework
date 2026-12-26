---
id: "CSA{{ID_CODE}}-{{NNN}}"
title: "{{Domain or system}}"
type: current-state-architecture
status: Draft                   # Draft | In Review | Approved | Superseded
version: "0.1"
owner: "{{Name}}"
last_updated: "{{YYYY-MM-DD}}"
sources: ["BA{{ID_CODE}}-{{NNN}}", "MTG-{{YYYY.MM.DD}}"]
related: ["AV{{ID_CODE}}-{{NNN}}", "FSA{{ID_CODE}}-{{NNN}}"]
---

# CSA{{ID_CODE}}-{{NNN}} - {{Domain or system}}

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | BA{{ID_CODE}}-{{NNN}} |

## 1. Summary

<!-- At most five lines: what is described, how it works today, the main problems. -->

{{Summary}}

## 2. Scope

| In scope | Out of scope |
|---|---|
| {{Process, system or capability}} | {{Item}} |

## 3. Business Context

<!-- The business processes and actors this architecture supports today. -->

| Process | Actors | Systems involved | Notes |
|---|---|---|---|
| {{Process}} | {{Actor}} | {{System}} | {{Notes}} |

## 4. Application Landscape

| Application | Purpose | Owner | Technology | Notes |
|---|---|---|---|---|
| {{Application}} | {{Purpose}} | {{Team or name}} | {{Technology}} | {{Notes}} |

## 5. Integrations

| ID | Source | Target | Data | Mechanism | Frequency |
|---|---|---|---|---|---|
| INT-{{##}} | {{Application}} | {{Application}} | {{Data}} | {{API, file, message or manual}} | {{Real-time, daily...}} |

## 6. Data

| Entity | System of record | Consumers | Notes |
|---|---|---|---|
| {{Entity}} | {{Application}} | {{Applications}} | {{Quality issues, duplication}} |

## 7. Architecture Views

<!-- One Architecture View (AV) per diagram, each following one ArchiMate viewpoint; link them here. Usually Application Usage, Application Cooperation and Information Structure. -->

| View | Viewpoint | Document |
|---|---|---|
| {{View name}} | {{Application Cooperation}} | AV{{ID_CODE}}-{{NNN}} |

## 8. Pain Points and Constraints

| ID | Pain point or constraint | Impact | Source |
|---|---|---|---|
| P-{{##}} | {{Pain point}} | {{Effort, client impact, risk, compliance}} | MTG-{{YYYY.MM.DD}} |

## 9. Traceability

<!-- Every document this document was generated from, with a relative link to it. -->

| Document | Title | Link |
|---|---|---|
| BA{{ID_CODE}}-{{NNN}} | {{Topic}} | {{Relative link}} |
