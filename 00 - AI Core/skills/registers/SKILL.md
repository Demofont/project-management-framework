---
name: registers
description: "Maintain the project registers in <ID_CODE> - 01 Business/<ID_CODE> - 00 Registers: Action Register, Open Questions Register, Decision Register and RAID Log (risks, assumptions, issues, dependencies) - columns, IDs, statuses, and how documents mirror them. Use for 'log a decision', 'add a risk', 'update the registers', 'decision register', 'RAID log', 'which decisions are still proposed?'."
argument-hint: "[project] decision | action | question | risk | assumption | issue | dependency <text or ID>"
---

# Registers

Used by the Delivery Lead; every agent follows it when it adds or changes a register item. Registers are single files with fixed names in `<ID_CODE> - 01 Business/<ID_CODE> - 00 Registers/` and are never split. Each has the standard front matter, one H1 and one table.

## Columns

| Register | Columns |
|---|---|
| `Decision Register.md` | `ID`, `Decision`, `Status`, `Date`, `Decided by`, `Topic`, `Source`, `Superseded by` |
| `Action Register.md` | `ID`, `Action`, `Owner`, `Due`, `Status`, `Topic`, `Source`, `Notes` |
| `Open Questions Register.md` | `ID`, `Question`, `Directed to`, `Blocking`, `Status`, `Topic`, `Source`, `Answer or notes` |
| `RAID Log.md` | `ID`, `Type`, `Description`, `Impact`, `Likelihood`, `Owner`, `Response`, `Status`, `Topic`, `Source` |

## Rules

- **IDs** - `D-###`, `A-###`, `Q-###`, `R-###`, `AS-###`, `I-###`, `DEP-###`: the next free number of the prefix across the registers and the analysis documents of the project; never reuse or renumber.
- **Where items live** - decisions and RAID items live in the registers; documents mirror them with the register status. Open questions and actions of a topic live in that topic's business analysis ([02-business-analysis](../02-business-analysis/SKILL.md)); the Action and Open Questions Registers hold the items that belong to no topic.
- **Decisions** - log only explicit agreements, with who agreed and the source (`MTG-YYYY.MM.DD [hh:mm:ss]`). A direction pending analysis is `Proposed`; opinions and proposals are not decisions. A changed decision gets a new ID; the old one becomes `Superseded` with its successor in `Superseded by`.
- **Statuses** - as in the framework rules, section 6; RAID items are `Open` or `Closed`.
- **Owners** - only from an explicit commitment or assignment; otherwise `TBD`.
- **Mirror** - after a change, update every document that shows the item. When they differ, the register wins and the document is corrected.
- **Never delete** a row; close, cancel or supersede it.
