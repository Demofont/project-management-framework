---
id: "BRUNI-007"
title: "Platform Operations"
type: business-requirements
status: Draft
version: "0.4"
owner: "TBD"
approvers: ["TBD", "TBD", "TBD"]
increment: "[TBC]"
last_updated: "2026-11-30"
sources: ["BAUNI-007", "CSAUNI-001", "RBUNI-001", "CODE-universale@68e6d73"]
related: ["ADRUNI-001", "ADRUNI-004", "D-001", "D-004", "A-001", "I-001"]
---

# BRUNI-007 - Platform Operations

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial draft from BAUNI-007 candidate requirements (G2 Not ready accepted) | BAUNI-007, CSAUNI-001, RBUNI-001, CODE-universale@68e6d73 |
| 0.2 | 2026-11-30 | AI (Senior Business Analyst) | Rebuilt to TPL-BR: section 3 summary table, 3.1 Acceptance Criteria with FR-01..FR-16 Gherkin, NFR Priority column, Open Items from BAUNI-007 | BAUNI-007, CSAUNI-001, RBUNI-001, CODE-universale@68e6d73 |
| 0.3 | 2026-11-30 | AI (Senior Business Analyst) | Align to TPL-BR sections 1–5; remove Acceptance Criteria, Data Requirements and Open Items | same sources |
| 0.4 | 2026-11-30 | AI (Senior Business Analyst) | Strict TPL-BR alignment: remove non-template prose (increment notes, section preambles, acceptance-criteria/section-6 leftovers, post-traceability notes) | same sources |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business process owner | TBD | Open | - |
| Operations | TBD | Open | - |
| Product Owner | TBD | Open | - |

## 1. Purpose

This specification states the operability requirements for hosting, deploying, monitoring, securing and recovering the Universale platform so that Operations can keep agreed environments available and safe to change. It turns the candidate requirements of [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) into atomic, testable requirements. Product features (designer, AI, catalogue, orders) are out of scope except where they depend on platform start-up, health or configuration. Hosting on compute instances provisioned as infrastructure-as-code and deployed by automation is treated as a constraint from Proposed decision D-004, not as a free design choice in this draft.

## 2. Scope

| In scope | Out of scope (and where it goes) |
|---|---|
| Deploy, verify, restart, roll back and observe frontend and backend of agreed environments | Product capabilities (BAUNI topics other than Platform Operations) |
| Health signals used for traffic and release success, including operational database reachability | Live supplier console configuration until verified (Q-001, A-002) |
| Secrets handling for platform credentials (store, logs, rotation outcome) | Credential values; rotation execution steps (A-001 owns the action) |
| Rate limiting behaviour behind the load balancer for visitors versus health probes | Commercial contracts with AWS, Atlas, GitHub and other suppliers |
| Network exposure limited to load balancing and authorised administration | To-be target operating model beyond these requirements (Q-086 to Q-089) |
| Production storage configuration keys required for backend start | Application data models and asset layout detail ([ISUNI-005](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md)) |
| Monitoring and alerting contacts; routine check ownership and frequency | Naming of on-call individuals until Q-056 is answered |
| Constraint: infrastructure-as-code apply and automation deploy (D-004 Proposed) | Confirmation of D-001 / D-004 (Decision Register) |

## 3. Functional Requirements

| ID | Title | Actor or System | Behaviour and Rationale | Priority |
|---|---|---|---|---|
| FR-01 | Pipeline deploy of an environment | As Operations | The Operations actor shall deploy the frontend and the backend of an agreed environment through the delivery pipeline when a release for that environment is authorised, so that both tiers are updated without undocumented manual rebuilds. Source: BAUNI-007 CRQ-01, S-01; D-004 (Proposed) | Must |
| FR-02 | Post-deploy health gate | As the delivery pipeline | The delivery pipeline shall verify backend health after deployment before treating the release as successful when a deploy has finished installing, so that a failed start is not marked as done. Source: BAUNI-007 CRQ-02, S-05; RBUNI-001 section 2 | Must |
| FR-03 | Service restart without redeploy | As Operations | The Operations actor shall restart the frontend web server and the backend service without a full redeploy when either process is unhealthy, so that recovery is faster than a full release. Source: BAUNI-007 CRQ-03, S-06, S-07; RBUNI-001 | Must |
| FR-04 | Health reflects database | As the platform | The platform shall expose a health endpoint suitable for load-balancer and release checks that reports unhealthy when the operational database is unreachable, so that traffic and releases do not treat a dead data store as healthy. Source: BAUNI-007 CRQ-04, S-09, I-009; RBUNI-001 section 2 | Must |
| FR-05 | Reviewed infrastructure apply | As the delivery process | The delivery process shall prevent unreviewed infrastructure apply to production when the change can affect the production environment, so that destructive or unintended infrastructure change is gated. Source: BAUNI-007 CRQ-05, I-007; D-004 (Proposed) | Must |
| FR-06 | Environment-to-branch mapping | As the delivery process | The delivery process shall deploy the branch agreed for each environment when installing application code for that environment, so that production does not always receive a fixed branch name that may lag features. Source: BAUNI-007 CRQ-06, I-006, I-010; Q-001, Q-059 | Must |
| FR-07 | Credentials out of source and logs | As the organisation | The organisation shall keep platform credentials out of source control and out of deployment and application logs when secrets are stored, transmitted or written to diagnostic output, so that exposure (I-001, I-004) does not continue. Source: BAUNI-007 CRQ-07, I-001, I-004, A-001 | Must |
| FR-08 | Rollback to known-good build | As Operations | The Operations actor shall restore a previous known-good application build within the agreed recovery time when a release must be undone, so that visitors are not left without a working site. Source: BAUNI-007 CRQ-08, S-11; RBUNI-001 section 5; Q-057 | Must |
| FR-09 | Per-client rate limits | As the platform | The platform shall apply rate limits per client behind the load balancer and shall not count health-check traffic toward visitor limits when requests are received, so that one shared counter does not block all visitors (I-017). Source: BAUNI-007 CRQ-09, S-10, I-017 | Must |
| FR-10 | Unavailability alerting | As the platform | The platform shall provide monitoring and alerting for site and API unavailability to an agreed contact when those failure modes occur, so that detection does not rely only on a browser or a red pipeline. Source: BAUNI-007 CRQ-10, I-009; RBUNI-001 section 2; Q-058 | Should |
| FR-11 | Verified operational runbook | As Operations | The Operations actor shall have a documented, verified runbook for the failure modes listed in RBUNI-001 when responding to incidents on agreed environments, so that recovery steps match the live environment. Source: BAUNI-007 CRQ-11; RBUNI-001; A-002, Q-001 | Should |
| FR-12 | Production storage configuration | As the platform | The platform shall include storage provider and bucket configuration for production so the backend can start under production settings when those keys are required, so that a release of current features does not exit at start (R-005). Source: BAUNI-007 CRQ-12, R-005, Q-002; ISUNI-005 | Must |
| FR-13 | Separated infrastructure state store | As the platform | The delivery process shall store infrastructure state separately from the application assets store and shall restrict application roles from modifying that state when state is persisted, so that application roles cannot alter infrastructure state (R-002). Source: BAUNI-007 CRQ-13, R-002; D-004 (Proposed) | Should |
| FR-14 | Database backup and network access | As Operations | The operational database backup policy and network access per environment shall meet the agreed recovery needs when data must be restored or connectivity recovered, so that restore is possible within agreed time. Source: BAUNI-007 CRQ-14, Q-009; ADRUNI-001; D-001 (Proposed) | Should |
| FR-15 | Limited network exposure | As the platform | The platform shall limit SSH and the backend application port to the paths required for load balancing and authorised administration when the environment is running, so that unnecessary public exposure is removed (I-008). Source: BAUNI-007 CRQ-15, I-008; CSAUNI-001 / AVUNI-005 | Should |
| FR-16 | Routine checks owned | As Operations | Routine operational checks for availability, disk, dependency scans and supplier readiness shall have an agreed owner and frequency when the platform is in service, so that silent degradation is less likely. Source: BAUNI-007 CRQ-16; RBUNI-001 section 3; Q-060 | Could |

## 4. Non-Functional Requirements

| ID | Category | Requirement | Measure or acceptance | Priority |
|---|---|---|---|---|
| NFR-01 | Audit trail | Authorised infrastructure applies and application releases to production shall leave an auditable record | Actor or identity, timestamp, environment and outcome retained for `[TBC]` retention period | Must |
| NFR-02 | Audit trail | Credential rotation and removal actions under A-001 shall be recorded without storing secret values | Record lists locations and completion; values `[removed]` | Must |
| NFR-03 | Archiving and retention | Pipeline logs and alert history used for operability audit shall be retained for the agreed period | Retention `[TBC]`; accessible to Operations | Should |
| NFR-04 | Archiving and retention | Operational database backups shall meet the agreed retention and RPO | Retention and RPO `[TBC]` (Q-009); FR-14 | Should |
| NFR-05 | Configurability | Environment-to-branch mapping, alert contact and rate-limit parameters shall be changeable without an undocumented emergency patch where the delivery process allows configuration | Changes go through the agreed configuration or pipeline path; parameters named in DR and FR-09 | Should |
| NFR-06 | Configurability | Production storage keys (DR-01, DR-02) shall be settable via the deployment configuration path without committing secret values | Keys present for production start; values not in git | Must |
| NFR-07 | Configurability | Where D-004 remains the hosting decision, infrastructure changes and application deploys for agreed environments shall go through the infrastructure-as-code and automation path rather than undocumented manual rebuilds of production hosts | D-004 status Proposed until confirmed; FR-01, FR-05 | Must |
| NFR-08 | Privacy and security | Platform credentials shall not appear in the repository, deployment logs or application logs | Zero live secret values in tracked files and sampled logs; A-001 closed for historical exposure | Must |
| NFR-09 | Privacy and security | Secrets shall exist only in an approved secret store accessible to authorised identities | Store location `[TBC]`; unauthorised read denied; values never copied into this BR | Must |
| NFR-10 | Privacy and security | Network paths for SSH and the backend application port shall be limited to authorised administration and load-balancing needs | FR-15 scenarios pass; no public documentation of addresses or identifiers | Should |
| NFR-11 | Privacy and security | Infrastructure state shall not be writable by application compute roles | FR-13 denial scenario passes | Should |
| NFR-12 | Performance and volumes | Rate limiting shall enforce the agreed per-client limit without blocking unrelated clients | Baseline L = 100 requests and W = 15 minutes as coded pending confirmation; FR-09 boundary scenarios | Must |
| NFR-13 | Performance and volumes | Expected visitor, design, AI, order and admin volumes shall drive capacity once supplied | Volumes `[TBC]` (BAUNI-007 Q-015); no invented figures in this BR | Could |
| NFR-14 | Availability | Agreed environments shall meet the availability target once set | Target `[TBC]` (BAUNI-007 Q-015); measured as successful visitor reachability of site and API over the agreed window | Should |
| NFR-15 | Availability | Recovery after a failed release or service outage shall meet the agreed RTO | RTO `[TBC]` (Q-057); FR-08 acceptance uses the same figure | Must |
| NFR-16 | Availability | Loss of a single compute instance shall have a documented impact and recovery path | Impact and path documented in the runbook; automatic redundancy `[TBC]` (I-009 as-is is single instance per tier) | Should |
| NFR-17 | Monitoring and reporting | Site and API unavailability shall be detectable without relying solely on a human opening a browser | Detection signal present; alert path per FR-10; threshold `[TBC]` (Q-058) | Should |
| NFR-18 | Monitoring and reporting | Release outcomes (success or failure of deploy and health gate) shall be visible to Operations | Pipeline result visible for every production release attempt | Must |
| NFR-19 | Monitoring and reporting | Volumes of deploy successes, deploy failures and alert events shall be reportable per environment | Counts exportable or viewable per calendar month; tooling `[TBC]` | Could |
| NFR-20 | Monitoring and reporting | Routine checks shall run at the agreed frequency with a named owner; unused modules treatment shall be agreed | Frequency and owner `[TBC]` (Q-060); unused treatment `[TBC]` (Q-061); FR-16 | Could |
| NFR-21 | Accessibility | Any operator-facing screens used for monitoring, alerting or release status that this topic introduces shall meet the accessibility baseline agreed for Universale UI | Standard and level `[TBC]`; this topic has no inventable new operator UI beyond existing pipeline and console surfaces | Could |

## 5. Traceability

| Requirement | Source | Document | Design | Test | Story |
|---|---|---|---|---|---|
| FR-01 | CRQ-01, S-01, D-004 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-02 | CRQ-02, S-05 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md), [RBUNI-001](../../UNI%20-%2005%20Operations/UNI%20-%2002%20Runbooks/RBUNI-001%20-%20Universale%20Platform.md) | - | - | - |
| FR-03 | CRQ-03, S-06, S-07 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md), [RBUNI-001](../../UNI%20-%2005%20Operations/UNI%20-%2002%20Runbooks/RBUNI-001%20-%20Universale%20Platform.md) | - | - | - |
| FR-04 | CRQ-04, S-09, I-009 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-05 | CRQ-05, I-007, BRL-C-004 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-06 | CRQ-06, I-006, I-010 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-07 | CRQ-07, I-001, I-004, A-001 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-08 | CRQ-08, S-11, Q-057 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md), [RBUNI-001](../../UNI%20-%2005%20Operations/UNI%20-%2002%20Runbooks/RBUNI-001%20-%20Universale%20Platform.md) | - | - | - |
| FR-09 | CRQ-09, S-10, I-017 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-10 | CRQ-10, I-009, Q-058 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-11 | CRQ-11, AS-002, A-002 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md), [RBUNI-001](../../UNI%20-%2005%20Operations/UNI%20-%2002%20Runbooks/RBUNI-001%20-%20Universale%20Platform.md) | - | - | - |
| FR-12 | CRQ-12, R-005, Q-002 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-13 | CRQ-13, R-002 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-14 | CRQ-14, Q-009, D-001 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-15 | CRQ-15, I-008 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | - | - | - |
| FR-16 | CRQ-16, Q-060 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md), [RBUNI-001](../../UNI%20-%2005%20Operations/UNI%20-%2002%20Runbooks/RBUNI-001%20-%20Universale%20Platform.md) | - | - | - |
| NFR-01..NFR-21 | Q-057, I-001, I-009, D-004, Q-009, Q-058, Q-060, Q-061 | [BAUNI-007](../UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md), [RBUNI-001](../../UNI%20-%2005%20Operations/UNI%20-%2002%20Runbooks/RBUNI-001%20-%20Universale%20Platform.md), [CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) | - | - | - |
