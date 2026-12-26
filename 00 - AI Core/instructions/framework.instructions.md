---
description: "Documentation framework rules: principles, agents and skills, lifecycle and quality gates, folder structure, document types and IDs, statuses and versions, registers, traceability and writing."
applyTo: "**"
---

# Documentation Framework - Rules

These rules apply to every agent, skill and person writing project documentation in this workspace. Agents and skills add detail; when they disagree with these rules, these rules win.

## 1. Principles

- **Markdown is the source.** Every document is Markdown in this repository and is read here, on GitHub or in Obsidian; features, user stories and bugs are also published as GitHub Issues. Both follow the [Markdown Publishing Standard](markdown-publishing.instructions.md).
- **Evidence first.** Every statement traces to a source: a transcript timestamp, a meeting summary, a decision, another document or code at a pinned commit. Proposals are labelled as proposals.
- **Never guess.** Unknowns are marked `[TBC]` with an open question. Figures, owners, dates and the behaviour of existing systems are never invented.
- **Define once, refer by ID.** Registers and catalogues define each item once; documents refer to it by ID.
- **Agents draft, people decide.** Agents create and update drafts; people verify, approve and accept.
- **No client personal data** in documents, diagrams, examples or test data.
- **Framework work is logged.** Every AI interaction about the framework itself is recorded in the framework project's meeting notes, following the [Interaction Log](interaction-log.instructions.md).

## 2. Agents and Skills

Agents are roles; skills are the procedures they follow. Agents are in `00 - AI Core/agents/`, skills in `00 - AI Core/skills/`.

| Agent | Responsibility | Skills |
|---|---|---|
| Delivery Lead | Project setup, agendas, registers, status, gates | 00-project-setup, meeting-prep, registers, status-report |
| Meeting Scribe | Meeting summaries from transcripts | 01-meeting-summary |
| Senior Business Analyst | Business analysis, requirements, business rules and communications | 02-business-analysis, 03-requirements |
| Senior System Architect | Architecture, solution design, decisions and interfaces; documentation of existing code | 04-architecture, reverse-engineering |
| Senior QA Engineer | Test plans, test scenarios, test reports and go/no-go advice | 05-test-design |
| Product Owner | Features, user stories and release scope | 06-backlog |
| Senior Developer | Technical refinement of user stories | 07-technical-refinement |
| Operations Lead | Operational documents and operational readiness | 08-operations-docs |
| Quality Reviewer | Reviews against the gates and these rules | quality-review, traceability |
| Publisher | Readiness checks; publication of features, user stories and bugs as GitHub Issues | publish |

Every agent that changes a register item or a traced requirement also follows the registers and traceability skills.

## 3. Lifecycle and Quality Gates

| Step | Skill | Input | Output | Gate |
|---|---|---|---|---|
| 00 | 00-project-setup | Project name (abbreviation derived automatically) | Project folder, Project Profile, knowledge files, empty registers | - |
| 01 | 01-meeting-summary | Transcripts | Meeting summaries | G1 |
| 02 | 02-business-analysis | Meeting summaries | One business analysis per topic | G2 |
| 03 | 03-requirements | Business analysis | Business requirements, Business Rules and Communication Catalogues | G3 |
| 04 | 04-architecture | Business requirements | Architecture, solution designs, ADRs, interface specifications | G4 |
| 05 | 05-test-design | Requirements, design, stories | Test plans, test scenarios, test reports | G6 |
| 06 | 06-backlog | Requirements and design | Features and user stories | G5 |
| 07 | 07-technical-refinement | User stories and design | Technical notes and tasks | G5 |
| 08 | 08-operations-docs | Design, release scope, test report | Work instructions, runbooks, release notes, go-live plan | G7 |

Steps 04 to 07 run in parallel once their inputs exist. A step may start before the previous gate is passed when the user accepts it; the document then states which input is not yet approved.

An existing system without documents enters after step 00 through the reverse-engineering skill: it documents the current state from the code - architecture, interfaces, retrospective ADRs and register items - which then feeds steps 02 and 04. As-built behaviour becomes a requirement only through steps 02 and 03.

Every document lives in the repository and is read on GitHub or in Obsidian; features, user stories and bugs are also published as GitHub Issues.

| Gate | Document | Passed when | Approved by (default) |
|---|---|---|---|
| G1 Summary verified | Meeting summary | Matches the transcript; every decision, action and question has a timestamp; owners named or `TBD`; no client personal data | Meeting facilitator |
| G2 Ready for requirements | Business analysis | Scope and increment agreed; problem and as-is clear; no blocking questions; conflicts resolved or raised as questions | Business process owner, OPS |
| G3 Requirements approved | Business requirements | Structure matches TPL-BR; each requirement atomic, testable, prioritised and sourced; catalogues updated | Business process owner, Product Owner |
| G4 Design approved | Architecture, solution design, ADR, interface specification | Every in-scope requirement mapped; interfaces specified; feature dependencies stated with the release in which they are available; security, privacy, resilience, audit and operability addressed; significant choices recorded as ADRs | Architect |
| G5 Ready for development | Features and user stories | Definition of Ready met; Gherkin acceptance criteria; every Must requirement covered; technical refinement done | Product Owner, development team |
| G6 Go/No-Go | Test report | All Must requirements tested and passed; no open severity 1-2 defects without an accepted workaround; residual risks accepted | Go/No-Go forum |
| G7 Operational readiness | Work instructions, runbook, release notes, go-live plan | Instructions published and users trained; monitoring and support ready; rollback defined; hypercare staffed | OPS lead, release management |

The Project Profile may name other approvers.

## 4. Where Things Live

```text
<workspace>/
├── 00 - AI Core/                                Shared: agents, instructions, skills
├── 00 - Templates/                              Shared: document templates (catalogue in README.md)
├── 01 - Project Management Framework/           The framework as a project of its own (reserved root `01`; id_code PMF)
│   └── PMF - 01 Business/…/PMF - RAW/           Interaction Log: one file per framework output |
└── <ID_CODE> - <Project name>/                  One folder per project (abbreviation, not a sequence number)
    ├── <ID_CODE> - 00 Project/                  Project Profile, Glossary, Stakeholders, Project Context, Topic Map, status reports
    ├── <ID_CODE> - 01 Business/
    │   ├── <ID_CODE> - 00 Registers/            Action, Open Questions and Decision registers, RAID Log, Traceability Matrix
    │   ├── <ID_CODE> - 01 Meeting Notes/
    │   │   ├── <ID_CODE> - Agendas/
    │   │   ├── <ID_CODE> - RAW/                 Transcripts - read-only
    │   │   └── <ID_CODE> - Summaries/
    │   ├── <ID_CODE> - 02 Business Analysis/
    │   └── <ID_CODE> - 03 Business Requirements/ Specifications, Business Rules Catalogue, Communication Catalogue
    ├── <ID_CODE> - 02 Architecture/
    │   ├── <ID_CODE> - 01 Current State Architecture/
    │   ├── <ID_CODE> - 02 Future State Architecture/
    │   ├── <ID_CODE> - 03 Transition States/
    │   └── <ID_CODE> - 04 Solution Design/      Solution designs, ADRs, interface specifications
    ├── <ID_CODE> - 03 Testing/
    │   ├── <ID_CODE> - 01 Test Plans/
    │   ├── <ID_CODE> - 02 Test Scenarios/
    │   └── <ID_CODE> - 03 Test Reports/
    ├── <ID_CODE> - 04 Development/
    │   ├── <ID_CODE> - 01 Features/
    │   └── <ID_CODE> - 02 User Stories/         One folder per feature
    └── <ID_CODE> - 05 Operations/
        ├── <ID_CODE> - 01 Work Instructions/
        ├── <ID_CODE> - 02 Runbooks/
        ├── <ID_CODE> - 03 Maintenance Instructions/
        ├── <ID_CODE> - 04 Known Issues/
        ├── <ID_CODE> - 05 Release Notes/
        ├── <ID_CODE> - 06 Risk Response Plans/
        └── <ID_CODE> - 07 Go-Live Plans/
```

- **Abbreviation, not a sequence number.** `<ID_CODE>` is the project abbreviation from the Project Profile (`folder_prefix` and `id_code` are the same value, e.g. `UNI`). Derive it with the [00-project-setup](../skills/00-project-setup/SKILL.md) skill. Never use `02`, `03`, … as the folder prefix for a delivery project; those numbers are reserved for the shared `00` / framework `01` folders at the workspace root.
- **Project Profile** (`<ID_CODE> - 00 Project/Project Profile.md`): project name, folder prefix, ID code, gate approvers, Definition of Ready and Done, GitHub repository, milestones and project board. Read it before working on a project; if it is missing, ask for the values you need. New projects are created with the 00-project-setup skill.
- **Templates are binding.** Every new or regenerated document is a filled copy of its template in `00 - Templates` **as that file stands now**. Open and read the template before writing; do not rely on a remembered outline, an older chat, a skill summary or a prior document. Keep the template's section headings and order; do not add, rename, reorder or drop top-level sections. Do not put content under headings the template does not have. Guidance HTML comments in the template are removed before review; placeholders such as `{{ID_CODE}}` are replaced with Project Profile values.
- **Never change a template to match a document.** If a document disagrees with its template, change the document. If the user has edited a template (or any other file), that edit is authoritative — do not argue with it, reverse it, restore an older version from history, backup, sync or another chat, or "mitigate" the change by rewriting the template or the skill to bring the old outline back. Skills and agents describe *how* to fill the current template; when they disagree with the template file on disk, the template wins and the skill or agent text must be updated to match — not the other way around.
- Numbered documents are flat Markdown files `<ID> - <Title>.md` in their type folder (e.g. `BAUNI-001 - Alpha-Test Subscription.md` directly under `<ID_CODE> - 02 Business Analysis/`). Titles use Title Case and no special characters except `-`. Put attachments (diagrams, exports, evidence) beside the file or in a sibling folder named after the document only when attachments exist. Exception: user stories are files in a folder per feature, `<Feature ID> - <Feature title>/`.
- Registers and catalogues are single files and are never split.

## 5. Document Types and IDs

Document ID: `<TYPE><ID_CODE>-NNN` - type code, project `id_code` from the Project Profile, three-digit sequence, e.g. `BRUNI-004`. Take the highest existing number of the type and add one; never reuse or renumber. Templates use the placeholder `{{ID_CODE}}` for this value.

| Code | Document | Owner |
|---|---|---|
| AGD / MTG | Meeting agenda / meeting summary | Delivery Lead / Meeting Scribe |
| BA / BR | Business analysis / business requirements specification | Senior Business Analyst |
| CSA / FSA / TSA / AV | Current-state / future-state / transition-state architecture / architecture view | Senior System Architect |
| SD / ADR / IS | Solution design / architecture decision record / interface specification | Senior System Architect |
| FE / US | Feature / user story | Product Owner |
| TP / TS / TR | Test plan / test scenarios / test report and go/no-go | Senior QA Engineer |
| WI / RB / MI | Work instruction / runbook / maintenance instruction | Operations Lead |
| KI / RN / RRP / GL | Known issues / release notes / risk response plan / go-live and hypercare plan | Operations Lead |

Meeting files are named by date: summary `YYYY.MM.DD.md`, agenda `YYYY.MM.DD - Agenda.md`; a second meeting on one day adds ` - <Meeting name>`. Registers and catalogues have fixed names, e.g. `Decision Register.md`.

| Item | ID | Lives in |
|---|---|---|
| Action / open question / decision | `A-###` / `Q-###` / `D-###` | Registers |
| Risk / assumption / issue / dependency | `R-###` / `AS-###` / `I-###` / `DEP-###` | RAID Log |
| Business rule / communication | `BRL-###` / `COM-###` | Catalogues |
| Scenario / candidate requirement | `S-##` / `CRQ-##` | Business analysis |
| Functional / data / non-functional requirement | `FR-##` / `DR-##` / `NFR-##` | Business requirements |
| Test scenario | `TS-##` | Test scenarios |

Cite items with their document or meeting: `BRUNI-004 FR-03`, `MTG-2026.11.02 [00:06:45]`.

**Code citations are not the project id_code.** When a statement comes from a repository, cite it in `sources` as `CODE-<repository>@<short commit>`, e.g. `CODE-universale@68e6d73`, and name the path from that repository root in the text, e.g. `src/server.ts`. The `CODE-` prefix marks a codebase baseline; the project abbreviation in document IDs is `id_code` only (e.g. `UNI` in `BAUNI-001`).

## 6. Statuses and Versions

| Artefact | Statuses |
|---|---|
| Meeting summary | `Draft` → `Verified` |
| Agenda | `Draft` → `Sent` |
| Documents and catalogues | `Draft` → `In Review` → `Approved` → `Superseded` |
| ADR | `Proposed` → `Accepted` / `Rejected` → `Superseded` |
| Action | `Open`, `In Progress`, `Done`, `Cancelled` |
| Open question | `Open`, `Answered`, `Closed`, `Parked` |
| Decision | `Proposed`, `Agreed`, `Superseded`, `Rejected` |
| Requirement | `Draft`, `Agreed`, `Deferred`, `Rejected` |
| Business rule / communication | `Draft`, `Agreed`, `Implemented`, `Retired` |
| Test scenario | `Not run`, `Passed`, `Failed`, `Blocked` |
| Feature dependency (solution design) | `Open`, `Met` |
| GitHub issue | `Open` or `Closed` and the project board status - GitHub is master once published |

Versions: `0.x` while in draft, `1.0` on first approval, `1.x` for changes after approval, next major version on a scope change. Every change adds a document-control row with date, author, change and sources.

## 7. Registers and Traceability

- Action Register, Open Questions Register, Decision Register, RAID Log and Traceability Matrix live in `<ID_CODE> - 01 Business/<ID_CODE> - 00 Registers/`.
- Log a decision only on explicit agreement; a direction pending analysis is `Proposed`; opinions and proposals are not decisions.
- Documents mirror register status. When they differ, the register wins and the document is corrected.
- Upstream links go in front matter `sources` and in source columns; downstream links in `related`. The Traceability Matrix follows each requirement to design, story, test and operations.

## 8. Writing

- British English, concise and neutral. Use the project glossary; resolve people with the stakeholder list.
- Dates `YYYY-MM-DD` in metadata and tables; `YYYY.MM.DD` in meeting file names.
- Owners only from an explicit commitment or assignment - otherwise `TBD`.
- After producing or updating a document, name the next step and the agent that takes it.
