---
name: publish
description: "Publish features, user stories and bugs as GitHub Issues from their Markdown files, and check documents against the Markdown Publishing Standard: readiness check; issue title, body, labels, parent and sub-issues, milestone and project board; tasks as a task list; bugs from the defect table of a test report; write-back of issue numbers and URLs; reporting issue state back. Use for 'readiness check', 'publish the backlog', 'publish <US ID>', 'create bugs from <TR ID>', 'issue status'."
argument-hint: "[project] check <document or folder> | publish <feature, story or folder> | bugs <TR ID> | status <feature or folder>"
---

# Publish

Used by the Publisher. Documents are not published: they live in the repository and are read on GitHub and in Obsidian. Features, user stories and bugs are also published as GitHub Issues, as defined in section 9 of the [Markdown Publishing Standard](../../instructions/markdown-publishing.instructions.md).

## Settings and Access

- The repository, default branch, milestones and project board come from the Project Profile.
- Work with the GitHub CLI (`gh`, signed in with `gh auth login`) or your tool's GitHub integration (MCP server). A script that needs a token reads `GITHUB_TOKEN` from `.env` (keys in `.env.example`); never print, copy, log or commit it.
- The body of each issue as last published is kept in `99 - export/<id>.md`.
- Links from issues to documents work once the workspace is pushed to the repository's default branch.

## Readiness Check

A document is ready when:

- [ ] The front matter has every required key (Standard, section 2) with a valid `status` and a quoted `version`.
- [ ] There is one H1 `# <id> - <title>` matching the front matter, and numbered H2 sections in template order.
- [ ] No `{{placeholders}}`, no guidance comments, no HTML other than `<br>` and `<details>`.
- [ ] Tables have a header row and no lists or code blocks in cells.
- [ ] Diagrams are `mermaid` blocks with a caption; no PlantUML; images have alt text and relative paths.
- [ ] Relative links resolve; no Obsidian wikilinks or embeds; no bare URLs.
- [ ] Features and stories: `parent` resolves, `priority` is `Must`, `Should` or `Could`, and `milestone` exists in the repository.

Report per document: `Ready`, or the items that fail.

## Publish Issues

1. Run the readiness check; skip files that fail. Ask before publishing a `Draft`.
2. Create the standard labels that are missing: `feature`, `user-story`, `bug`, `priority: must`, `priority: should`, `priority: could`, `severity: 1` to `severity: 4`.
3. Features before their stories. Create or update each issue with the mapping in the Standard, section 9: relative links become links to the file on GitHub, and the footer lists the requirement IDs and links to the Markdown file.
4. Make each story a sub-issue of its feature, and a feature a sub-issue of the issue its `parent` names.
5. Before updating an issue, compare its title and body with `99 - export/<id>.md`, ignoring ticked tasks. If they differ, the issue was edited on GitHub: stop and offer to bring the edit into the Markdown first.
6. Never overwrite execution fields: open or closed, assignees, project status, comments. Keep the ticks already set in the task list.
7. Add the issue to the project board when the Project Profile names one, and set `story_points` in its estimate field.
8. Write back `issue_number` and `issue_url`, fill the `Issue` column of the feature's story overview, and save the published body in `99 - export/<id>.md`.

## Bugs

On request only, from the defect table of a test report: one issue per row without an `Issue` number, titled `<TR ID> - <Title>`, with the labels `bug` and `severity: <n>`, the steps, expected and actual result in the body, and a link to the test report. Write the issue number into the `Issue` column.

## Issue Status

On request, report per published issue: open or closed (with the reason), assignees, project status and ticked tasks. After the user confirms, update the `Status` column of the feature's story overview and the `Result` column of the Traceability Matrix. Never change requirements or acceptance criteria from issue data.

A story set to `Superseded` keeps its issue; close it as not planned only after the user confirms.

## Output

A table `File`, `Issue`, `Result` (`Created`, `Updated`, `Skipped`, `Conflict`), `URL or reason`.
