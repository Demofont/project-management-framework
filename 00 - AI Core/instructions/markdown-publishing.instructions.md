---
description: "How Markdown documents are written so that they render the same on GitHub, in Obsidian and in VS Code, and how features, user stories and bugs are published as GitHub Issues: sources of truth, front matter, page structure, text and tables, callouts, diagrams, links, code and issues."
applyTo: "**/*.md"
---

# Markdown Publishing Standard

Every document is kept as Markdown in the repository and is read there - on GitHub and in Obsidian, which both render it as written. There is no separate publication of documents. Features, user stories and bugs are also published as GitHub Issues by the Publisher with the publish skill. Use only the constructs in this standard; anything else may render differently on GitHub, in Obsidian or in VS Code.

## 1. Sources of Truth

| Content | Master | Rule |
|---|---|---|
| Document content | Repository Markdown | Read on GitHub and in Obsidian; there is no generated copy. |
| Issue content: title, body, labels, parent, milestone | Repository Markdown | Published by the Publisher. Edits made to these on GitHub are overwritten at the next publication - bring them into the Markdown first. |
| Issue execution: open or closed, assignees, project status, ticked tasks, comments | GitHub | Never overwritten by the Publisher; reported back on request. |
| Issue numbers and URLs | Written back by the Publisher | Stored in the front matter. |

## 2. Front Matter

Flat YAML between `---` lines. Quote values that contain `:`; write lists as `[a, b]`. GitHub shows the front matter as a table and Obsidian as properties.

| Key | Required | Content | GitHub issue |
|---|---|---|---|
| `id` | Yes | Document ID | Title prefix |
| `title` | Yes | Title in Title Case | Title `<id> - <title>` |
| `type` | Yes | Template type, e.g. `business-requirements` | Type label for `feature` and `user-story` |
| `status` | Yes | Status from the framework rules | - |
| `version` | Yes | Quoted, e.g. `"0.3"` | - |
| `owner` | Yes | Accountable person or `TBD` | - |
| `last_updated` | Yes | `YYYY-MM-DD` | - |
| `sources`, `related` | Yes | Upstream and downstream IDs | Body footer |
| `labels` | No | Extra keywords | Labels |

Feature and user-story files add the keys in section 9.

## 3. Page Structure

1. Front matter.
2. One H1: `# <id> - <title>`, not repeated in the body.
3. `Document Control` as in the template.
4. Numbered H2 sections in template order (`## 1. Purpose`), H3 for subsections, never deeper than H4.

GitHub and Obsidian build the outline from the headings - do not add a manual table of contents.

## 4. Text, Lists and Tables

- One paragraph per line - no hard line breaks inside a paragraph.
- Bullets with `-`, numbered steps with `1.`; at most two levels.
- Tables: pipe tables with a header row, no merged cells, ID or key in the first column, at most eight columns (registers, catalogues and the Traceability Matrix may use more). Use `<br>` for a line break inside a cell; no lists or code blocks inside cells.
- **Bold** for screen labels and field names; `code` only for IDs, system parameters and file names.
- Allowed HTML: `<br>` and `<details><summary>…</summary>…</details>`. No other HTML, no emojis, no colours.
- Guidance comments `<!-- … -->` are template help only - remove them before review.
- `{{placeholders}}` never remain in a document in review or in an issue. `[TBC]` is allowed; search for it to find open points.

## 5. Callouts and Status Values

| Markdown | Use for |
|---|---|
| `> [!NOTE]` | Context the reader should know |
| `> [!TIP]` | Advice |
| `> [!IMPORTANT]` | Gate verdicts and key constraints |
| `> [!WARNING]` | Risks and their consequences |
| `> [!CAUTION]` | Irreversible actions |
| `<details><summary>Title</summary> … </details>` | Long supporting content |

These five callout types render on GitHub and in Obsidian. Do not use other types such as `[!info]` or `[!question]`: GitHub does not render them.

Status values are plain text, written exactly as in the framework rules so they can be searched.

## 6. Diagrams and Images

- Diagrams as fenced `mermaid` blocks; GitHub (files and issues) and Obsidian show them as pictures. Processes: `flowchart` with one `subgraph` per actor as a swimlane, decisions labelled with the rule ID, outcomes as end nodes. Interactions: `sequenceDiagram`. Architecture views: one ArchiMate 3.2 viewpoint per view, drawn as a `flowchart` with the conventions in [ArchiMate Viewpoints](../knowledge/archimate-viewpoints.md) - one `subgraph` per layer or location, the element type in every label, the relationship type on every arrow. Lifecycles: `stateDiagram-v2`. Data: `erDiagram` or `classDiagram`. One diagram per block, labels in quotes (`A["Label"]`), and a one-line caption above the block.
- Diagrams are self-contained: no `click` links or callbacks, no custom themes or colours. Never paste diagrams into public rendering websites.
- PlantUML is not used: GitHub and Obsidian do not render it.
- Where official ArchiMate notation is required, also embed an SVG export from an ArchiMate modelling tool, or a draw.io drawing with its ArchiMate shapes (`.drawio.svg`), kept in the document folder. It renders everywhere; the Mermaid diagram and the element and relationship tables stay the content of the document.
- Images live in the document folder, use Markdown image syntax with a relative path (`![Alt text](diagram.drawio.svg)`) and always have alt text. No screenshots that show client data.
- In VS Code, install a Mermaid extension for the Markdown preview if diagrams show as code.

## 7. Links and References

- Link repository documents with Markdown links and relative paths, spaces encoded as `%20`, e.g. `[BRDEMO-004](../BRDEMO-004%20-%20Coverage/BRDEMO-004%20-%20Coverage.md)`. They work on GitHub and in Obsidian; in issues, the Publisher turns them into links to the file on GitHub.
- No Obsidian wikilinks (`[[…]]`) or embeds (`![[…]]`): GitHub does not render them. In Obsidian, turn off **Use [[Wikilinks]]** and set **New link format** to **Relative path to file** (Settings > Files and links).
- Refer to register items, rules and requirements by ID in plain text: `D-012`, `BRL-007`, `FR-03`.
- External links always have descriptive text; no bare URLs.

## 8. Code, Data and Acceptance Criteria

- Fenced code blocks always name the language (`json`, `xml`, `gherkin`, `text`).
- Acceptance criteria in `gherkin` blocks: `Scenario`, `Given`, `When`, `Then`, `And` - one scenario per behaviour.
- Example payloads and test data are synthetic.

## 9. GitHub Issues

Each feature and each user story is one Markdown file and one GitHub issue in the repository named in the Project Profile. The front matter carries the issue fields; the body carries the content.

| Front matter key | GitHub | Rule |
|---|---|---|
| `id`, `title` | Title | `<id> - <title>`; short and outcome-focused |
| `type` | Label `feature` or `user-story` | From the template |
| `parent` | Parent issue (sub-issue link) | Local ID of the parent document, or `#<number>` of an existing issue, e.g. an epic |
| `priority` | Label `priority: must`, `priority: should` or `priority: could` | `Must`, `Should` or `Could` |
| `story_points` | Estimate field of the project board | Only as estimated by the team; not sent without a project board |
| `milestone` | Milestone | The release, as named in the repository |
| `labels` | Labels | Extra labels, e.g. an area |
| `requirements` | Body footer | Requirement and rule IDs covered |
| `issue_number`, `issue_url` | - | Written back by the Publisher |

| Body section | Issue |
|---|---|
| `## Description` - user-story sentence, context, scope | Body, as written |
| `## Acceptance Criteria` - Gherkin | Body, as written |
| `## Technical Notes`, `## Test Notes` | Body, as written |
| `## Tasks` - table `Task`, `Activity`, `Estimate (h)` | Body, as a task list: `- [ ] <Task> - <Activity>, <Estimate> h` |
| Feature `## Stories` and `## Requirement Coverage` | Body, as written; GitHub also lists the sub-issues |
| Front matter, H1, `## Definition of Ready`, `## Document Control` | Not sent; the body footer links to the Markdown file |

Bugs are recorded in the defect table of the test report (`Title`, `Severity`, `Steps`, `Expected`, `Actual`, `Issue`); the Publisher creates issues with the labels `bug` and `severity: <1-4>` from it on request.
