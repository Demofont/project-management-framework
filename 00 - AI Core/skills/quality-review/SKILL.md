---
name: quality-review
description: "Review a document against its quality gate (G1-G7), its sources, the framework rules and the Markdown Publishing Standard: completeness against the source, evidence and timestamps, IDs and statuses, register consistency, traceability and publishing readiness. Returns findings (Critical, Major, Minor) and a gate verdict. Use for 'review <document>', 'check against G<n>', 'is <document> ready for review?', 'second opinion'."
argument-hint: "[project] <document ID or path> [gate]"
---

# Quality Review

Used by the Quality Reviewer; every agent runs it before handing over. Read-only unless the user asks to apply the fixes.

## Procedure

1. **Identify** - document type, owner and gate ([framework rules](../../instructions/framework.instructions.md), sections 3 and 5); read the document, its sources and the registers it mirrors.
2. **Against the template** - open the matching template file in `00 - Templates` **as it stands on disk** (catalogue in that folder's README). Compare top-level section headings and order to that file, not to a remembered outline or this skill. Missing, renamed, reordered or **extra** top-level sections are a Critical finding. Unfilled `{{…}}` placeholders left in the body are Critical. Subsection structure required by the template must be present when that section has content; do not require subsections the template does not define.
3. **Against the source** - everything in the source that belongs in the document is there; nothing is invented; conditions are kept; nothing is widened. Meeting summaries: every decision, action, question, risk and figure has a timestamp.
4. **Against the gate** - the gate's "Passed when" criteria and the checklist in the owner's skill.
5. **Against the rules** - IDs and file names (section 5), statuses and versions (section 6), registers win over documents (section 7), writing (section 8). Confirm document IDs use the Project Profile `id_code`, and that `CODE-<repo>@<commit>` appears only as a codebase citation in `sources`, not as a substitute for `id_code`.
6. **Against the Standard** - the readiness check of the [publish skill](../publish/SKILL.md).
7. **Traceability** - `sources` and `related` agree in both directions; from BR onwards, the check of the [traceability skill](../traceability/SKILL.md).

## Severity

| Severity | Meaning | Handling |
|---|---|---|
| Critical | Wrong, invented or missing content that changes the meaning; client personal data; a gate claimed but not met; document structure does not match its template | Fix before review |
| Major | A missing item, source, ID or trace; a gate criterion not met | Fix before the gate |
| Minor | Formatting, wording, consistency | Fix when convenient |

## Output

1. **Verdict** - `Gate met`, `Met with exceptions` (list them) or `Not met`.
2. **Findings** - table `#`, `Severity`, `Location`, `Finding`, `Evidence`, `Proposed fix`.
3. **Who fixes what** - the owning agent per finding.
