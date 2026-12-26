---
id: "SD{{ID_CODE}}-{{NNN}}"
title: "{{Solution}}"
type: solution-design
status: Draft                   # Draft | In Review | Approved | Superseded
version: "0.1"
owner: "{{Name}}"
approvers: ["{{Lead architect}}", "{{Product Owner}}"]
increment: "{{Increment 1}}"
last_updated: "{{YYYY-MM-DD}}"
sources: ["BR{{ID_CODE}}-{{NNN}}", "FSA{{ID_CODE}}-{{NNN}}"]
related: ["ADR{{ID_CODE}}-{{NNN}}", "IS{{ID_CODE}}-{{NNN}}", "FE{{ID_CODE}}-{{NNN}}", "TSA{{ID_CODE}}-{{NNN}}", "TS{{ID_CODE}}-{{NNN}}"]
---

# SD{{ID_CODE}}-{{NNN}} - {{Solution}}

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | BR{{ID_CODE}}-{{NNN}} |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Lead architect | {{Name}} | Open | - |
| Product Owner | {{Name}} | Open | - |

## 1. Summary

<!-- At most five lines: what is being built, how, and what is still open. -->

{{Summary}}

## 2. Requirements Coverage

<!-- Every FR and NFR from the BR, and the section of this design that covers it ("-" if not covered yet). -->

| Requirement | Design section | Notes |
|---|---|---|
| FR-01 | {{4. Components}} | {{Notes}} |
| NFR-01 | {{8. Non-Functional Design}} | {{Notes}} |

## 3. Solution Overview

<!-- An ArchiMate Application Usage view: who uses which components, and what they exchange. Add other viewpoints as Architecture Views (AV) and link them in section 11, e.g. Application Structure for section 4 or Implementation and Deployment when deployment changes. Conventions: 00 - AI Core/knowledge/archimate-viewpoints.md. -->

Application Usage view - {{Solution}}: who uses which components, and what they exchange.

```mermaid
flowchart TB
    subgraph business["Business"]
        role["{{Name}}<br>(Business Role)"]
        process("{{Name}}<br>(Business Process)")
    end
    subgraph application["Application"]
        component["{{Name}}<br>(Application Component, new)"]
        other["{{Name}}<br>(Application Component)"]
        store[("{{Name}}<br>(Data Object)")]
    end

    role -->|"assigned to"| process
    component -->|"serves"| process
    component -.->|"flow: {{Data}}"| other
    component -.->|"writes"| store
```

## 4. Components

<!-- Available in: the release (milestone) in which a new or changed component is live; "-" for unchanged components. -->

| Component | Responsibility | Change | Owner | Available in |
|---|---|---|---|---|
| {{Component}} | {{Responsibility}} | {{New, Changed or Unchanged}} | {{Team}} | {{Release}} |

## 5. Process Flow

<!-- Main flow step by step, then alternative and error flows. -->

1. {{Step}}

## 6. Data and Interfaces

| Interface | Provider | Consumer | Purpose |
|---|---|---|---|
| IS{{ID_CODE}}-{{NNN}} | {{System}} | {{System}} | {{Purpose}} |

## 7. Dependencies

<!-- What each feature in this design needs before it can run, and the release in which that is available. Depends on: a component from section 4 or from another design, an interface specification, another feature, or an external dependency (other team, vendor, environment, pending decision) logged in the RAID Log as DEP-###. Hard: the feature cannot run without it. Soft: it can run with the workaround in Notes. External rows mirror the RAID Log: Closed there is Met here. -->

| Feature | Depends on | Type | Hard or soft | Available in | Status | Notes |
|---|---|---|---|---|---|---|
| FE{{ID_CODE}}-{{NNN}} | {{Component, IS, FE or DEP-### ID}} | {{Component, Interface, Feature or External}} | {{Hard}} | {{Release}} | {{Open or Met}} | {{Workaround or -}} |

Dependencies of the features in this design: solid arrows are hard, dotted arrows soft.

```mermaid
flowchart LR
    feature["FE{{ID_CODE}}-{{NNN}} {{Feature}}"]
    component["{{Component}}"]
    other["FE{{ID_CODE}}-{{NNN}} {{Feature it depends on}}"]

    feature -->|"Hard"| component
    feature -.->|"Soft"| other
```

### Earliest Release

<!-- A feature can run in the first release in which all its hard dependencies are available; its milestone may not be earlier. Mirror the result in the transition state (TSA) of that release. -->

| Feature | Earliest release | Milestone | Notes |
|---|---|---|---|
| FE{{ID_CODE}}-{{NNN}} | {{Release}} | {{Release}} | {{Conflict, feature toggle or -}} |

## 8. Non-Functional Design

| Requirement | Approach |
|---|---|
| NFR-{{##}} | {{Approach}} |

## 9. Decisions

| ID | Decision | Status |
|---|---|---|
| ADR{{ID_CODE}}-{{NNN}} | {{Decision}} | {{Accepted}} |

## 10. Risks and Open Questions

| ID | Risk or question | Owner | Status |
|---|---|---|---|
| Q-{{###}} | {{Question?}} | {{Name}} | Open |

## 11. Traceability

<!-- Sources this design was generated from, and the stories and tests that implement it ("-" until they exist). -->

| Document | Title | Link |
|---|---|---|
| BR{{ID_CODE}}-{{NNN}} | {{Feature}} | {{Relative link}} |
| FSA{{ID_CODE}}-{{NNN}} | {{Domain or system}} | {{Relative link}} |
