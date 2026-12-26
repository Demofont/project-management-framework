---
title: "ArchiMate Viewpoints"
type: knowledge
last_updated: "2026-11-29"
sources: ["ArchiMate 3.2 Specification, Appendix C"]
---

# ArchiMate Viewpoints

Every architecture view in the framework follows one of the 13 basic viewpoints of ArchiMate 3.2, the open enterprise architecture modelling language of The Open Group. A viewpoint fixes the question a view answers, its audience and the elements it may contain. Views are drawn in Mermaid with the conventions in section 3, so they render on GitHub and in Obsidian. ArchiMate® is a registered trademark of The Open Group.

## 1. Choosing a Viewpoint

- Start from the question of the audience and pick the viewpoint that answers it. One viewpoint per view, one view per question.
- Use only the main elements of the viewpoint; anything else belongs in another view. The full list of allowed elements and relationships is in Appendix C of the ArchiMate 3.2 Specification.
- Layered is for an overview only; do not use it as the default view.
- A view may also be a table: the element and relationship tables of an Architecture View (TPL-AV) are part of the view.
- Not ArchiMate, and unchanged: interactions as `sequenceDiagram`, case lifecycles as `stateDiagram-v2`, detailed data models as `erDiagram`, and process swimlanes in business analyses.
- Other ArchiMate viewpoints (motivation, strategy, implementation and migration) are not used.

## 2. The 13 Basic Viewpoints

Scope is the number of layers (business, application, technology) and aspects (active structure, behaviour, passive structure) a viewpoint covers. **Used in** names the framework documents where the viewpoint usually appears; any viewpoint may be added to a CSA, FSA, TSA or SD as an Architecture View.

### Composition

| Viewpoint | Question it answers | Main elements | Scope | Audience | Used in |
|---|---|---|---|---|---|
| Organization | Who is who: which actors, roles and departments exist, and how are they grouped? | Business actor, business role, business collaboration, business interface, location | Single layer, single aspect | Enterprise, process and domain architects; managers | CSA business context |
| Application Structure | What is an application made of? | Application component, application interface, application collaboration, data object | Single layer, multiple aspects | Application and domain architects | SD section 4 Components; CSA for one application |
| Information Structure | Which information and data exist, and how are they related? | Business object, contract, representation, data object, artifact | Multiple layers, single aspect | Domain and information architects | CSA section 6 Data; SD section 6 Data and Interfaces |
| Technology | Which infrastructure supports the applications? | Node, device, system software, technology interface, communication network, path, technology service, artifact, location | Single layer, multiple aspects | Infrastructure architects; operations managers | CSA and FSA technology landscape; runbooks |
| Layered | What is the whole picture, from business to technology? | All core elements, one band per layer | Multiple layers, multiple aspects | Architects; management | FSA summary |
| Physical | Which physical equipment, facilities and distribution networks are involved, and how do they relate to IT? | Equipment, facility, distribution network, material, location, node, device | Multiple layers, multiple aspects | Infrastructure architects; operations managers | Only when physical items matter, e.g. printing and mailing |

### Support

| Viewpoint | Question it answers | Main elements | Scope | Audience | Used in |
|---|---|---|---|---|---|
| Product | What does a product consist of, and what value does it offer? | Product, contract, business service, application service, technology service, business actor, business role, value | Multiple layers, multiple aspects | Product managers; process and domain architects | FSA drivers; business context of a new product |
| Application Usage | Which business processes and users rely on which applications? | Business actor, business role, business process, business event, business object, application component, application interface, application service, data object | Multiple layers, multiple aspects | Enterprise, process and application architects; operations managers | CSA section 3 Business Context; SD section 3 Solution Overview |
| Technology Usage | Which technology do the applications depend on? | Application component, application process, data object, node, device, system software, technology service, artifact | Multiple layers, multiple aspects | Application and infrastructure architects; operations managers | SD section 8 Non-Functional Design; runbooks |

### Cooperation

| Viewpoint | Question it answers | Main elements | Scope | Audience | Used in |
|---|---|---|---|---|---|
| Business Process Cooperation | How do business processes depend on each other and on their environment? | Business actor, business role, business process, business event, business service, business object, application service, application component | Multiple layers, multiple aspects | Process and domain architects; operations managers | CSA section 3 Business Context |
| Application Cooperation | Which applications exchange what with which? | Application component, application interface, application service, application process, data object, location, grouping | Application layer, multiple aspects | Enterprise, application and domain architects | CSA sections 4-5; FSA sections 3-4; TSA section 4; IS context |

### Realization

| Viewpoint | Question it answers | Main elements | Scope | Audience | Used in |
|---|---|---|---|---|---|
| Service Realization | How are business services realized by processes and applications? | Business service, business process, business actor, business role, business object, application service, application component, data object | Multiple layers, multiple aspects | Process and domain architects; product and operations managers | FSA; SD when a business service is new or changed |
| Implementation and Deployment | Where, and on what, do the applications run? | Application component, data object, artifact, node, device, system software, communication network | Multiple layers, multiple aspects | Application and infrastructure architects; operations managers | SD when deployment changes; TSA section 8 Switch-Over and Rollback; runbooks |

## 3. Drawing a View in Mermaid

Mermaid cannot draw ArchiMate notation, so views use the conventions below. A reader must understand every element and relationship from its label alone; shapes and line styles are hints.

### Layout

- Multi-layer viewpoints: `flowchart TB` with one `subgraph` per layer, top to bottom: Business, Application, Technology, Physical.
- Single-layer viewpoints: `flowchart LR`; a `subgraph` is a location or grouping, e.g. cloud, on-premises, external.
- A `subgraph` named after an element shows composition or aggregation, e.g. an application component and its parts.
- No colours: the layer is shown by its `subgraph`, not by ArchiMate's layer colours (Markdown Publishing Standard, section 6).

### Elements

Every label is the element name, a line break and the ArchiMate element type in brackets. In future-state and transition-state views, add the change after the type: `new`, `changed` or `retired`.

| Element kind | ArchiMate elements | Mermaid shape | Example |
|---|---|---|---|
| Active structure | Actor, role, collaboration, application component, node, device, system software, equipment, facility, product | Rectangle | `portal["Client Portal<br>(Application Component)"]` |
| Interface | Business, application and technology interface | Circle | `api(("Case API<br>(Application Interface)"))` |
| Behaviour | Process, function, interaction, event | Rounded rectangle | `intake("Register Case<br>(Business Process)")` |
| Service | Business, application and technology service | Stadium | `reg(["Case Registration<br>(Application Service)"])` |
| Passive structure | Business object, contract, representation, data object, artifact, material | Cylinder | `case[("Case<br>(Data Object)")]` |

### Relationships

Every arrow is labelled with the relationship, drawn from source to target as in ArchiMate: the serving element to the served, the realizing element to the realized, the accessing element to the object it accesses.

| ArchiMate relationship | Mermaid line | Label |
|---|---|---|
| Composition | `-->`, or nesting in a `subgraph` | `composed of` |
| Aggregation | `-->`, or nesting in a `subgraph` | `aggregates` |
| Assignment | `-->` | `assigned to` |
| Realization | `-.->` | `realizes` |
| Serving | `-->` | `serves` |
| Access | `-.->` | `reads`, `writes` or `reads and writes` |
| Influence | `-.->` | `influences` |
| Triggering | `-->` | `triggers` |
| Flow | `-.->` | `flow: <what flows>` |
| Specialization | `-->` | `specializes` |
| Association | `---` | `associated with`, or a short verb |

### Example

Application Cooperation view - a synthetic example of case intake.

```mermaid
flowchart LR
    subgraph cloud["Cloud (Location)"]
        portal["Client Portal<br>(Application Component)"]
    end
    subgraph onprem["On-premises (Location)"]
        api(("Case API<br>(Application Interface)"))
        cases["Case Management<br>(Application Component)"]
        record[("Case<br>(Data Object)")]
    end

    cases -->|"composed of"| api
    api -->|"serves"| portal
    portal -.->|"flow: case request"| cases
    cases -.->|"writes"| record
```

## 4. Official Notation

When the architecture board or a reviewer requires official ArchiMate notation, create the view in an ArchiMate modelling tool, or in draw.io with its ArchiMate shapes, and export it as SVG into the folder of the view. Embed it under the Mermaid diagram with alt text, and name the tool and the model view in the notes. The Mermaid diagram and the element and relationship tables stay the content of the document; the export must match them, and each new export gets a document-control row.
