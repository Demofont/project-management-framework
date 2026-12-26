---
name: 08-operations-docs
description: "Lifecycle step 08 - operational documents by the Operations Lead: work instructions (WI), runbooks (RB), maintenance instructions (MI), known issues (KI), release notes (RN), risk response plans (RRP) and go-live and hypercare plans (GL); check operational readiness (gate G7). Use for 'work instruction for <task>', 'runbook for <system>', 'known issue', 'release notes for <release>', 'go-live plan', 'hypercare', 'operational readiness'."
argument-hint: "[project] WI <task> | RB <system> | MI <subject> | KI <issue> | RN <release> | RRP <risk> | GL <release>"
---

# Operations Documents

Used by the Operations Lead. Documents live in `<ID_CODE> - 05 Operations/`.

## Document Types

| Type | Folder (`<ID_CODE> - 05 Operations/…`) | Template | Use when |
|---|---|---|---|
| WI - work instruction | `01 Work Instructions` | TPL-WI [pending] | Users need to know how to do a task with the change |
| RB - runbook | `02 Runbooks` | TPL-RB [pending] | Support operates, monitors or recovers a system |
| MI - maintenance instruction | `03 Maintenance Instructions` | TPL-MI [pending] | Configuration or reference data is maintained by the business or support |
| KI - known issue | `04 Known Issues` | TPL-KI [pending] | A defect or limitation goes live, or an incident recurs |
| RN - release notes | `05 Release Notes` | TPL-RN [pending] | One per release |
| RRP - risk response plan | `06 Risk Response Plans` | TPL-RRP [pending] | An operational risk in the RAID Log needs a prepared response |
| GL - go-live and hypercare plan | `07 Go-Live Plans` | TPL-GL [pending] | One per release |

Until a template exists, include at least:

- **WI** - purpose and audience; prerequisites and roles; steps with screen labels in **bold** and the expected result of each step; exceptions and what to do; whom to contact.
- **RB** - the system and its context; monitoring and alerts with thresholds; routine checks; incident procedures per failure mode (detect, diagnose, recover); restart and recovery; escalation levels with contacts.
- **MI** - what is maintained, by whom and how often; the change steps; validation after a change; audit trail.
- **KI** - symptoms; impact (who, how many, severity 1-4); cause, once confirmed; workaround; fix with story or release; status.
- **RN** - release and date; changes per audience (users, support, clients); features and stories included; known issues; actions for users.
- **RRP** - the risk (`R-###`); trigger and early signals; response steps with owners; communication; return to normal.
- **GL** - go/no-go moment and criteria; cut-over steps with owner, time and check; communication plan; rollback trigger and steps; hypercare period, staffing, monitoring and exit criteria.

## Procedure

1. **Inputs** - the release scope (features and their `milestone`), solution design, interface specifications, test report with its accepted defects, RAID Log and Project Profile.
2. **Write or update** the documents the release needs; every step names who acts.
3. **Known issues** - one per accepted defect or recurring incident, linked to the defect and to the fix.
4. **Release notes** - every feature in the release scope; nothing that was not tested.
5. **Unknowns** - mark `[TBC]` with an open question.
6. **Close** - check G7, bump the version, add a document-control row, update the Traceability Matrix and run the Quality Reviewer.

## Gate G7 Checklist

- [ ] Work instructions published and users trained
- [ ] Runbooks and maintenance instructions handed over to support
- [ ] Monitoring and alerting in place
- [ ] Known issues documented with workarounds
- [ ] Rollback defined and owned
- [ ] Hypercare staffed with names and dates
- [ ] No open blocking questions
