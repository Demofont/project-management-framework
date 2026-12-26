# Templates

Every document starts from its template. Copy it into the project folder given in the [framework rules](../00%20-%20AI%20Core/instructions/framework.instructions.md) (section 4), name it `<ID> - <Title>.md` as a flat file in that type folder, fill in the `{{placeholders}}` and remove the guidance comments before review.

**Template structure is binding.** Agents must open the template file on disk and keep its section headings and order. Skills describe *what* to write in each section; they must not invent a different outline, hardcode an outdated section list, or change the template to match existing documents. User edits to a template are final — never restore an older template from history, backup or another chat.

## Placeholders

| Placeholder | Meaning | Example |
|---|---|---|
| `{{ID_CODE}}` | Project `id_code` / `folder_prefix` from the Project Profile | `UNI` → `BAUNI-001` |
| `{{NNN}}` | Three-digit sequence for that document type | `001` |
| `{{YYYY-MM-DD}}`, `{{YYYY.MM.DD}}` | Dates | `2026-11-29` / `2026.11.29` |

`CODE-<repository>@<commit>` (e.g. `CODE-universale@68e6d73`) is **not** a template placeholder. It is the citation form for a pinned codebase baseline in front matter `sources` (framework rules, section 5). Do not confuse it with `{{ID_CODE}}`.

## Available

| Template | Document | Owner | Location in this folder | Top-level sections |
|---|---|---|---|---|
| [TPL-MTG](01%20Business/01%20Meeting%20Notes/02%20Summary/TPL-MTG%20Meeting%20Summary.md) | Meeting summary | Meeting Scribe | `01 Business/01 Meeting Notes/02 Summary` | 1–3 (Meeting Information, Executive Summary, Traceability); front matter `topics` ≤3 |
| [TPL-BA](01%20Business/02%20Analysis/TPL-BA%20Business%20Analysis.md) | Business analysis | Senior Business Analyst | `01 Business/02 Analysis` | 1–6 (Summary … Traceability) |
| [TPL-BR](01%20Business/03%20Requirments/TPL-BR%20Business%20Requirements.md) | Business requirements specification | Senior Business Analyst | `01 Business/03 Requirments` | 1–5 (Purpose, Scope, Functional Requirements, Non-Functional Requirements, Traceability) |
| [TPL-CSA](02%20Architecture/01%20Current%20State%20Architecture/TPL-CSA%20Current%20State%20Architecture.md) | Current-state architecture | Senior System Architect | `02 Architecture/01 Current State Architecture` | As in template |
| [TPL-AV](02%20Architecture/01%20Current%20State%20Architecture/Architecture%20Views/TPL-AV%20Architecture%20View.md) | Architecture view of one ArchiMate viewpoint, attached to a CSA, FSA or TSA | Senior System Architect | `02 Architecture/01 Current State Architecture/Architecture Views` | As in template |
| [TPL-FSA](02%20Architecture/02%20Future%20State%20Architecture/TPL-FSA%20Future%20State%20Architecture.md) | Future-state architecture | Senior System Architect | `02 Architecture/02 Future State Architecture` | As in template |
| [TPL-TSA](02%20Architecture/03%20Transition%20States/TPL-TSA%20Transition%20State%20Architecture.md) | Transition-state architecture, one per release | Senior System Architect | `02 Architecture/03 Transition States` | As in template |
| [TPL-SD](02%20Architecture/04%20Solution%20Design/TPL-SD%20Solution%20Design.md) | Solution design | Senior System Architect | `02 Architecture/04 Solution Design` | As in template |
| [TPL-ADR](02%20Architecture/04%20Solution%20Design/TPL-ADR%20Architecture%20Decision%20Record.md) | Architecture decision record | Senior System Architect | `02 Architecture/04 Solution Design` | As in template |
| [TPL-IS](02%20Architecture/04%20Solution%20Design/TPL-IS%20Interface%20Specification.md) | Interface specification | Senior System Architect | `02 Architecture/04 Solution Design` | As in template |
| [TPL-FE](04%20Development/Features/TPL-FE%20Feature.md) | Feature (GitHub issue) | Product Owner | `04 Development/Features` | As in template |

## Pending

Until these templates exist, the skill gives the structure to use and the document-control row says `[template pending]`.

| Template | Document | Structure in skill |
|---|---|---|
| TPL-AGD | Meeting agenda | meeting-prep |
| TPL-BRC, TPL-COM | Business Rules Catalogue, Communication Catalogue | 03-requirements |
| TPL-TP, TPL-TS, TPL-TR | Test plan, test scenarios, test report | 05-test-design |
| TPL-US | User story (GitHub issue) | 06-backlog |
| TPL-WI, TPL-RB, TPL-MI | Work instruction, runbook, maintenance instruction | 08-operations-docs |
| TPL-KI, TPL-RN, TPL-RRP, TPL-GL | Known issue, release notes, risk response plan, go-live and hypercare plan | 08-operations-docs |
