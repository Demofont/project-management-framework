---
name: 04-architecture
description: "Write or update architecture documents: current-state architecture (views of the landscape as it is), architecture views by ArchiMate 3.2 viewpoint (e.g. Application Cooperation, Application Usage, Application Structure), future-state architecture, transition states per increment or release, solution designs, architecture decision records (ADR) and interface specifications with field mappings; map requirements to the design, state each feature's dependencies and the release from which it can run, cover non-functional requirements (security, privacy, resilience, performance, observability, archiving, migration and rollback) and check gate G4. Use for 'current-state view', '<viewpoint> view of <scope>', 'target architecture', 'transition state for release <x>', 'solution design for <BR>', 'dependencies of <feature>', 'when can <feature> run?', 'ADR for <decision>', 'interface specification', 'field mapping'."
argument-hint: "[project] CSA | FSA | TSA <release> | SD <BR ID> | ADR <topic> | IS <interface>"
---

# Architecture

Used by the Senior System Architect. Every document is Markdown with Mermaid diagrams, so it renders on GitHub and in Obsidian. Architecture views follow the ArchiMate 3.2 basic viewpoints in [ArchiMate Viewpoints](../../knowledge/archimate-viewpoints.md).

## Document Types

| Type | Folder (`<ID_CODE> - 02 Architecture/…`) | Template | Use when |
|---|---|---|---|
| CSA - current-state architecture | `01 Current State Architecture` | TPL-CSA | Describing the landscape as it is, before the change |
| FSA - future-state architecture | `02 Future State Architecture` | TPL-FSA | Agreeing the target landscape and principles |
| TSA - transition state | `03 Transition States` | TPL-TSA | One per increment or release: what changes on the way to the target, and which features can run |
| AV - architecture view | Same type folder as the CSA, FSA or TSA it belongs to | TPL-AV | One view of one ArchiMate viewpoint, answering one question for one audience |
| SD - solution design | `04 Solution Design` | TPL-SD | Designing a feature or release against approved requirements |
| ADR - architecture decision record | `04 Solution Design` | TPL-ADR | A significant or hard-to-reverse choice |
| IS - interface specification | `04 Solution Design` | TPL-IS | An API, event or file interface and its field mapping |

Each document includes at least:

- **CSA** - scope and date of the view; Application Usage view (actors, processes, systems); Application Cooperation view (components and integrations); main flows as sequence diagrams; Information Structure view or data flows, marking personal data; interface list; constraints, known issues and technical debt; who confirmed the view.
- **FSA** - principles; target views - Application Cooperation at least, Layered as the overview; changes against the current state (new, changed, retired); key decisions (ADRs); non-functional targets; open questions.
- **SD** - an Application Usage view; besides components, flows, data and interfaces: the dependencies of each feature it covers and the earliest release in which each feature can run; Application Structure and Implementation and Deployment views where they help.
- **TSA** - starting state (CSA or previous TSA); what changes in this step; an Application Cooperation view of the state; the features that can run once the state is live; what runs in parallel and how traffic is routed; data migration; switch-over and rollback; what is retired; external dependencies.

## Procedure

1. **Inputs** - approved requirements (G3) or, for a CSA, the sources that describe today's landscape; the glossary for system names; the registers for technical decisions and questions.
2. **Coverage first** (SD and TSA) - map every in-scope requirement to a design element; unmapped requirements are gaps.
3. **Dependencies** (SD) - for each feature, list what it needs before it can run: components, interfaces, other features and external dependencies (`DEP-###` in the RAID Log), each hard or soft, with the release in which it is available. A feature can run in the first release in which all its hard dependencies are available, and its milestone may not be earlier; report a conflict to the Product Owner. Mirror the result in the **Executable Features** of that release's TSA.
4. **Views by viewpoint** - every architecture diagram is a view of one ArchiMate 3.2 viewpoint, chosen by the question it answers ([ArchiMate Viewpoints](../../knowledge/archimate-viewpoints.md)): a Mermaid `flowchart` with one `subgraph` per layer or location, the element type in every label and the relationship type on every arrow. Views beyond a document's own diagram are Architecture Views (TPL-AV). Interactions stay `sequenceDiagram`, case lifecycles `stateDiagram-v2`, detailed data models `erDiagram`. One diagram per block, with a caption naming the viewpoint. System names exactly as in the glossary. Where the architecture board requires official notation, also embed an export from an ArchiMate modelling tool.
5. **Non-functional checklist** - authentication and authorisation; secrets; privacy (minimisation, retention, masking); resilience (timeouts, retries, idempotency, ordering, duplicates, dead letters, fallback); performance and volumes; observability (logging, monitoring, alerting, audit trail); archiving; configurability; migration, coexistence and rollback.
6. **ADR** when a choice is significant, hard to reverse, affects other teams or deviates from a standard: context, drivers, at least two options with pros and cons, decision, consequences. Status `Proposed` until the user confirms acceptance; reference it from the Decision Register.
7. **Interface specification** field by field - `Source field`, `Target field`, `Type`, `Mandatory`, `Mapping rule`, `Example` (synthetic), `Notes` - plus error behaviour, versioning, security and volumes.
8. **Unknowns** - mark `[TBC]` with an open question; never fill gaps about existing systems with plausible guesses.
9. **Close** - check G4, bump the version, add a document-control row and run the Quality Reviewer.

## Gate G4 Checklist

- [ ] Every in-scope requirement mapped to a design element
- [ ] Interfaces specified with field mapping and error behaviour
- [ ] Non-functional checklist addressed, or marked not applicable with a reason
- [ ] Significant choices recorded as ADRs
- [ ] Every feature's dependencies listed with the release in which they are available; no feature planned before its earliest release
- [ ] Every architecture view names its ArchiMate viewpoint and uses only that viewpoint's elements, labelled with their types
- [ ] Migration, coexistence and rollback described
- [ ] No open blocking questions
