---
name: 00-project-setup
description: "Set up a new project in the documentation framework, or check an existing project against the standard: derive the project abbreviation (id_code / folder_prefix) from the full project name, create the project folder and all phase folders prefixed with that abbreviation, Project Profile, glossary, stakeholders, project context, topic map and empty registers. Use for 'new project', 'onboard a project', 'create the project structure', 'check the project structure', 'project profile', 'what is the abbreviation for', 'derive id_code'."
argument-hint: "new <project name> | check <project folder> | abbreviate <project name>"
---

# Project Setup

Creates a project with the standard structure from the [framework rules](../../instructions/framework.instructions.md) (section 4), or checks an existing project against it. Used by the Delivery Lead.

| Mode | What it does | Writes |
|---|---|---|
| `new` | Derives the abbreviation, creates the project folder, all subfolders, the Project Profile, the project knowledge files and empty registers | New files only |
| `check` | Lists missing or misnamed folders and files and empty Project Profile values | Nothing - proposes changes |
| `abbreviate` | Proposes `id_code` / `folder_prefix` from a project name and checks uniqueness | Nothing |

Never rename, move or delete anything in an existing project without the user's explicit confirmation.

## Abbreviation (id_code and folder_prefix)

`folder_prefix` and `id_code` are the **same** value: a short project abbreviation, not a workspace sequence number.

| Field | Role | Example for Universale |
|---|---|---|
| `folder_prefix` | Starts every project folder name | `UNI` → `UNI - Universale/`, `UNI - 01 Business/` |
| `id_code` | Part of every document ID | `UNI` → `BAUNI-001`, `PRF-UNI` |

Do **not** use `01`, `02`, `03` as the prefix. Those numbers are only for shared framework folders (`00 - AI Core`, `00 - Templates`, `01 - Project Management Framework`). Delivery projects use their abbreviation.

### Derivation rules

From the full project name, derive one abbreviation and use it. Do **not** ask the user to choose or confirm the code on every new project. Only ask if derivation is ambiguous after lengthening, or if the user already named a different valid code in the request.

1. **Strip** legal suffixes and filler words: `Ltd`, `Limited`, `Inc`, ` GmbH`, `BV`, `the`, `a`, `of`, `and`, `&`.
2. **Multi-word name** (two or more significant words left): take the **initial of each** significant word, uppercase. Example: `Mind Craft Studio` → `MCS`. Prefer 3–4 letters; if more than 8 initials, keep the first 8 and note the truncation. If the result is shorter than 3 characters, lengthen automatically (next letters of the first word, or a letter from the next syllable) until it meets rule 4 - e.g. `Minds Craft` → `MC` → `MIC`.
3. **Single-word name**: take the **first three letters**, uppercase. Example: `Universale` → `UNI`, `Harmonia` → `HAR`. If the word is already three to eight letters and the user explicitly asks for the whole word, the whole word uppercased is allowed (e.g. `DEMO`).
4. **Letters only**: A–Z and optionally digits; no spaces or punctuation. Length **3–8**.
5. **Uniqueness**: search every Project Profile for `folder_prefix:` and `id_code:`. If the derived code collides, lengthen (next letters of the single word, or add a letter from the next syllable) and retry; never invent a random code.
6. **Apply**: for `new` mode, create the project root `<ID_CODE> - <Project name>/` with the derived code. State the chosen code and root path in the Done report. If the user supplied a different code that still passes rules 4–5, use that instead.

`abbreviate` mode stops after step 5 with the derived code table and does not create folders. `new` mode creates immediately with the derived (or user-supplied) code.

## Procedure - New Project

1. Collect the inputs and ask for anything missing:

   | Input | Example | Rule |
   |---|---|---|
   | Project name | Universale | Title Case |
   | ID code / folder prefix | UNI | Derived above (or user-supplied if valid); same value for both fields; do not ask for confirmation by default |
   | Gate approvers | Names per gate | Business process owner, Product Owner, architect, OPS lead, Go/No-Go forum |
   | GitHub | Repository (`owner/name`), default branch, project board (optional) | Optional now - needed before the first issues are published |
   | Code repositories | Existing code to document (`owner/name`) | Optional - for an existing system; documented with the [reverse-engineering skill](../reverse-engineering/SKILL.md) |

2. Check that no existing project uses the prefix or ID code: search `folder_prefix:` and `id_code:` in the Project Profiles of the other project folders.
3. Create the folder tree from the framework rules, section 4, with `<ID_CODE>` filled in as the prefix:

   ```text
   <ID_CODE> - <Project name>/
   ├── <ID_CODE> - 00 Project/
   ├── <ID_CODE> - 01 Business/
   │   ├── <ID_CODE> - 00 Registers/
   │   ├── <ID_CODE> - 01 Meeting Notes/
   │   │   ├── <ID_CODE> - Agendas/
   │   │   ├── <ID_CODE> - RAW/
   │   │   └── <ID_CODE> - Summaries/
   │   ├── <ID_CODE> - 02 Business Analysis/
   │   └── <ID_CODE> - 03 Business Requirements/
   ├── <ID_CODE> - 02 Architecture/
   │   ├── <ID_CODE> - 01 Current State Architecture/
   │   ├── <ID_CODE> - 02 Future State Architecture/
   │   ├── <ID_CODE> - 03 Transition States/
   │   └── <ID_CODE> - 04 Solution Design/
   ├── <ID_CODE> - 03 Testing/
   │   ├── <ID_CODE> - 01 Test Plans/
   │   ├── <ID_CODE> - 02 Test Scenarios/
   │   └── <ID_CODE> - 03 Test Reports/
   ├── <ID_CODE> - 04 Development/
   │   ├── <ID_CODE> - 01 Features/
   │   └── <ID_CODE> - 02 User Stories/
   └── <ID_CODE> - 05 Operations/
       ├── <ID_CODE> - 01 Work Instructions/
       ├── <ID_CODE> - 02 Runbooks/
       ├── <ID_CODE> - 03 Maintenance Instructions/
       ├── <ID_CODE> - 04 Known Issues/
       ├── <ID_CODE> - 05 Release Notes/
       ├── <ID_CODE> - 06 Risk Response Plans/
       └── <ID_CODE> - 07 Go-Live Plans/
   ```

4. Create the files below from their templates in `00 - Templates`. When a template does not exist yet, use the structure given here and write `[template pending]` in the document-control row. Substitute `{{ID_CODE}}` with the derived (or user-supplied) id_code. Never leave `{{ID_CODE}}` or the old `{{CODE}}` placeholder in a generated file.

   | File | Folder | Content |
   |---|---|---|
   | `Project Profile.md` | `00 Project` | Front matter and sections below |
   | `Glossary.md` | `00 Project` | Terms and abbreviations; known transcription errors; speaker labels |
   | `Stakeholders.md` | `00 Project` | People (name, role, what to ask them); teams and forums |
   | `Project Context.md` | `00 Project` | Goal, scope, channels, systems, increments - updated after decisions |
   | `Topic Map.md` | `00 Project` | `Topic`, `Business analysis`, `Business requirements`, `Keywords`, `Not this topic` |
   | `Action Register.md`, `Open Questions Register.md`, `Decision Register.md`, `RAID Log.md` | `01 Business/00 Registers` | Empty tables with the columns of the [registers skill](../registers/SKILL.md) |
   | `Traceability Matrix.md` | `01 Business/00 Registers` | Columns of the [traceability skill](../traceability/SKILL.md) |

5. Report the created folders and files as links, the Project Profile values still empty, and the next steps: fill the glossary and stakeholder list, save the first transcripts in the RAW folder, complete the GitHub values before the first issues are published; for an existing codebase, hand over to the Senior System Architect for the reverse-engineering skill.

## Project Profile

The publish skill reads these front matter keys - keep the names exactly.

```yaml
---
id: "PRF-<ID_CODE>"
title: "Project Profile"
type: project-profile
status: Draft
version: "0.1"
owner: "<delivery lead>"
last_updated: "YYYY-MM-DD"
project_name: "<Project name>"
folder_prefix: "<ID_CODE>"
id_code: "<ID_CODE>"
github_repository: ""
github_default_branch: "main"
github_project: ""
code_repositories: []
---
```

`folder_prefix` and `id_code` must match. `code_repositories` lists GitHub repos to reverse-engineer; citing a pinned commit in document `sources` uses `CODE-<repository>@<short commit>` (framework rules, section 5) - that citation form is **not** the project id_code.

Sections:

1. **Project Summary** - goal, scope, sponsor, increments with target dates; state folder prefix and id_code.
2. **Gate Approvers** - table `Gate`, `Approver role`, `Name`.
3. **Definition of Ready** - checklist used by the Product Owner and the Senior Developer.
4. **Definition of Done** - checklist used by the team and the Senior QA Engineer.
5. **GitHub Issues** - `github_repository` as `owner/name`; `github_project` as the project board URL, or empty without a board; milestones per release; extra labels (e.g. areas); the epic issue features hang under; the name of the board's estimate field.
6. **Document Control**.

## Procedure - Check

1. Compare the folders with the tree in the framework rules; list missing, extra and misnamed folders.
2. Flag a numeric-only `folder_prefix` (e.g. `02`) as a defect: propose the derived abbreviation and a rename plan; do not rename until the user confirms.
3. Check the Project Profile: present, required keys filled, `folder_prefix` equals `id_code`, `id_code` matching the IDs used in the documents.
4. Check that the knowledge files and registers exist.
5. Report a table `Item`, `Expected`, `Found`, `Proposed change`. Apply changes only after the user confirms.

## Template compliance for every later document

After setup, every agent creates documents **only** by copying the matching template from `00 - Templates` and filling placeholders. Section headings and order must match the template. Skills must not invent extra top-level sections or drop required ones. See the [quality-review skill](../quality-review/SKILL.md).
