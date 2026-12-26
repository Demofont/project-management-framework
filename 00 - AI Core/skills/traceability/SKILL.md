---
name: traceability
description: "Maintain the Traceability Matrix and check coverage: follow each requirement from its sources (scenario, decision, meeting) through business rules, design, features, user stories and test scenarios to results and operational documents; find gaps and orphans per gate. Use for 'update the traceability matrix', 'coverage of <BR>', 'which requirements have no story or test?', 'trace <requirement>'."
argument-hint: "[project] update <document> | check [BR ID or release] | trace <requirement>"
---

# Traceability

Used by every agent that creates or changes a traced item, and by the Quality Reviewer to check coverage. The matrix is `<ID_CODE> - 01 Business/<ID_CODE> - 00 Registers/Traceability Matrix.md`, a single file that is never split.

## Columns

`Requirement` (`BR<ID_CODE>-NNN FR-##`), `Statement`, `Priority`, `Status`, `Source` (`BA… S-##`, `D-###`, `MTG-…`), `Rules` (`BRL-###`, `COM-###`), `Design` (SD section, IS, ADR), `Feature`, `Stories`, `Test scenarios` (`TS<ID_CODE>-NNN TS-##`), `Result`, `Operations` (WI, RB, KI), `Release`.

Data and non-functional requirements (`DR-##`, `NFR-##`) get rows too.

## Procedure - Update

1. After a document changes, update the row of every requirement it covers: add the new ID to its column and keep the others.
2. A superseded document or item stays in the matrix with its status; its replacement is added next to it.
3. Mirror the same links in the document's own Traceability section and in its `sources` and `related`.

## Procedure - Check

| Gate | Every in-scope requirement has |
|---|---|
| G3 | A source, and a catalogue entry for each rule or communication it uses |
| G4 | A design element |
| G5 | At least one user story (Must requirements) |
| G6 | At least one test scenario with a result; Must requirements passed |
| G7 | The operational documents it needs |

Report gaps (a requirement without its next link) and orphans (design, stories or tests that trace to no requirement) in a table `Requirement or item`, `Missing`, `Owner`.
