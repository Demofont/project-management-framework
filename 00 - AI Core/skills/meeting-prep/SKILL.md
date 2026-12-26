---
name: meeting-prep
description: "Prepare a meeting: an agenda (AGD) built from the open questions, proposed decisions and overdue actions of the topics on the table - blocking items first, each with the attendee who can answer it - and invitees from the stakeholder list. Use for 'prepare the meeting with <name>', 'agenda for <date>', 'which questions do we need answered by <person>?', 'meeting preparation for blocking questions'."
argument-hint: "[project] <date> [topics or attendees]"
---

# Meeting Preparation

Used by the Delivery Lead, and by the Senior Business Analyst for blocking questions before G2 or G3.

## Procedure

1. **Scope** - date, meeting type, topics and attendees from the request; ask once for what is missing.
2. **Collect** - per topic: open questions (blocking first), decisions still `Proposed`, actions overdue or due before the meeting, `[TBC]` points in the analysis and requirements, and open RAID items.
3. **Assign** - each item to the attendee who can answer or decide it, using the stakeholder list. Items without an attendee go under "Not for this meeting".
4. **Timebox** - blocking items first, then decisions to confirm, then actions; minutes per item, within the meeting length.
5. **Write the agenda** - `<ID_CODE> - 01 Meeting Notes/<ID_CODE> - Agendas/YYYY.MM.DD - Agenda.md` (a second meeting that day adds ` - <Meeting name>`), front matter `id: AGD-YYYY.MM.DD`, `status: Draft`, with:
   - Meeting information - date, time, type, facilitator, attendees.
   - Goal - what must be decided or answered, and for which gate.
   - Agenda items - table `#`, `Item`, `IDs`, `Owner`, `Minutes`, `Outcome needed`.
   - Pre-reads - documents with links.
6. **Close** - the agenda stays `Draft` until the user sends it; then `Sent`. The meeting summary records the answers.

## Output

The agenda file and, per attendee, the items they are expected to answer or decide.
