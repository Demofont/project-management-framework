---
id: "FSA{{ID_CODE}}-{{NNN}}"
title: "{{Domain or system}}"
type: future-state-architecture
status: Draft                   # Draft | In Review | Approved | Superseded
version: "0.1"
owner: "{{Name}}"
last_updated: "{{YYYY-MM-DD}}"
sources: ["CSA{{ID_CODE}}-{{NNN}}", "BR{{ID_CODE}}-{{NNN}}"]
related: ["AV{{ID_CODE}}-{{NNN}}", "ADR{{ID_CODE}}-{{NNN}}", "SD{{ID_CODE}}-{{NNN}}"]
---

# FSA{{ID_CODE}}-{{NNN}} - {{Domain or system}}

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | CSA{{ID_CODE}}-{{NNN}} |

## 1. Summary

<!-- At most five lines: the target state, why it is needed, what changes most. -->

{{Summary}}

## 2. Drivers and Principles

| # | Driver or principle | Source |
|---|---|---|
| 1 | {{Driver or principle}} | {{BR ID, decision or pain point}} |

## 3. Target Application Landscape

| Application | Change | Purpose | Notes |
|---|---|---|---|
| {{Application}} | {{New, Changed, Unchanged or Retired}} | {{Purpose}} | {{Notes}} |

## 4. Target Integrations

| ID | Source | Target | Data | Mechanism | Change |
|---|---|---|---|---|---|
| INT-{{##}} | {{Application}} | {{Application}} | {{Data}} | {{API, file, message}} | {{New, Changed or Retired}} |

## 5. Gap Analysis

<!-- What has to change to get from the current state (CSA) to this target. -->

| Area | Current state | Future state | Gap | Addressed by |
|---|---|---|---|---|
| {{Area}} | {{Current}} | {{Future}} | {{Gap}} | {{FE, SD or ADR ID}} |

## 6. Architecture Views

<!-- One Architecture View (AV) per diagram, each following one ArchiMate viewpoint. At least Application Cooperation; Layered as the overview. -->

| View | Viewpoint | Document |
|---|---|---|
| {{View name}} | {{Application Cooperation}} | AV{{ID_CODE}}-{{NNN}} |

## 7. Risks and Assumptions

<!-- Mirror of the RAID Log; the log wins when they differ. -->

| ID | Risk or assumption | Impact | Mitigation |
|---|---|---|---|
| R-{{###}} | {{Risk or assumption}} | {{Impact}} | {{Mitigation}} |

## 8. Traceability

<!-- Every document this document was generated from, with a relative link to it. -->

| Document | Title | Link |
|---|---|---|
| CSA{{ID_CODE}}-{{NNN}} | {{Domain or system}} | {{Relative link}} |
| BR{{ID_CODE}}-{{NNN}} | {{Feature}} | {{Relative link}} |
