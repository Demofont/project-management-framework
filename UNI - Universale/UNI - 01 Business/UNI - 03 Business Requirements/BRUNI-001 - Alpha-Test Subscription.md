---
id: "BRUNI-001"
title: "Alpha-Test Subscription"
type: business-requirements
status: Draft
version: "0.4"
owner: "TBD"
approvers: ["TBD", "TBD", "TBD"]
increment: "[TBC]"
last_updated: "2026-11-30"
sources: ["BAUNI-001", "CODE-universale@68e6d73"]
related: ["BAUNI-001"]
---

# BRUNI-001 - Alpha-Test Subscription

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial draft from BAUNI-001 as-built candidates; G2 exception accepted by user | BAUNI-001, CODE-universale@68e6d73 |
| 0.2 | 2026-11-30 | AI (Senior Business Analyst) | Rebuild to TPL-BR sections 1–7; NFR categories and columns aligned; Open Items refreshed from BAUNI-001 (incl. Q-062) | BAUNI-001, CODE-universale@68e6d73 |
| 0.3 | 2026-11-30 | AI (Senior Business Analyst) | Align to TPL-BR sections 1–5; remove Acceptance Criteria, Data Requirements and Open Items | same sources |
| 0.4 | 2026-11-30 | AI (Senior Business Analyst) | Strict TPL-BR alignment: remove non-template prose (increment notes, section preambles, acceptance-criteria/section-6 leftovers, post-traceability notes) | same sources |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business process owner | TBD | Open | - |
| Operations | TBD | Open | - |
| Product Owner | TBD | Open | - |

## 1. Purpose

This specification states the business requirements for alpha-test and newsletter sign-up on the Universale landing page, as evidenced in [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) and code baseline `CODE-universale@68e6d73`. A visitor shall be able to submit first name, last name, email and interest flags; the system shall validate, normalise and persist a subscription, and return an in-page outcome without leaving the landing page. Requirements cover create-path behaviour only; they do not treat the unauthenticated subscriber list as desired capability (I-003). Purpose, consent, retention, list access, post-sign-up contact, storage-unavailable visitor outcome and checkbox-rule resolution remain open and block G3.

## 2. Scope

| In scope | Out of scope (and where it goes) |
|---|---|
| Landing-page sign-up form (`SignupForm` on Home `#signup`) | Cognito account registration and sign-in (Account and Authentication topic) |
| Create path: submit, validate, persist subscription (`POST /api/subscribe` as-built) | Cart, checkout and orders |
| In-page success and error feedback after a create attempt | Outbound email send or staff follow-up workflow (none in as-built subscribe path; Q-018) |
| Subscription data elements as in the MongoDB `Subscription` model | Preference change or update of an existing subscription (no update route used by UI; Q-019) |
| Privacy and access constraints on subscriber data as NFRs (I-003, Q-006) | Keeping `GET /api/subscribe` public as a desired capability |
| - | Any to-be redesign not agreed; live volumes [TBC Q-015]; intended visitor outcome when storage is unavailable [TBC Q-062] |

## 3. Functional Requirements

| ID | Title | Actor or System | Behaviour and Rationale | Priority |
|---|---|---|---|---|
| FR-01 | Submit sign-up form | Visitor | The visitor shall submit **First Name**, **Last Name**, **Email**, and interest flags for alpha testing and newsletter from the landing-page form when fields are completed and the form allows submit, so that early-access or newsletter interest is captured. Source: BAUNI-001 CRQ-01, S-01, S-02, S-03; BRC-05, BRC-06. | Must |
| FR-02 | Persist subscription | System | The system shall persist a subscription record with email, first name, last name, `alphaTesting`, `newsletter`, `createdAt` and `updatedAt` when a valid create request is accepted, so that the interest is stored for later use under agreed purpose (Q-006). Source: BAUNI-001 CRQ-02, S-01, S-10; BRC-07. | Must |
| FR-03 | Reject missing identity fields | System | The system shall reject a create request that omits email, first name or last name when those fields are missing, so that incomplete records are not stored (HTTP 400; message that those fields are required). Source: BAUNI-001 CRQ-03, S-05; BRC-01. | Must |
| FR-04 | Reject invalid email format | System | The system shall reject a create request whose email fails the format check `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` when format validation runs, so that only well-formed addresses are stored (HTTP 400; message "Invalid email format"). Source: BAUNI-001 CRQ-04, S-04, S-06; BRC-02. | Must |
| FR-05 | Reject duplicate email | System | The system shall reject a create request when the email is already present in subscriptions (match on lower-cased trimmed email, including MongoDB duplicate key 11000), so that each email has at most one subscription (HTTP 409; message that the email is already subscribed). Source: BAUNI-001 CRQ-05, S-07, S-08; BRC-03. | Must |
| FR-06 | In-page outcome message | Visitor | The visitor shall see an in-page success or error message after a create attempt when the attempt completes, so that the outcome is clear without leaving the landing page. Source: BAUNI-001 CRQ-06, S-01, S-04, S-05 to S-09. | Must |
| FR-07 | Normalise email and names | System | The system shall store email lower-cased and trimmed, and first name and last name trimmed, when a create request is accepted for persistence, so that duplicate detection and display are consistent. Source: BAUNI-001 CRQ-07, S-01, S-07; BRC-04. | Should |

## 4. Non-Functional Requirements

| ID | Category | Requirement | Measure or acceptance | Priority |
|---|---|---|---|---|
| NFR-01 | Audit trail | Create-path outcomes (accepted, validation failed, duplicate, server failure) shall be auditable without writing subscriber email or names in clear text to application logs. | No clear-text email or name appears in subscribe-path logs for success or failure events. As-built today logs personal data (I-003); remediate under that issue. Retention of audit records: [TBC Q-006]. | Must |
| NFR-02 | Archiving and retention | Subscriber personal data shall be retained only for the agreed purpose and period; there is no as-built outbound subscribe communication to archive. | Retention period and disposal rule: [TBC Q-006]. Outbound confirmation or staff contact archive: [TBC Q-018] (none in as-built path). | Must |
| NFR-03 | Configurability | Validation rules, interest-flag rules and retention parameters for subscribe shall be configurable only where an agreed business need exists. | Configurable parameters and owners: [TBC]. Checkbox rule remains unresolved (Q-021); no inventing of a configuration model. | Could |
| NFR-04 | Privacy and security | Subscriber list and personal data shall not be readable by unauthenticated callers; access shall follow agreed roles (Q-006, Q-020). Logging shall not expose personal data (see NFR-01). | `GET` of all subscriptions without authentication is not an accepted capability (I-003). Unauthenticated list access returns denial (or the route is removed). Agreed accessors: [TBC Q-006, Q-020]. | Must |
| NFR-05 | Performance and volumes | Create and list operations shall meet agreed response-time and volume targets for subscribe traffic. | Targets and expected subscriber volumes: [TBC Q-015]. Platform-wide rate limit may apply; subscribe-specific limits: [TBC]. | Must |
| NFR-06 | Availability | The visitor shall receive a defined outcome when subscription storage is unavailable. | Intended visitor message and fate of the submission when storage is unavailable: [TBC Q-062]. As-built unexpected failure returns HTTP 500 (FR-02 unhappy path). | Should |
| NFR-07 | Monitoring and reporting | Volumes of create outcomes (201, 400, 409, 500) shall be observable for operations without exposing personal data in metrics labels. | Outcome counts are available to authorised operators; metric labels contain no email or name. Dashboard owner and tooling: [TBC]. | Should |
| NFR-08 | Accessibility | The landing-page sign-up form shall meet the agreed accessibility standard for user interfaces. | Target standard and conformance level: [TBC]. No accessibility requirement evidenced in BAUNI-001. | Could |

## 5. Traceability

| Requirement | Source | Document | Design | Test | Story |
|---|---|---|---|---|---|
| FR-01 | CRQ-01; S-01, S-02, S-03; BRC-05, BRC-06 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| FR-02 | CRQ-02; S-01, S-10; BRC-07 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| FR-03 | CRQ-03; S-05; BRC-01 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| FR-04 | CRQ-04; S-04, S-06; BRC-02 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| FR-05 | CRQ-05; S-07, S-08; BRC-03 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| FR-06 | CRQ-06; S-01, S-04, S-05 to S-09 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| FR-07 | CRQ-07; S-01, S-07; BRC-04 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| NFR-01 | I-003; Q-006 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| NFR-02 | Q-006; Q-018 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| NFR-03 | Q-021; [TBC] | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| NFR-04 | I-003; Q-006; Q-020 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| NFR-05 | Q-015 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| NFR-06 | Q-062 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| NFR-07 | BAUNI-001 §11.2; I-003 | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
| NFR-08 | [TBC] | [BAUNI-001](../UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | - | - | - |
