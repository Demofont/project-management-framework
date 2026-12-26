---
name: reverse-engineering
description: "Reverse engineer an existing codebase into framework documentation when a system exists but its documents do not: pin a code baseline, inventory the code (manifests, infrastructure as code, CI/CD, routes, models, integrations, frontend journeys, tests, git history), and produce the as-is project knowledge (Project Context, Glossary, Stakeholders, Topic Map), a current-state architecture with ArchiMate views, interface specifications, retrospective ADRs, registers with findings, risks, dependencies and open questions, and optionally a runbook. Also refreshes the documents after code changes and checks documents against the code for drift. Use for 'reverse engineer <codebase>', 'document the existing code', 'as-is architecture from the code', 'update the documentation from the code', 'has the code drifted from the documents?'."
argument-hint: "[project] new <code path> | update <code path> | check <code path>"
---

# Reverse Engineering

Turns an existing codebase into the documents of the framework, so that a system built without them can enter the lifecycle. Led by the Senior System Architect; the Delivery Lead sets up the project and keeps the registers, the Operations Lead writes the runbook with the [08-operations-docs skill](../08-operations-docs/SKILL.md), and the Senior Business Analyst takes the as-is picture into business analysis.

| Mode | What it does | Writes |
|---|---|---|
| `new` | Pins a code baseline and produces the as-is documents below | New documents and register rows |
| `update` | Refreshes the documents for the changes between the baseline and a newer commit | Changed documents, a new baseline |
| `check` | Compares the documents with the code and lists drift | Nothing - proposes changes |

## Rules for Code as Evidence

These rules add to the framework rules; where code is the source, they apply to every statement.

- **Behaviour, not intent.** Code shows what a system does, never why. Rationale, business policy, owners, volumes and service levels are `[TBC]` with an open question until a person confirms them.
- **Code beats prose.** READMEs, comments, old documents and wikis are claims to verify. When they disagree with the code, the code wins and the disagreement is recorded as a pain point.
- **Pinned baseline.** Every statement holds for one commit. Record the baseline in the Project Context and cite it in `sources` as `CODE-<repository>@<short commit>`, e.g. `CODE-demo-app@1a2b3c4`. Refer to files by their path from the repository root in `code`, with a line range when it matters; do not link to code outside the documentation repository.
- **Wired up, not just present.** Only code that is reachable - registered routes, imported modules, applied infrastructure modules - goes into views and interfaces. Unused models, modules and services are technical debt, listed as such.
- **Committed is not deployed.** The code shows the intended deployment. What runs in each environment is an assumption (`AS-###`) until a person confirms it; branches that deploy different code are a finding.
- **No secrets, no personal data.** Never copy secret values, keys, tokens, connection strings, account or resource identifiers, or personal data from code, configuration, fixtures, logs or storage samples. Name the file and the key only. A secret found in the code is a `Critical` issue in the RAID Log and is reported to the user in the answer straight away.
- **Read-only.** Read files and git history only. Never change the codebase, install dependencies, build, run tests, deploy or call external services.

## Procedure - New

1. **Inputs** - the code path and the project. Without a Project Profile, create the project with [00-project-setup](../00-project-setup/SKILL.md) first and record the repository under `code_repositories`.
2. **Baseline** - record in the Project Context: repository and remote, branch, commit and date, uncommitted changes, first and last commit, branches with their last commit, contributors by handle, and how far deployment branches are behind. Exclude dependencies and build output (`node_modules`, `vendor`, `dist`, `build`, `coverage`, `.terraform`) from everything that follows.
3. **Inventory** - read in this order and note each finding with its file path:

   | Order | Read | To learn |
   |---|---|---|
   | 1 | READMEs and documentation folders | Claims to verify, the product's own words |
   | 2 | Manifests and configuration: package files, environment examples (keys only), container files | Components, technologies, configuration and external services |
   | 3 | Infrastructure as code, deployment scripts, CI/CD workflows | Environments, hosting, network, secrets handling, delivery |
   | 4 | Backend entry points, routing, middleware | Provided interfaces, authentication and authorisation, limits |
   | 5 | Models, schemas, migrations, storage layouts | Data objects, system of record, personal data |
   | 6 | Services and outbound clients | Integrations, error handling, timeouts, retries |
   | 7 | Frontend routes, pages, state, API clients | User journeys, actors, calls to the backend, mismatches |
   | 8 | Tests and coverage reports | What is verified, and what is not |
   | 9 | Git history | Age, activity, themes of recent work |

   For a large codebase, inventory each area (backend, frontend, infrastructure) in its own subagent; check every claim a subagent returns against the code before writing it down.

4. **Map to documents** - put each finding where it belongs:

   | Code signal | Goes to |
   |---|---|
   | Pages, routes, menus, UI copy | CSA section 3 Business Context; Topic Map; Glossary |
   | Authentication, guards, roles, identity provider | Application Usage view (actors); security findings |
   | Deployable units and their technologies | CSA section 4; Application Structure view per main application |
   | Outbound clients, SDKs, third-party environment keys | CSA section 5; one IS per external interface; `DEP-###` |
   | Routes, controllers, OpenAPI definitions | One IS per provided API; CSA section 5 |
   | Models, schemas, storage layouts | CSA section 6; Information Structure view with an `erDiagram`; an IS when another component reads the layout |
   | Infrastructure as code, deployment scripts, CI/CD | Implementation and Deployment view; runbook |
   | Technology choices that are hard to reverse | Retrospective ADR |
   | Dead code, disagreements, missing controls, low coverage | CSA section 8; RAID Log |
   | Anything the code cannot show | `[TBC]` with `Q-###`, or `AS-###` |

5. **Project knowledge** - fill the Project Context (goal in the product's own words, scope, systems, environments, code baseline, existing documentation), the Glossary (domain terms from models, APIs and UI labels; abbreviations; naming variants), the Stakeholders (only roles and parties evidenced in the code: repository owner, contributors by handle, suppliers; everyone else `TBD`) and the Topic Map (one topic per user-facing capability).
6. **Current-state architecture** - one CSA (TPL-CSA) for the system, with main flows as `sequenceDiagram` blocks in section 5, and Architecture Views (TPL-AV) as flat files in the same Current State Architecture folder: at least Application Usage, Application Cooperation, Information Structure and Implementation and Deployment; Application Structure for each main application. Follow [ArchiMate Viewpoints](../../knowledge/archimate-viewpoints.md).
7. **Interfaces** - one IS (TPL-IS) per API the system provides, per external system it calls, and per file or storage layout another component depends on: operations as implemented, data structures, errors, authentication, limits. Differences between the interface's own documentation (e.g. an OpenAPI file) and its implementation are listed in the IS.
8. **Retrospective ADRs** - one ADR (TPL-ADR) per significant choice visible in the code. Context and decision as the code shows them; options are the implemented one plus alternatives evidenced in the code, history or documents (unused modules, abandoned branches, README plans), otherwise `Not recorded [TBC]`; drivers and deciders `[TBC]`. Status `Proposed` until the user confirms; mirrored in the Decision Register as `Proposed`.
9. **Findings to registers** - follow the [registers skill](../registers/SKILL.md): security, privacy, resilience and operability findings as RAID issues (present now) or risks (may happen), each with its evidence path and a proposed response; external services as `DEP-###`; facts about the running environments as `AS-###`; unknowns as `Q-###` in the Open Questions Register until business analyses exist, then move each topic's questions and actions into that topic's analysis and leave only project-level items in the registers. The Traceability Matrix stays empty: as-built behaviour is not a requirement until the Senior Business Analyst proposes it and it is agreed.
10. **Operations** - when deployment scripts exist, hand over to the Operations Lead for a runbook (RB) built from them: deployment, health checks, restart and recovery per failure mode; contacts and alert routing `[TBC]`.
11. **Close** - run the checklist below and the Quality Reviewer, and report: critical findings first, documents created as links, what the code could not answer, and the next steps - the Senior Business Analyst for as-is business analysis per topic, the Senior QA Engineer for a test baseline, the Delivery Lead for a meeting to confirm the documents.

## Procedure - Update

1. List the commits and changed files between the baseline and the new commit (`git log`, `git diff --stat`).
2. Map the changed paths to the affected documents with the table in step 4, and update them; RAID items fixed by the change are `Closed` with the commit as source.
3. Record the new baseline in the Project Context and in the `sources` of each updated document; bump versions and add document-control rows.

## Procedure - Check

Compare each document with the code at the current commit; change nothing. Report a table `Document`, `Statement`, `Code says`, `Evidence`, `Proposed change`, and propose an update when the drift is material.

## Checklist

- [ ] Baseline recorded in the Project Context and cited in the `sources` of every document
- [ ] Every component, interface, data object and flow traces to a file path
- [ ] Views and interfaces show wired-up code only; dead code listed as technical debt
- [ ] Disagreements between documentation, comments and code recorded
- [ ] Deployed state marked as assumptions; branch differences recorded
- [ ] No secret values, identifiers or personal data copied into any document
- [ ] Everything the code cannot show is `[TBC]` with a question, or an assumption
- [ ] ADRs `Proposed` and mirrored in the Decision Register
- [ ] Critical findings reported to the user in the answer
