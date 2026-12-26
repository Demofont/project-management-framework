# AI Core

The single source of truth for every AI tool in this workspace: the framework rules, the agents (roles) and the skills (procedures) used to produce and maintain project documentation.

| Folder | Contents |
|---|---|
| `instructions/` | Rules for every task: [framework rules](instructions/framework.instructions.md), [Markdown Publishing Standard](instructions/markdown-publishing.instructions.md) and [Interaction Log](instructions/interaction-log.instructions.md) |
| `agents/` | One `.agent.md` file per role: responsibilities, deliverables, way of working, boundaries and handoffs |
| `skills/` | One folder per procedure, each with a `SKILL.md` |
| `knowledge/` | Domain knowledge shared by all projects, e.g. the [ArchiMate Viewpoints](knowledge/archimate-viewpoints.md). Project knowledge (Project Profile, glossary, stakeholders, context, Topic Map) lives in each project's `<ID_CODE> - 00 Project/` |

## Load Order

Follow these steps before starting any task:

1. Read this README.
2. Read every file in `instructions/`. They apply to every task.
3. Pick the agent: the one you were asked to act as, or the owner of the request in the Agents table below. If unsure, or the request spans several steps, start as the Delivery Lead. Read its file in `agents/` and work as that agent.
4. Follow the skill the agent links to for the task.
5. Read the project's Project Profile, Project Context, Glossary and Stakeholders in `<ID_CODE> - 00 Project/`. Without a Project Profile, use the 00-project-setup skill (it derives the abbreviation from the project name).
6. Start every new document from its template in `00 - Templates` ([catalogue](../00%20-%20Templates/README.md)). **Read the template file on disk** and keep that file's section headings and order exactly. Do not restore, reverse or soften a template the user has changed. For a template that is still pending, use the structure given in the skill.
7. When the task concerns the framework itself, end it with an entry in the [Interaction Log](instructions/interaction-log.instructions.md).

If a tool-specific file disagrees with this folder, this folder wins.

## Tool Entry Points

Each AI tool reads its own file in the workspace root, and every one of them only points to this README. Keep rules here and never in those files.

| Entry file | Read by |
|---|---|
| `.cursor/rules/ai-core.mdc` | Cursor (always applied) |
| `.github/copilot-instructions.md` | GitHub Copilot in VS Code, the CLI and github.com |
| `.vscode/settings.json` | VS Code: loads `agents/`, `instructions/` and `skills/` from this folder directly, so the agents appear in the Copilot agent picker with their handoffs |

To support another tool, copy the text of `.github/copilot-instructions.md` into the file that tool reads, such as `AGENTS.md`, `CLAUDE.md` or `GEMINI.md`. Tools other than VS Code do not discover the agents and skills here on their own; they reach them through steps 3 and 4 of the load order.

## Agents

| Agent | File | Use for |
|---|---|---|
| Delivery Lead | [delivery-lead.agent.md](agents/delivery-lead.agent.md) | Default entry point: project setup, what comes next, agendas, registers, gates, status reports |
| Meeting Scribe | [meeting-scribe.agent.md](agents/meeting-scribe.agent.md) | Transcripts into meeting summaries (G1) |
| Senior Business Analyst | [senior-business-analyst.agent.md](agents/senior-business-analyst.agent.md) | Business analysis per topic (G2), requirements and catalogues (G3) |
| Senior System Architect | [senior-system-architect.agent.md](agents/senior-system-architect.agent.md) | Architecture, solution designs, ADRs, interface specifications (G4); documentation of existing code |
| Senior QA Engineer | [senior-qa-engineer.agent.md](agents/senior-qa-engineer.agent.md) | Test plans, test scenarios, test reports and go/no-go advice (G6) |
| Product Owner | [product-owner.agent.md](agents/product-owner.agent.md) | Features, user stories and release scope (G5) |
| Senior Developer | [senior-developer.agent.md](agents/senior-developer.agent.md) | Technical refinement of user stories (G5) |
| Operations Lead | [operations-lead.agent.md](agents/operations-lead.agent.md) | Work instructions, runbooks, release notes, go-live plans (G7) |
| Quality Reviewer | [quality-reviewer.agent.md](agents/quality-reviewer.agent.md) | Independent review of any document against its gate; coverage checks |
| Publisher | [publisher.agent.md](agents/publisher.agent.md) | Readiness checks; publishing features, user stories and bugs as GitHub Issues; reporting issue status |

## Skills

| Skill | Lifecycle step | Used by |
|---|---|---|
| [00-project-setup](skills/00-project-setup/SKILL.md) | 00 (derive abbreviation, create or check project folders) | Delivery Lead |
| [01-meeting-summary](skills/01-meeting-summary/SKILL.md) | 01 | Meeting Scribe |
| [02-business-analysis](skills/02-business-analysis/SKILL.md) | 02 | Senior Business Analyst |
| [03-requirements](skills/03-requirements/SKILL.md) | 03 | Senior Business Analyst |
| [04-architecture](skills/04-architecture/SKILL.md) | 04 | Senior System Architect |
| [05-test-design](skills/05-test-design/SKILL.md) | 05 | Senior QA Engineer |
| [06-backlog](skills/06-backlog/SKILL.md) | 06 | Product Owner |
| [07-technical-refinement](skills/07-technical-refinement/SKILL.md) | 07 | Senior Developer |
| [08-operations-docs](skills/08-operations-docs/SKILL.md) | 08 | Operations Lead |
| [reverse-engineering](skills/reverse-engineering/SKILL.md) | - (after 00, feeds 02 and 04) | Senior System Architect; Delivery Lead, Operations Lead |
| [meeting-prep](skills/meeting-prep/SKILL.md) | - | Delivery Lead, Senior Business Analyst |
| [registers](skills/registers/SKILL.md) | - | Delivery Lead; every agent that changes a register item |
| [status-report](skills/status-report/SKILL.md) | - | Delivery Lead |
| [quality-review](skills/quality-review/SKILL.md) | - | Quality Reviewer; every agent before handover |
| [traceability](skills/traceability/SKILL.md) | - | Quality Reviewer; every agent that changes a traced item |
| [publish](skills/publish/SKILL.md) | - | Publisher |

The lifecycle and quality gates are in section 3 of the framework rules; document types and IDs in section 5.

## Workspace Support Files

| Path | Purpose |
|---|---|
| `01 - Project Management Framework/` | The framework as a project of its own (`id_code` PMF): the [Interaction Log](instructions/interaction-log.instructions.md) of AI work on the framework, one file per output in `PMF - 01 Business/PMF - 01 Meeting Notes/PMF - RAW/` |
| `99 - import/` | Incoming files waiting to be processed into framework documents, e.g. documents received from others |
| `99 - export/` | GitHub issue bodies as last published by the Publisher, used to detect edits made on GitHub |
| `.env.example` | The GitHub token key, for scripts that need one; `gh` and GitHub MCP servers sign in on their own. Copy to `.env` and fill in; `.env` is never committed |
