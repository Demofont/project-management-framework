---
id: "BR{{ID_CODE}}-{{NNN}}"
title: "{{Feature}}"
type: business-requirements
status: Draft                   # Draft | In Review | Approved (gate G3) | Superseded
version: "0.1"
owner: "{{Name}}"
approvers: ["{{Business process owner}}", "{{Operations}}", "{{Product Owner}}"]
increment: "{{Increment 1}}"
last_updated: "{{YYYY-MM-DD}}"
sources: ["BA{{ID_CODE}}-{{NNN}}", "D-{{###}}"]
related: ["SD{{ID_CODE}}-{{NNN}}", "FE{{ID_CODE}}-{{NNN}}", "TS{{ID_CODE}}-{{NNN}}"]
---

# BR{{ID_CODE}}-{{NNN}} - {{Feature}}

<!--
  Placeholders: {{ID_CODE}} is the project id_code from the Project Profile (e.g. UNI).
  Do not confuse with CODE-<repository>@<commit>, which cites source code in sources.
  Keep every numbered section below, in this order. Remove this comment and guidance comments before review.
-->

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | BA{{ID_CODE}}-{{NNN}} |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business process owner | {{Name}} | Open | - |
| Operations | {{Name}} | Open | - |
| Product Owner | {{Name}} | Open | - |

## 1. Purpose

<!-- What this feature delivers and for whom, in three to five sentences. -->

{{Purpose}}

## 2. Scope

| In scope | Out of scope (and where it goes) |
|---|---|
| {{Item}} | {{Item - other increment or feature}} |

## 3. Functional Requirements

<!-- Atomic and testable: one behaviour per requirement, with an observable outcome. Priority: Must, Should, Could, Won't (this increment). -->

| ID | Title | Actor or System | Behaviour and Rationale | Priority |
|---|---|---|---|---|
| FR-01 | {{Title}} | As {{actor or system}} | The {{actor}} shall {{behaviour}} when {{condition}}, so that {{business value}}. Source: {{BA… S-## / D-###}} | {{Must}} |

## 4. Non-Functional Requirements

<!-- Cover audit trail, archiving and retention, configurability, privacy and security, performance and volumes, availability, monitoring and reporting, and accessibility for user interfaces. Make each measurable. -->

| ID | Category | Requirement | Measure or acceptance | Priority |
|---|---|---|---|---|
| NFR-01 | Audit trail | {{Requirement}} | {{Measure}} | {{Must}} |
| NFR-02 | Archiving and retention | {{Requirement}} | {{Measure}} | {{Must}} |
| NFR-03 | Configurability | {{Requirement}} | {{Measure}} | {{Should}} |
| NFR-04 | Privacy and security | {{Requirement}} | {{Measure}} | {{Must}} |
| NFR-05 | Performance and volumes | {{Requirement}} | {{Measure}} | {{Must}} |
| NFR-06 | Availability | {{Requirement}} | {{Measure}} | {{Should}} |
| NFR-07 | Monitoring and reporting | {{Requirement}} | {{Measure}} | {{Should}} |
| NFR-08 | Accessibility | {{Requirement}} | {{Measure}} | {{Could}} |

## 5. Traceability

<!-- Sources this specification was generated from, and the design, tests and stories that implement it ("-" until they exist). -->

| Requirement | Source | Document | Design | Test | Story |
|---|---|---|---|---|---|
| FR-01 | {{S-## / D-###}} | [BA{{ID_CODE}}-{{NNN}} - {{Topic}}]({{Relative path}}) | {{SD ID and section}} | {{TS ID}} | {{US ID}} |
