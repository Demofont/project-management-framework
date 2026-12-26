---
id: "BRUNI-002"
title: "Account and Authentication"
type: business-requirements
status: Draft
version: "0.4"
owner: "TBD"
approvers: ["TBD", "TBD", "TBD"]
increment: "[TBC]"
last_updated: "2026-11-30"
sources: ["BAUNI-002", "ISUNI-002", "CODE-universale@68e6d73"]
related: ["BAUNI-002"]
---

# BRUNI-002 - Account and Authentication

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial draft from BAUNI-002 candidate requirements CRQ-01 to CRQ-11 | BAUNI-002, ISUNI-002, CODE-universale@68e6d73 |
| 0.2 | 2026-11-30 | AI (Senior Business Analyst) | Rebuilt to match TPL-BR sections 1–7; Open Items refreshed with Q-065 and Q-066 | BAUNI-002, ISUNI-002, CODE-universale@68e6d73 |
| 0.3 | 2026-11-30 | AI (Senior Business Analyst) | Align to TPL-BR sections 1–5; remove Acceptance Criteria, Data Requirements and Open Items | same sources |
| 0.4 | 2026-11-30 | AI (Senior Business Analyst) | Strict TPL-BR alignment: remove non-template prose (increment notes, section preambles, acceptance-criteria/section-6 leftovers, post-traceability notes) | same sources |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business process owner | TBD | Open | - |
| Operations | TBD | Open | - |
| Product Owner | TBD | Open | - |

## 1. Purpose

This specification states the business requirements for Account and Authentication on the Universale platform: how a visitor registers a Cognito-backed account, confirms email, signs in, recovers a password, and how the platform returns and holds tokens for a signed-in session. It turns [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) candidate requirements CRQ-01 to CRQ-11 into atomic, testable requirements. It does not define an agreed authorisation model for product or API routes (Q-004, I-002) or close frontend–backend account-flow mismatches (I-005).

## 2. Scope

| In scope | Out of scope (and where it goes) |
|---|---|
| Registration with user name, email, password and optional given and family names | Alpha-test / newsletter subscription (separate topic) |
| Sign-in with Cognito user name or email and password; issue of access, ID and refresh tokens | Cart, checkout, payment, saved designs |
| Refusal of duplicate user name and of passwords shorter than 8 characters at the API | Live Cognito console configuration except as open questions (Q-003, R-004, DEP-001) |
| Email confirmation (`confirm-signup`) and resend of confirmation code | Administrator governance and who may do what on write, admin, order and AI routes until Q-004 / A-003 |
| Password-reset request and confirmation | Working logout, session refresh and profile endpoints called by the frontend but not exposed as built (I-005) — Won't (this increment); see BA open questions |
| Cognito authentication challenge completion through the platform | Admin Cognito user-list and admin user-management APIs beyond CRQ-01 to CRQ-11 (not promoted in BAUNI-002) |
| Retrieval of current Cognito user attributes with a Bearer access token | Platform hosting, secret rotation and Cognito client-secret handling (Platform Operations) |
| Authentication health indication for Cognito configuration presence | MFA product experience until Q-023; terms, marketing and remember-me behaviour until Q-026, Q-027 |

## 3. Functional Requirements

| ID | Title | Actor or System | Behaviour and Rationale | Priority |
|---|---|---|---|---|
| FR-01 | Register account | Visitor | The Visitor shall register an account by providing a user name, email, password and optional given and family names through the platform when Cognito is configured and the user name is free, so that the Visitor becomes a Cognito-backed registered user. Source: CRQ-01; BAUNI-002 S-01; ISUNI-001 §4.2 | Must |
| FR-02 | Refuse duplicate user name | Platform | The Platform shall refuse registration when the Cognito user name already exists, so that each Cognito user name remains unique. Source: CRQ-02; BAUNI-002 S-02 | Must |
| FR-03 | Enforce minimum password length | Platform | The Platform shall refuse a registration or password-reset password shorter than 8 characters at the API, so that weak short passwords are rejected before Cognito. Source: CRQ-03; BAUNI-002 S-03, S-17; BRC-02 | Must |
| FR-04 | Sign in and receive tokens | Visitor | The Visitor shall sign in with a Cognito user name or email and password and receive access, ID and refresh tokens when Cognito authenticates, so that the Visitor can use a signed-in session. Source: CRQ-04; BAUNI-002 S-07, S-08; [ISUNI-002](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md) | Must |
| FR-05 | Refuse invalid or unconfirmed sign-in | Platform | The Platform shall refuse sign-in when the password is wrong, the account is unconfirmed, or no account matches the email supplied, so that only eligible accounts receive tokens. Source: CRQ-05; BAUNI-002 S-09 to S-12 | Must |
| FR-06 | Complete authentication challenge | Visitor | The Visitor shall complete a Cognito authentication challenge returned at sign-in by submitting challenge responses through the platform, so that sign-in can finish when Cognito requires a further step. Source: CRQ-06; BAUNI-002 S-13 | Should |
| FR-07 | Confirm registration | Visitor | The Visitor shall confirm registration with a confirmation code issued by Cognito via the platform confirm-signup behaviour, so that the account becomes confirmed and the Visitor can sign in. Source: CRQ-07; BAUNI-002 S-14, S-15; backend `POST /api/auth/confirm-signup` | Must |
| FR-08 | Reset password | Visitor | The Visitor shall request a password-reset code and set a new password with that code through the platform, so that the Visitor can regain access when the password is forgotten. Source: CRQ-08; BAUNI-002 S-16, S-17 | Must |
| FR-09 | Resend confirmation code | Visitor | The Visitor shall request that Cognito resend a registration confirmation code through the platform, so that confirmation can complete when the first code is missing or expired. Source: CRQ-09; BAUNI-002 S-18 | Should |
| FR-10 | Retrieve current user | Signed-in Client | The signed-in Client shall retrieve the current Cognito user attributes by presenting a Bearer access token, so that the product can show the signed-in identity. Source: CRQ-10; BAUNI-002 S-19 | Should |
| FR-11 | Authentication health | Platform | The Platform shall expose an authentication health indication that reports whether Cognito configuration is present, so that operators can see whether auth is configured. Source: CRQ-11; `GET /api/auth/health` | Could |

## 4. Non-Functional Requirements

| ID | Category | Requirement | Measure or acceptance | Priority |
|---|---|---|---|---|
| NFR-01 | Audit trail | Authentication milestones that affect account state (registration, confirmation, sign-in success or failure category, password reset request and confirmation) shall be detectable for support without storing passwords or raw tokens | Support can determine outcome category per event type in an agreed channel; passwords and raw tokens never stored in audit content | Should |
| NFR-02 | Archiving and retention | Retention, disposal and archive rules for account-related audit records, confirmation and reset communications, and any retained auth event history shall be agreed | Retention period and disposal rule [TBC]; no invented period in this BR | Could |
| NFR-03 | Configurability | Cognito pool password policy, MFA, attributes including `custom:role`, app client and email sending per environment shall be known and documented (Q-003) | Q-003 Answered with per-environment settings recorded; until then further policy beyond API length 8 remains [TBC] | Must |
| NFR-04 | Privacy and security | The platform shall not publish Cognito client secrets, pool identifiers beyond what operators already hold, or live token values in requirements, examples or logs intended for shared documents | No secret or live token values appear in this specification or its examples; examples remain synthetic | Must |
| NFR-05 | Privacy and security | Access and refresh tokens held in browser `localStorage` (I-015) shall be treated as sensitive session material: the product shall minimise exposure to script access and shall define an accepted residual risk or alternative storage when security review closes I-015 | I-015 remains Open until an accepted approach is recorded; no production acceptance of unreviewed `localStorage` token storage without that decision | Should |
| NFR-06 | Privacy and security | Sign-in and account-existence responses shall not unnecessarily disclose whether an account exists, and shall not write email or user name to application logs beyond what is agreed for operations (I-003 auth-related) | Conflict with as-built 404 `UserNotFoundException` and sign-in logging remains Open under I-003; target behaviour is no account-existence oracle and no email/user name in routine auth logs unless explicitly agreed | Should |
| NFR-07 | Privacy and security | Write, administrator, order and AI API operations shall require a valid authenticated session before they mutate or expose protected data, once the who-may-do-what model is agreed (candidate from I-002, A-003, Q-004) | Until Q-004 is answered, scope of protected operations is [TBC]; proposed measure: unauthenticated callers receive refusal on agreed write and admin routes; full role model remains Open | Must |
| NFR-08 | Privacy and security | Frontend route access that must not be usable anonymously shall require a signed-in user when the authorisation model says so (I-002; today every route uses `requireAuth={false}`) | Agreed protected screens redirect or block anonymous Visitors; list of protected screens [TBC] (Q-004) | Should |
| NFR-09 | Performance and volumes | Registration, sign-in, confirmation and reset shall meet agreed response-time and volume targets for account traffic | Targets and expected account volumes [TBC] (Q-015); no invented figures in this BR | Could |
| NFR-10 | Availability | Account registration and sign-in depend on AWS Cognito per environment (DEP-001, R-004) | When Cognito is unreachable or unconfigured, the Visitor receives a controlled failure without tokens; health indication supports detection (FR-11) | Must |
| NFR-11 | Monitoring and reporting | Volumes of registration, sign-in success and failure, and confirmation and reset outcomes shall be reportable once measures are agreed | Reportable counts per outcome once volume questions are answered (Q-015); metric labels contain no live tokens or passwords | Could |
| NFR-12 | Accessibility | Authentication screens and controls (register, sign-in, confirm, reset) shall meet the accessibility standard agreed for Universale UI | Standard and level [TBC]; no invented WCAG level in this BR | Could |

## 5. Traceability

| Requirement | Source | Document | Design | Test | Story |
|---|---|---|---|---|---|
| FR-01 | CRQ-01; S-01; S-06 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| FR-02 | CRQ-02; S-02 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| FR-03 | CRQ-03; S-03; S-17; BRC-02 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| FR-04 | CRQ-04; S-07; S-08 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md); [ISUNI-002](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md) | - | - | - |
| FR-05 | CRQ-05; S-09 to S-12 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| FR-06 | CRQ-06; S-13 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md); [ISUNI-002](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md) | - | - | - |
| FR-07 | CRQ-07; S-14; S-15 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| FR-08 | CRQ-08; S-16; S-17 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| FR-09 | CRQ-09; S-18 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| FR-10 | CRQ-10; S-19 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| FR-11 | CRQ-11 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
| NFR-01 to NFR-12 | I-002; I-003; I-015; Q-003; Q-004; Q-015; A-003; DEP-001; R-004 | [BAUNI-002](../UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | - | - | - |
