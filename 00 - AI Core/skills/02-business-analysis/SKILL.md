---
name: 02-business-analysis
description: "Lifecycle step 02 - from summaries to analysis: take the meeting summaries not yet in the analysis, match each topic to its business analysis document and update it - or, after asking the user, create a new one from template TPL-BA - add new open questions and action points and mark resolved ones Done. Per document: follow TPL-BA sections 1-6 exactly (Summary, Context and Problem Statement, Decisions, Open Questions, Action Points, Traceability); readiness for gate G2. Use for 'update the analysis from the new summaries', 'analyse <topic>', 'update the analysis with the meeting of <date>', 'is <topic> ready for requirements?'."
argument-hint: "[project] [topic, BA ID or summary]"
---

# Business Analysis

Used by the Senior Business Analyst. Lifecycle step 02, after [01-meeting-summary](../01-meeting-summary/SKILL.md). One document per topic; it grows with every meeting. `Draft` summaries are used without waiting for verification; the analysis stays `Draft`.

## Template is binding

Every business analysis is a filled copy of [TPL-BA](../../../00%20-%20Templates/01%20Business/02%20Analysis/TPL-BA%20Business%20Analysis.md). Keep sections **1–6 in that order**. Do not add, rename, reorder or drop top-level sections. Replace `{{ID_CODE}}` with the Project Profile `id_code`. Remove template guidance comments before review.

## Procedure

1. **Find new summaries** - without an argument: the summaries dated after the latest `MTG-` in the front matter `sources` of the analysis documents, oldest first; nothing new → say so and stop. With a topic, document or summary: only that one.
2. **Match topics** - per topic of a summary, find the analysis document by ID (front matter `topics`), title, content or the Topic Map if the project has one; write the matched IDs into the summary's `topics`.
3. **New topics** - collect the topics without a document and ask the user once: create a new document (proposed title), add to an existing document, or skip. As a subagent, report them instead. Create a confirmed one with the next `BA<ID_CODE>-NNN` as a flat file in `<ID_CODE> - 02 Business Analysis/` by copying TPL-BA; add it to the Topic Map if there is one.
4. **Gather evidence** - per document, oldest meeting first: the summaries that map to the topic, register items for the topic, the catalogues and related documents. Record each source in the front matter `sources` and in section 6 Traceability. Code baselines use `CODE-<repository>@<commit>` in `sources` (not the project id_code).
5. **Update the TPL-BA sections** (fill content; do not change headings):
   1. Summary (at most five lines) and the G2 readiness verdict.
   2. Context and problem: why it matters (effort, client impact, risk, compliance); as-is behaviour and scope boundaries; unresolved conflicts. Put process detail here as prose - not as extra numbered sections, swimlane diagrams, scenario matrices, rule tables or candidate-requirement tables.
   3. Decisions mirrored from the Decision Register.
   4. Open questions (rules below). Missing scenario outcomes and unresolved conflicts become open questions.
   5. Action points (rules below).
   6. Traceability table of source documents.
6. **Readiness (G2)** - tick the checklist and give the verdict in section 1: `Ready`, `Ready with exceptions` (list them) or `Not ready` (list the blockers).
7. **Close** - bump the version, add a document-control row with the sources, run the Quality Reviewer after substantial changes (template structure is a Critical finding if broken), report per document (updated or created, questions and actions added, items marked `Done`, `[TBC]` points) and name the next step: 03-requirements when G2 is passed, meeting preparation for blocking questions.

With several documents, update each in its own subagent; subagents mark `[TBC]` instead of asking.

## Open Questions and Action Points

Kept in sections 4 and 5 of the analysis document of their topic, in the TPL-BA columns - not in registers.

- **New** - next free `Q-###` or `A-###` across all analysis documents of the project (search the folder for `| Q-` or `| A-`); never reuse or renumber. Addressee or owner only when stated, otherwise `TBD`; due date only when stated; status `Open`.
- **Already there** - same meaning as an existing row → update that row instead of adding one.
- **Resolved** - the summary states the answer or that the action is complete → status `Answered` for a question, `Done` for an action; for a question, put the answer and the meeting ID (`MTG-YYYY.MM.DD`) in `Answer or notes`. Keep the row.
- **Several topics** - one ID, the same row in each related document; update all of them together.

## Quality Bar

- Structure matches TPL-BA (sections 1–6 only).
- Every statement has a source; proposals are labelled as proposals.
- Unhappy paths and exceptions are as explicit as the happy path (in Context and as open questions when outcomes are missing).
- Terms follow the glossary; new terms are added to it.
