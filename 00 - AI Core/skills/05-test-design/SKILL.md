---
name: 05-test-design
description: "Test documentation by the Senior QA Engineer: release test plans (TPL-TP) with scope, test levels, environments, synthetic test data, roles, entry and exit criteria, schedule and defect handling; test scenarios (TPL-TS) traced to requirements, business rules and user stories - positive, negative, boundary, end-to-end and regression - with Gherkin steps and evidence; test reports with coverage, defects, residual risk and go/no-go advice (TPL-TR, gate G6). Use for 'test plan for <release>', 'test scenarios for <BR or feature>', 'test report', 'go/no-go advice', 'test coverage'."
argument-hint: "[project] TP <release> | TS <BR or FE ID> | TR <release>"
---

# Test Design

Used by the Senior QA Engineer. Documents live in `<ID_CODE> - 03 Testing/` (`01 Test Plans`, `02 Test Scenarios`, `03 Test Reports`).

## Test Plan (TP)

1. Scope from the requirements, features and release notes of the release: in and out of scope, channels and outcomes.
2. Test levels with purpose, owner and environment: system, integration, end-to-end, business validation, exploratory, regression.
3. Evidence approach - check the Decision Register for agreed evidence rules.
4. Environments and test data per scenario group - synthetic or masked only, each with an owner.
5. Roles, entry and exit criteria aligned with G6, schedule (kick-off, test window, business validation, go/no-go, fallback date), defect severities, and risks and dependencies from the RAID Log.
6. Mark every gap `[TBC]` with an open question.

## Test Scenarios (TS)

1. Build the coverage table first: every in-scope requirement with its rules → scenarios.
2. Derive the scenarios with test design techniques:

   | Technique | Use for |
   |---|---|
   | Equivalence partitions and boundary values | Every parameter, e.g. day 13, 14 and 15 of a 14-day window |
   | Decision tables | Combinations of rules and conditions |
   | State transitions | Case and issue lifecycles |
   | End-to-end chains | Paths across systems and teams |
   | Error guessing and exploratory charters | Risky areas, integrations, data quality |

3. Each scenario: `TS-##`, title, channel, requirement and rule IDs, type (`Positive`, `Negative`, `Boundary`, `End-to-end`, `Regression`), priority, preconditions, synthetic test data, Gherkin steps, check points per system and the evidence to capture.
4. Regression: existing behaviour that the change touches and must keep.

## Test Report and Go/No-Go (TR)

1. Collect the results per scenario from the user or from result files - never assume a result.
2. Execution summary per test level; requirement coverage per priority (tested, passed).
3. Defects in a table `Title`, `Severity`, `Steps`, `Expected`, `Actual`, `Status`, `Workaround`, `Accepted by`, `Issue` - the Publisher can create bug issues from it.
4. Deviations from the plan and residual risks with mitigation and owner.
5. Evaluate every go/no-go criterion and advise `GO`, `GO with conditions` (each condition with an owner) or `NO-GO`. The Go/No-Go forum decides; its decision goes into the Decision Register.

| Severity | Meaning | Expected handling |
|---|---|---|
| 1 - Blocking | Main flow broken, no workaround | Fix before go-live |
| 2 - Major | Main flow impacted, workaround costly | Fix, or workaround accepted by the business |
| 3 - Minor | Limited impact | Backlog |
| 4 - Cosmetic | Layout or text | Backlog |

For every document: bump the version, add a document-control row, update the Traceability Matrix and run the Quality Reviewer.
