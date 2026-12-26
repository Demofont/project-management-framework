---
name: 07-technical-refinement
description: "Lifecycle step 07 - technical refinement of user stories by the Senior Developer: technical notes (components and interfaces touched, data and configuration changes, logging and audit, security, migration, deployment and rollback), tasks with activity and hour estimates, technical dependencies and risks, design questions, and the technical part of the Definition of Ready (gate G5). Use for 'refine <US ID>', 'refine the stories of <feature>', 'tasks for <story>', 'is <story> technically ready?'."
argument-hint: "[project] <US ID> | feature <FE ID> | release <name>"
---

# Technical Refinement

Used by the Senior Developer. Lifecycle step 07, after [06-backlog](../06-backlog/SKILL.md): the Product Owner writes the story; you fill its `## Technical Notes` and `## Tasks` sections.

## Procedure

1. **Inputs** - the story, its feature, the requirements and rules it covers, and the solution design and interface specifications it touches. Without an approved design (G4), say so and list what you assume.
2. **Technical notes** - only what applies to the story:
   - Components and interfaces touched, with the SD section or IS ID.
   - Data changes - fields, mappings, migration of existing data.
   - Configuration, reference data and feature toggles.
   - Logging, monitoring and audit trail.
   - Security and privacy - authorisation, secrets handling, masking.
   - Deployment and rollback.
3. **Tasks** - one row per task in `## Tasks`: `Task` (verb first), `Activity` (`Development`, `Testing`, `Deployment`, `Documentation`, `Design`), `Estimate (h)`. Split tasks longer than one day.
4. **Dependencies and risks** - other stories, teams, environments or releases; name them in the story and add them to the RAID Log ([registers skill](../registers/SKILL.md)).
5. **Design gaps** - anything the design does not answer becomes an open question to the Senior System Architect, marked `[TBC]` in the notes.
6. **Ready check** - the technical items of the Definition of Ready from the Project Profile. A story that does not fit in one sprint goes back to the Product Owner with a proposed split.
7. **Close** - bump the version, add a document-control row, run the Quality Reviewer, and name the next step: the Publisher publishes the story as a GitHub issue, with its tasks as a task list.

With several stories, refine each in its own subagent; subagents mark `[TBC]` instead of asking.

## Quality Bar

- Notes refer to the design by section or ID instead of repeating it.
- Every task can be done and checked by one person within a day.
- No secrets, credentials, tokens or client data in notes and examples.
