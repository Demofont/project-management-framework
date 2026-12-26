---
name: 01-meeting-summary
description: "Lifecycle step 01 - from transcripts to summaries: find the new transcripts in the project's Raw folder (or take the one named) and summarise each into an evidence-based meeting summary that matches TPL-MTG exactly (sections 1–3 only; at most three analysis topics in front matter); then check against gate G1. Next step: 02-business-analysis. Use for 'process the new transcripts', 'check the Raw folder', 'catch up on meetings', 'summarise transcript <date>', 'meeting summary', 'what was decided on <date>'."
argument-hint: "[project] [RAW file or date]"
---

# Meeting Summary

Used by the Meeting Scribe. Lifecycle step 01: transcripts in, summaries out - status `Draft` until a participant verifies it (G1). The next step, [02-business-analysis](../02-business-analysis/SKILL.md), does not wait for that verification.

## Template is binding

Every meeting summary is a filled copy of [TPL-MTG](../../../00%20-%20Templates/01%20Business/01%20Meeting%20Notes/02%20Summary/TPL-MTG%20Meeting%20Summary.md). Keep **exactly** the template's top-level sections and order. Today that is:

1. Meeting Information
2. Executive Summary
3. Traceability

Do **not** add, rename, reorder or drop top-level sections. Do **not** invent sections for topics, decisions, actions, questions, RAID, figures or updates - those are not in TPL-MTG. Put the outcomes that matter (decisions, blockers, scope changes, open points) in the Executive Summary (at most six bullets). Put participants, times and transcript gaps in Meeting Information. Put source links only in Traceability.

Front matter `topics`: at most three analysis IDs from the Topic Map. If the transcript covers more than three, **split** into further summary files for the same date (distinct meeting-name suffix) so each file has at most three.

Remove template guidance comments before review. Replace placeholders with Project Profile values.

## Procedure

1. **Locate** - the RAW file in `<ID_CODE> - 01 Meeting Notes/<ID_CODE> - RAW/`. Without a file: every RAW file without a summary for its date in either notation (`YYYY-MM-DD` or `YYYY.MM.DD`), oldest first; nothing new → say so and stop; ask before processing a file name with an unlikely date (e.g. year 2006). The summary is `<ID_CODE> - Summaries/YYYY.MM.DD.md` (or `YYYY.MM.DD - <Meeting name>.md` when several share a day); if it exists and is `Verified`, stop and ask; if it is `Draft`, update it.
2. **Prepare** - read the glossary, the stakeholder list, the analysis documents (or the Topic Map) and their open questions and action points, so you recognise names, terms and updates to existing items.
3. **Read the whole transcript** - note the first and last timestamp, gaps, and whether it starts or ends mid-meeting. Map speaker labels to people; a shared meeting-room label becomes "Room (<location>)".
4. **Segment** - split the conversation into topics; map each to an analysis document (title, content or Topic Map) or mark it "New topic". If more than three distinct analyses, plan multiple summary files before writing.
5. **Fill TPL-MTG only** - Meeting Information (date/time, type, facilitator, participants, source, agenda; state timestamp gaps); Executive Summary (≤6 bullets: explicit decisions with conditions, blockers, scope changes - cite `[hh:mm:ss]` or `[msg N]` / `[header]` in the bullet when the source has no clock); Traceability (relative links to the RAW file and any other sources used).
6. **Front matter** - `id: MTG-YYYY.MM.DD` (add a short suffix when several files share a date), `status: Draft`, `sources`, `topics` (≤3 analysis IDs).
7. **Self-check** - run the list below and fix what fails.
8. **Review** - the Quality Reviewer checks the summary against the transcript and TPL-MTG (G1); fix Critical and Major findings.

With several transcripts, summarise each in its own subagent; subagents mark `[TBC]` instead of asking. When one transcript needs several summary files (topic cap), one subagent may write all parts for that transcript.

## Self-Check (G1)

- [ ] Top-level sections match TPL-MTG exactly (names and order); no extra sections.
- [ ] Front matter `topics` has at most three analysis IDs; otherwise the content was split into further files.
- [ ] Executive Summary has at most six bullets; decisions are explicit agreements (conditions kept); nothing widened beyond what was said.
- [ ] Owners in the text come from an explicit commitment or assignment; otherwise `TBD`.
- [ ] Remarks by speakers are not turned into decisions or scenario risks.
- [ ] Hypothetical or rhetorical remarks are not recorded as facts.
- [ ] Terms normalised with the glossary; uncertain terms quoted and marked `[TBC]`.
- [ ] Gaps in the transcript are stated in Meeting Information.
- [ ] No client personal data.

## Output

The summary file(s) and a short report: coverage (start, end, gaps), splits made for the three-topic cap, and the items the user should verify. Next step: [02-business-analysis](../02-business-analysis/SKILL.md) for the new summaries.
