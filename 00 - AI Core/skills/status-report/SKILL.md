---
name: status-report
description: "Write a project status report from the registers, documents and gates: overall status, progress per topic and release against the gates, decisions taken in the period, blocking questions, overdue actions, top risks and issues, and next steps. Use for 'status report', 'weekly update', 'where do we stand?', 'what is blocked?', 'steering committee update'."
argument-hint: "[project] [period or audience]"
---

# Status Report

Used by the Delivery Lead. Reports live in `<ID_CODE> - 00 Project/` as `YYYY.MM.DD - Status Report.md`.

## Procedure

1. **Period** - since the previous status report, or the period asked for.
2. **Collect** - the status and gate of every analysis, requirements, design, test and operations document; the registers; the Topic Map; the release scope.
3. **Write**:
   1. **Overall status** - `On track`, `At risk` or `Off track`, with one line on why.
   2. **Progress** - table `Topic or release`, `Gate passed`, `Next gate`, `Target date`, `Blockers`.
   3. **Decisions** - taken in the period, with IDs.
   4. **Blocking questions** - oldest first, with who must answer.
   5. **Overdue actions** - with owner and due date.
   6. **Top risks and issues** - at most five from the RAID Log, with response and owner.
   7. **Next steps** - with owner and date.
4. **Facts only** - every statement and number comes from a register or document and carries its ID; no forecasts that nobody gave.
5. **Close** - run the Quality Reviewer; the report stays `Draft` until the user shares it.
