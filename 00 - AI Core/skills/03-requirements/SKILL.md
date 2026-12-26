---
name: 03-requirements
description: "Turn a business analysis that passed gate G2 into a Business Requirements Specification from template TPL-BR (sections 1-5 exactly as in the template file): Purpose, Scope, Functional Requirements (FR-##), Non-Functional Requirements (NFR-##) with MoSCoW priority, and Traceability; maintain the Business Rules Catalogue (BRL-###) and the Communication Catalogue (COM-###); check gate G3. Use for 'write requirements for <topic>', 'update the BR', 'add a business rule', 'communication catalogue', 'is the BR ready for G3?'."
argument-hint: "[project] <BA or BR ID> | rule <BRL-###> | communication <COM-###>"
---

# Requirements

Used by the Senior Business Analyst.

## Template is binding

Every business requirements specification is a filled copy of [TPL-BR](../../../00%20-%20Templates/01%20Business/03%20Requirments/TPL-BR%20Business%20Requirements.md). **Read that file before writing.** Keep only the sections it defines, in that order (currently **1–5**: Purpose, Scope, Functional Requirements, Non-Functional Requirements, Traceability). Do not add, rename, reorder or drop top-level sections. Do **not** add separate Acceptance Criteria, Data Requirements or Open Items headings — those are not in TPL-BR; acceptance criteria belong in user stories (G5), open questions stay in the BA and registers. Replace `{{ID_CODE}}` with the Project Profile `id_code`. Remove template guidance comments before review. If this skill ever disagrees with the template file, the template wins — update this skill; never change the template to match this skill or existing documents.

## Procedure

1. **Check the input** - the business analysis should be `Approved` (G2). If it is not, continue only when the user accepts that, and record the exception in Document Control (do not invent an Open Items section).
2. **Find or create the document** - one specification per feature: next `BR<ID_CODE>-NNN` as a flat file in `<ID_CODE> - 03 Business Requirements/`, by copying TPL-BR.
3. **Write the requirements** from the candidate requirements into section 3:
   - Statement: "The <actor or system> shall <behaviour> when <condition>." - one behaviour per requirement.
   - Rationale, business rules used and source (`BA… S-##`, `D-###`, `MTG-…`) in the Behaviour and Rationale cell.
   - Priority `Must`, `Should`, `Could` or `Won't (this increment)`.
4. **Non-functional requirements** - section 4: go through audit trail, archiving and retention, configurability, privacy and security, performance and volumes, availability, monitoring and reporting, and accessibility for user interfaces. Make each one measurable; set MoSCoW priority.
5. **Catalogues** - add or update rules and communications; each is defined once and referenced by ID. Templates TPL-BRC and TPL-COM; until they exist, use these columns:

   | Catalogue | Columns |
   |---|---|
   | Business Rules Catalogue | `ID`, `Category`, `Rule`, `Scope`, `Outcome when the rule fires`, `Parameter`, `Increment`, `Status`, `Source` |
   | Communication Catalogue | `ID`, `Trigger`, `Rules`, `Recipient`, `Channel`, `Language`, `Template`, `Content owner`, `Legal review`, `Archived`, `Increment`, `Status`, `Source` |

6. **Traceability** - section 5 with the sources; design, story and test stay `-` until those exist. Trace FR and NFR rows only (no DR rows unless the template gains them). Update the Traceability Matrix ([traceability skill](../traceability/SKILL.md)).
7. **Close** - check G3, bump the version, add a document-control row, run the Quality Reviewer (template structure is a Critical finding if broken), and name the next step: 04-architecture, then 05-test-design and 06-backlog.

## Requirement Quality

| Check | Reject when |
|---|---|
| Structure | Sections do not match TPL-BR as on disk |
| Atomic | Two behaviours joined by "and" or "or" |
| Unambiguous | Words such as "appropriate", "fast", "user-friendly", "etc.", "where possible" |
| Testable | No observable outcome or no measure |
| Solution-neutral | A design is prescribed without being a stated constraint |
| Sourced | No meeting, decision or analysis reference |
| Consistent | Contradicts a rule, a decision or another requirement |
