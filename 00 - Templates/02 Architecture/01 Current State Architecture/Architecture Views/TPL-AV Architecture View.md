---
id: "AV{{ID_CODE}}-{{NNN}}"
title: "{{View name}}"
type: architecture-view
status: Draft                   # Draft | In Review | Approved | Superseded
viewpoint: "{{Application Cooperation}}"  # ArchiMate 3.2 basic viewpoint: see 00 - AI Core/knowledge/archimate-viewpoints.md
state: "{{Current}}"            # Current | Transition | Future
version: "0.1"
owner: "{{Name}}"
last_updated: "{{YYYY-MM-DD}}"
sources: ["CSA{{ID_CODE}}-{{NNN}}"]
related: ["FSA{{ID_CODE}}-{{NNN}}", "SD{{ID_CODE}}-{{NNN}}"]
---

# AV{{ID_CODE}}-{{NNN}} - {{View name}}

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | CSA{{ID_CODE}}-{{NNN}} |

## 1. Purpose

<!-- The question this view answers, for whom, and the ArchiMate viewpoint it follows. Use only the main elements of that viewpoint; anything else belongs in another view. -->

| Item | Value |
|---|---|
| **Viewpoint** | {{Application Cooperation}} (ArchiMate 3.2) |
| **Question** | {{Which applications exchange case data with which?}} |
| **Audience** | {{Enterprise and application architects}} |
| **Scope** | {{Domain, process or systems shown; state and date of the view}} |

## 2. Diagram

<!-- Mermaid conventions: 00 - AI Core/knowledge/archimate-viewpoints.md, section 3. Multi-layer viewpoints use flowchart TB with one subgraph per layer. When official ArchiMate notation is required, also embed the SVG export from an ArchiMate modelling tool below the diagram, with alt text. -->

{{Viewpoint}} view - {{View name}}.

```mermaid
flowchart LR
    subgraph location["{{Location, e.g. on-premises}}"]
        component["{{Name}}<br>(Application Component)"]
        api(("{{Name}}<br>(Application Interface)"))
        store[("{{Name}}<br>(Data Object)")]
    end
    consumer["{{Name}}<br>(Application Component)"]

    component -->|"composed of"| api
    api -->|"serves"| consumer
    component -.->|"writes"| store
```

## 3. Elements

| Element | ArchiMate type | Layer | Description | Owner |
|---|---|---|---|---|
| {{Element}} | {{Application Component}} | {{Business, Application, Technology or Physical}} | {{Description}} | {{Team or name}} |

## 4. Relationships

| From | Relationship | To | Description | Data or protocol |
|---|---|---|---|---|
| {{Element}} | {{Serving}} | {{Element}} | {{Description}} | {{Data or protocol}} |

## 5. Notes and Assumptions

- {{Note}}

## 6. Traceability

<!-- Every document this view was generated from, with a relative link to it. -->

| Document | Title | Link |
|---|---|---|
| CSA{{ID_CODE}}-{{NNN}} | {{Domain or system}} | {{Relative link}} |
