---
id: "TSA{{ID_CODE}}-{{NNN}}"
title: "{{Release or increment}}"
type: transition-state-architecture
status: Draft                   # Draft | In Review | Approved | Superseded
version: "0.1"
owner: "{{Name}}"
milestone: "{{Release}}"        # GitHub milestone of the release
last_updated: "{{YYYY-MM-DD}}"
sources: ["FSA{{ID_CODE}}-{{NNN}}", "SD{{ID_CODE}}-{{NNN}}"]
related: ["TSA{{ID_CODE}}-{{NNN}}", "FE{{ID_CODE}}-{{NNN}}", "GL{{ID_CODE}}-{{NNN}}"]
---

# TSA{{ID_CODE}}-{{NNN}} - {{Release or increment}}

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | FSA{{ID_CODE}}-{{NNN}} |

## 1. Summary

<!-- At most five lines: what this release changes on the way to the future state, and which features can run once it is live. -->

{{Summary}}

## 2. Starting State

<!-- The state this step starts from: the current state (CSA) for the first step, otherwise the previous transition state. -->

| Document | Title | Notes |
|---|---|---|
| {{CSA or previous TSA ID}} | {{Title}} | {{Notes}} |

## 3. Changes in This State

<!-- Every component and integration that goes live, changes or is switched off with this release, and the design that delivers it. -->

| Component or integration | Change | Delivered by | Owner | Notes |
|---|---|---|---|---|
| {{Component or INT-##}} | {{New, Changed or Retired}} | {{SD or FE ID}} | {{Team}} | {{Notes}} |

## 4. Architecture in This State

<!-- An ArchiMate Application Cooperation view of this state, with the change after each element type. Conventions: 00 - AI Core/knowledge/archimate-viewpoints.md. -->

Application Cooperation view - {{Release or increment}}: components and integrations once this state is live.

```mermaid
flowchart LR
    subgraph location["{{Location, e.g. on-premises}}"]
        changed["{{Name}}<br>(Application Component, changed)"]
        added["{{Name}}<br>(Application Component, new)"]
    end
    legacy["{{Name}}<br>(Application Component, retired after this state)"]

    changed -.->|"flow: {{Data}}"| added
    changed -.->|"flow: {{Data}}, parallel run"| legacy
```

## 5. Executable Features

<!-- Every feature with this milestone, and every feature that becomes executable in this state. A feature can run when all hard dependencies in the Dependencies section of its solution design are available in this or an earlier state; otherwise Can run is No and Waiting for names what is missing. -->

| Feature | Can run | Waiting for | Notes |
|---|---|---|---|
| FE{{ID_CODE}}-{{NNN}} | {{Yes or No}} | {{Dependency ID or -}} | {{Feature toggle, workaround or -}} |

## 6. Parallel Running and Routing

<!-- What runs side by side in this state, and how traffic or cases are routed between old and new. -->

| Old | New | Routing rule | Until |
|---|---|---|---|
| {{Component}} | {{Component}} | {{Rule}} | {{Release or condition}} |

## 7. Data Migration

| Data | From | To | Approach | Reconciliation |
|---|---|---|---|---|
| {{Entity}} | {{System}} | {{System}} | {{One-off or incremental}} | {{Check}} |

## 8. Switch-Over and Rollback

| Step | Switch-over | Rollback |
|---|---|---|
| 1 | {{Action}} | {{Action}} |

## 9. Retired in This State

| Component or integration | Replaced by | Notes |
|---|---|---|
| {{Component or INT-##}} | {{Component}} | {{Notes}} |

## 10. External Dependencies

<!-- What this release needs from outside the project: other teams, vendors, environments, pending decisions. Mirror of the RAID Log; the log wins when they differ. -->

| ID | Dependency | Needed by | Owner | Status |
|---|---|---|---|---|
| DEP-{{###}} | {{Dependency}} | {{Date or step}} | {{Name}} | {{Open}} |

## 11. Risks and Open Questions

| ID | Risk or question | Owner | Status |
|---|---|---|---|
| R-{{###}} | {{Risk or question}} | {{Name}} | Open |

## 12. Traceability

<!-- Every document this document was generated from, with a relative link to it. -->

| Document | Title | Link |
|---|---|---|
| FSA{{ID_CODE}}-{{NNN}} | {{Domain or system}} | {{Relative link}} |
| SD{{ID_CODE}}-{{NNN}} | {{Solution}} | {{Relative link}} |
