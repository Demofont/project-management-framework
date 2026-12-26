---
name: 06-backlog
description: "Create and maintain the delivery backlog as Markdown files published as GitHub Issues: features with goal, value, scope and story overview; user stories (one file each) with the user-story sentence, Gherkin acceptance criteria, requirement and rule links, priority and Definition of Ready; vertical slicing, coverage of Must requirements, release scope and gate G5. Use for 'write user stories for <BR>', 'create a feature', 'split this story', 'is the backlog ready?', 'release scope'."
argument-hint: "[project] stories from <BR ID> | feature <name> | split <US ID> | ready-check | release <name>"
---

# Backlog

Used by the Product Owner. Each feature and each user story is one Markdown file in the issue format of the [Markdown Publishing Standard](../../instructions/markdown-publishing.instructions.md) (section 9); the Publisher creates the GitHub Issues from them.

## Files

| Item | Location | Template |
|---|---|---|
| Feature | `<ID_CODE> - 04 Development/<ID_CODE> - 01 Features/FE<ID_CODE>-NNN - <Title>/FE<ID_CODE>-NNN - <Title>.md` | TPL-FE |
| User story | `<ID_CODE> - 04 Development/<ID_CODE> - 02 User Stories/<Feature ID> - <Feature title>/US<ID_CODE>-NNN - <Title>.md` | TPL-US [pending] |

The feature front matter adds `parent`, `priority`, `milestone`, `labels`, `requirements`, `issue_number` and `issue_url`. Its body holds the description, the story overview (`Story`, `Title`, `Requirements`, `Priority`, `Status`, `Issue`) and the requirement coverage - stories themselves live in their own files.

User story skeleton, until TPL-US exists:

````markdown
---
id: "US<ID_CODE>-NNN"
title: "<Outcome in a few words>"
type: user-story
status: Draft
version: "0.1"
owner: "<Product Owner>"
last_updated: "YYYY-MM-DD"
sources: ["BR<ID_CODE>-NNN"]
related: []
parent: "FE<ID_CODE>-NNN"
priority: "Should"
story_points: ""
milestone: ""
labels: []
requirements: ["BR<ID_CODE>-NNN FR-01", "BRL-001"]
issue_number: ""
issue_url: ""
---

# US<ID_CODE>-NNN - <Title>

## Description

As a <role>, I want <capability>, so that <benefit>.

<Context and scope in two to four lines.>

## Acceptance Criteria

```gherkin
Scenario: <Behaviour>
  Given <precondition>
  When <event>
  Then <observable outcome>
```

## Technical Notes

<Senior Developer>

## Tasks

| Task | Activity | Estimate (h) |
|---|---|---|

## Test Notes

<Senior QA Engineer>

## Definition of Ready

- [ ] Value and acceptance criteria clear and testable
- [ ] Requirement and rule IDs linked; dependencies named
- [ ] Fits in one sprint
- [ ] No open blocking questions

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
````

## Procedure

1. **Start** from approved requirements (G3) and, where relevant, the approved design (G4). Say so when you work from unapproved scope.
2. **Feature** - create or update: goal, business value, in and out of scope, requirements and design covered.
3. **Slice vertically** - each story delivers observable behaviour end to end. Split by scenario, business rule, channel or data variation, or happy path first and unhappy paths next - never by technical layer.
4. **Write the stories** - sentence, two to six Gherkin scenarios (happy path, each relevant rule, unhappy paths, boundaries), requirement and rule IDs, priority (`Must`, `Should` or `Could`). Leave `story_points` empty until the team estimates.
5. **Ready check** - INVEST and the Definition of Ready from the Project Profile; tick what is met and list what is not.
6. **Coverage** - every Must requirement has at least one story; update the feature's coverage table and the Traceability Matrix.
7. **Release scope** - set the release in `milestone` of the features and their stories, no earlier than the feature's earliest release in the Dependencies section of its solution design; the Operations Lead lists them in the release notes.
8. **Splitting** - new stories get new IDs; the original is reduced or set to `Superseded`, never deleted.
9. **Hand over** - run the Quality Reviewer, then the Senior Developer refines, then the Publisher publishes.
