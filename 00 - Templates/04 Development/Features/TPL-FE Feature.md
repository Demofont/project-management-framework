---
id: "FE{{ID_CODE}}-{{NNN}}"
title: "{{Outcome in a few words}}"
type: feature
status: Draft                   # Draft | In Review | Approved (ready for development, gate G5) | Superseded
version: "0.1"
owner: "{{Product Owner}}"
last_updated: "{{YYYY-MM-DD}}"
sources: ["BR{{ID_CODE}}-{{NNN}}"]
related: ["SD{{ID_CODE}}-{{NNN}}"]
parent: ""                      # Epic issue: local ID or #number
priority: "Should"              # Must | Should | Could
milestone: ""                   # Release
labels: []
requirements: ["BR{{ID_CODE}}-{{NNN}} FR-01"]
issue_number: ""
issue_url: ""
---

# FE{{ID_CODE}}-{{NNN}} - {{Outcome in a few words}}

## Description

<!-- Goal and business value in two to four lines: what the feature delivers, for whom, and why it matters. -->

{{Goal and business value}}

### Scope

| In scope | Out of scope |
|---|---|
| {{Behaviour, channel or scenario}} | {{Behaviour, channel or scenario}} |

### Design

<!-- Solution design sections, ADRs and interface specifications this feature implements. -->

| Document | Section | Notes |
|---|---|---|
| SD{{ID_CODE}}-{{NNN}} | {{4. Components}} | {{Notes}} |

## Stories

<!-- Overview only. Each story is its own file in <Prefix> - 02 User Stories/<Feature ID> - <Feature title>/. -->

| Story | Title | Requirements | Priority | Status | Issue |
|---|---|---|---|---|---|
| US{{ID_CODE}}-{{NNN}} | {{Title}} | {{FR-01, BRL-001}} | {{Must}} | Draft | - |

## Requirement Coverage

<!-- Every requirement in scope of this feature and the stories that cover it. Every Must requirement needs at least one story (G5). -->

| Requirement | Priority | Stories | Notes |
|---|---|---|---|
| BR{{ID_CODE}}-{{NNN}} FR-01 | {{Must}} | US{{ID_CODE}}-{{NNN}} | {{Notes}} |

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | BR{{ID_CODE}}-{{NNN}} |
