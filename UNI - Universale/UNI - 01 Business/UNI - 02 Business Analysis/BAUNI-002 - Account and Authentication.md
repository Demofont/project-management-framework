---
id: "BAUNI-002"
title: "Account and Authentication"
type: business-analysis
status: Draft
version: "0.3"
owner: "TBD"
increment: "[TBC]"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73", "CSAUNI-001", "ISUNI-002", "MTG-2025.08.01-Achieve-Frontend", "MTG-2025.08.01-Continue", "MTG-2025.08.01-Reach-Coverage", "MTG-2025.08.01-Reach-Coverage-B", "MTG-2025.08.02-Achieve-Front-End", "MTG-2025.08.02-Cognito-Schema", "MTG-2025.09.06-Infrastructure-Auth", "MTG-2026.02.03-Architect-Auth", "MTG-2026.02.07-Backend-Auth", "MTG-2026.02.07-Front-End-Subscription", "MTG-2026.07.11-Architectural-Review-Platform", "MTG-2026.11.29-Documentation-Subscription"]
related: ["ISUNI-001", "ADRUNI-002", "D-002", "I-002", "I-005", "I-015", "R-004", "Q-003", "Q-004", "A-003", "BRUNI-002"]
---

# BAUNI-002 - Account and Authentication

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial as-is draft from reverse-engineered architecture and code | CODE-universale@68e6d73, CSAUNI-001, ISUNI-002, ISUNI-001, ADRUNI-002 |
| 0.2 | 2026-11-29 | AI (Senior Business Analyst) | Trimmed to TPL-BA sections 1–6 | CODE-universale@68e6d73, CSAUNI-001, ISUNI-002, ISUNI-001, ADRUNI-002 |
| 0.3 | 2026-11-29 | AI (Senior Business Analyst) | Meeting evidence for auth route, Cognito outside Terraform, email login, designer access and enforcement gaps; Q-003/Q-004 notes; Q-065/Q-066 | MTG-2025.08.01-Continue, MTG-2025.08.02-Cognito-Schema, MTG-2025.09.06-Infrastructure-Auth, MTG-2026.02.03-Architect-Auth, MTG-2026.02.07-Backend-Auth, MTG-2026.02.07-Front-End-Subscription, MTG-2026.07.11-Architectural-Review-Platform, MTG-2026.11.29-Documentation-Subscription |

## 1. Summary

Account and Authentication covers how visitors create Cognito accounts, sign in, confirm email, reset passwords and how tokens and roles are handled. As-built evidence at `CODE-universale@68e6d73` plus meeting summaries: the product auth page is `/auth` (not `/login`); Cognito is directed outside Terraform after a schema apply failure (aligns with D-002 Proposed); email is the main login identifier; designer access is directed public for now with an environment auth bypass, with later role-gating planned under the designer topic. Auth is still not enforced end to end; tokens sit in `localStorage`; logout/refresh/profile contracts remain broken (I-005). Increment and authorisation model are not agreed. Gate G2 is not met.

> [!IMPORTANT]
> **Readiness for requirements (G2):** Not ready - blocking: Q-004 (who may do what, and who are administrators); increment and scope not agreed (`[TBC]`); D-002 only Proposed; incomplete account flows (I-005); no enforced authentication on routes (I-002); Cognito pool settings and Terraform posture unknown (Q-003, Q-066); open scenario gaps Q-022 to Q-029 and Q-065; credential rotation sequenced with auth enforcement remains open under A-001 (Platform Operations) and A-003.

## 2. Context and Problem Statement

Universale presents itself as an e-commerce market with 3D customisable products ([Project Context](../../UNI%20-%2000%20Project/Project%20Context.md)). Account registration and sign-in exist so visitors can become registered users. The code knows roles `user` and `admin` via Cognito attribute `custom:role`, but every screen uses `requireAuth={false}` and the backend never mounts `auth.middleware.ts` ([CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md), [AVUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-001%20-%20Application%20Usage.md); confirmed again in [MTG-2026.07.11-Architectural-Review-Platform](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.07.11%20-%20Architectural%20Project%20Review%20-%20Platform.md) and [MTG-2026.11.29-Documentation-Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20Subscription%20Auth%20Designer.md)).

Why this matters:

- **Risk:** Anyone who can reach the API can change catalogue data, list Cognito users, place Printful orders and use AI credit (I-002). Architectural review stressed fixing security (wire auth; rotate leaked secrets under A-001) before any re-platforming ([MTG-2026.07.11-Architectural-Review-Platform](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.07.11%20-%20Architectural%20Project%20Review%20-%20Platform.md)).
- **Client impact:** Visitors who register may be told their email is verified when it is not; logout, session refresh, profile and several recovery flows fail against the live API contract (I-005). Production Cognito sign-in and session persistence were repeatedly broken by proxy targets, response handling and missing Cognito client secret after deploy ([MTG-2025.09.06-Infrastructure-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.09.06%20-%20Infrastructure%20-%20Auth%20and%20Subscription.md)). A registration-versus-Cognito password mismatch handling gap remains open (Q-065).
- **Compliance:** Sign-in writes email or user name to application logs; sign-in responses can reveal whether an account exists (I-003 auth-related behaviour; subscriber list is out of this topic). Tokens are stored in browser `localStorage` (I-015; [MTG-2026.11.29-Documentation-Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20Subscription%20Auth%20Designer.md)).
- **Operability:** The Cognito user pool is created by hand and cannot be rebuilt from code (R-004, DEP-001); pool settings per environment are unknown (Q-003). After a Terraform apply failed with “cannot modify or remove schema items” on pool `eu-west-3_jsR6EItSK`, direction was that Cognito must not be managed in Terraform, and **NEVER APPLY TERRAFORM** was given for that session — consistent with D-002 Proposed (hand-created pool) but not an Agreed decision ([MTG-2025.08.02-Cognito-Schema](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.02%20-%20Error%20Updating%20Cognito%20User%20Pool%20Schema.md)).

**As-is behaviour.** A visitor opens `/auth` (directed as the correct auth page versus `/login`; build sessions also saw `Maximum call stack size exceeded` on `/auth` — [MTG-2025.08.01-Continue](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.01%20-%20Continue%20the%20Job.md)) and can register, sign in, submit a confirmation code, or request and complete a password reset. Email is directed as the main login identifier; show-password controls were directed on the auth forms ([MTG-2025.09.06-Infrastructure-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.09.06%20-%20Infrastructure%20-%20Auth%20and%20Subscription.md)). The Web Frontend calls the Backend API under `/api/auth/*`; the Backend API calls AWS Cognito ([MTG-2026.02.07-Backend-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Backend%20-%20Auth%20AI%20and%20Catalogue.md) directed Cognito for account management). Successful registration attempts SignUp then InitiateAuth and stores access and refresh tokens in browser `localStorage` (I-015); the sign-up response always sets `role: user` and `isEmailVerified: true` without reading Cognito (I-005). Sign-in accepts an email (resolved to Cognito user name via `listUsersByEmail`) or user name and password; Cognito may return tokens or a challenge handled via `respond-challenge`. Backend routes exist for confirm-signup, forgot-password, confirm-forgot-password, resend-confirmation, current user (`GET /api/auth/user` with Bearer token), token verify, admin user list and health. The frontend instead calls missing or differently named paths for logout, refresh, profile, confirm and reset-password, and often sends `email` where the backend expects `username` (I-005). `AuthGuard` leaves every product route open; unused middleware would treat `custom:role` = `admin` or `custom:isAdmin` = `true` as administrator. Designer was directed public for now with an environment-based auth bypass ([MTG-2026.02.07-Front-End-Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20Subscription%20Auth%20Designer.md)); a later direction is to merge designer and 3D editor into one role-gated `/designer` with AuthGuard and role-based menu access — primarily BAUNI-003, with access impact here under Q-004 ([MTG-2026.02.03-Architect-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md)). No to-be process is agreed.

**Scope.** In scope as-is: registration, sign-in, email confirmation, password reset and resend code via `/api/auth/*` and Cognito; token issue and browser storage; unused auth middleware and role checks; administrator Cognito user list and get-user API as built; conflicts between frontend auth client and backend routes (I-005); Cognito-versus-Terraform management posture as evidenced. Out of scope: alpha-test / newsletter subscription; cart, checkout, payment and saved designs; live Cognito console configuration except as open questions; platform hosting and secret rotation except where they touch Cognito credentials (A-001 lives under Platform Operations). Increment allocation is `[TBC]` - no increments defined in the [Project Profile](../../UNI%20-%2000%20Project/Project%20Profile.md). Primary actors are the visitor / registered user and an intended administrator (role `admin`; who they are is open under Q-004). Project owner is directed to for authorisation, admin identity, and terms/marketing consent; main developer for Cognito pool setup (Q-003). Pure test-coverage completion outcomes from August 2025 sessions are not lasting business rules for this topic and are omitted here.

**Unresolved conflicts.** Frontend calls `/auth/logout`, `/auth/refresh`, `GET`/`PUT /auth/profile`, `/auth/reset-password`, `/auth/confirm`, and `PUT`/`DELETE /auth/admin/user/{email}` while the backend exposes different or no routes; forgot-password and resend-confirmation field names also disagree (`email` vs `username`) - no agreed resolution (I-005). Sign-up claims email verified without Cognito confirmation. Auth middleware and role checks exist but are not applied; every frontend route sets `requireAuth={false}` pending Q-004 and A-003, while sessions also directed designer public / env bypass and later role-gated designer — unresolved until Q-004. OpenAPI sign-up fields `firstName`/`lastName` vs implementation `given_name`/`family_name` - code wins for as-is (I-011). README / earlier docs vs Cognito-behind-proxy as built - code and [ADRUNI-002](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-002%20-%20AWS%20Cognito%20Behind%20a%20Backend%20Auth%20Proxy.md) win. Production API base URL may omit `/api` while routes are under `/api/auth` (CSAUNI-001 INT-02; Q-001 outside this topic). Cognito schema cannot be changed via Terraform apply as attempted; whether a prepared plan that destroys Cognito Terraform resources should ever be applied remains open (Q-066) and does not change D-002 status (still Proposed).

## 3. Decisions

Mirrored from the [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md); the register wins if they differ.

| ID | Decision | Status | Date | Source |
|---|---|---|---|---|
| D-002 | Use AWS Cognito, called by the backend with a client secret, with the user pool created by hand - retrospective | Proposed | 2026-11-29 | [ADRUNI-002](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-002%20-%20AWS%20Cognito%20Behind%20a%20Backend%20Auth%20Proxy.md); Cognito-outside-Terraform direction after schema apply failure aligns with hand-created pool but does not Agree D-002 ([MTG-2025.08.02-Cognito-Schema](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.02%20-%20Error%20Updating%20Cognito%20User%20Pool%20Schema.md)) |

## 4. Open Questions

Topic questions from the [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md), including gaps where scenario outcomes are missing. Register items keep their register IDs.

| ID | Question | Directed to | Priority | Status | Answer or notes |
|---|---|---|---|---|---|
| Q-003 | How is the Cognito user pool set up per environment: user name, password policy, MFA, attributes including `custom:role`, app client and email sending? | Main developer | Blocking for G2 completeness of rules | Open | Source: ISUNI-002, R-004. Evidence: Terraform Cognito schema update failed; direction was not to manage Cognito in Terraform and not to apply Terraform in that session ([MTG-2025.08.02-Cognito-Schema](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.02%20-%20Error%20Updating%20Cognito%20User%20Pool%20Schema.md)). Aligns with D-002 Proposed (hand-created pool); D-002 status unchanged. Related: Q-066 |
| Q-004 | Which operations are for customers, which for administrators and which public, and who are the administrators? | Project owner | Blocking | Open | Source: I-002; required before A-003. Evidence: designer directed public for now with environment auth bypass ([MTG-2026.02.07-Front-End-Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20Subscription%20Auth%20Designer.md)); later merge of designer and 3D editor into one role-gated `/designer` with AuthGuard / role-based menu primarily BAUNI-003 ([MTG-2026.02.03-Architect-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md)); auth not enforced end to end and tokens in `localStorage` ([MTG-2026.07.11-Architectural-Review-Platform](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.07.11%20-%20Architectural%20Project%20Review%20-%20Platform.md), [MTG-2026.11.29-Documentation-Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20Subscription%20Auth%20Designer.md)). Sequencing with leaked-secret rotation: A-001 (Platform Operations) then A-003 |
| Q-022 | When Cognito leaves a new account unconfirmed and automatic sign-in after `POST /api/auth/signup` fails, what must the visitor do next, and what must the UI show? | TBD | Blocking | Open | Scenario gap after registration unhappy path; code returns a fallback without tokens |
| Q-023 | Is MFA required or planned in any environment, and if so how does the visitor complete the challenge through the product? | TBD | Blocking | Open | Challenge handling exists for generic Cognito challenges; MFA not evidenced as configured (Q-003) |
| Q-024 | Who sets and changes `custom:role`, and how does a person become an administrator? | Project owner | Blocking | Open | Middleware checks `custom:role` / `custom:isAdmin` but is unused; signup always returns `role: user` |
| Q-025 | When the access token expires and `/api/auth/refresh` does not exist, what is the required visitor experience? | TBD | Blocking | Open | Frontend calls `/auth/refresh` (I-005); no as-built refresh |
| Q-026 | Are **acceptTerms** and **acceptMarketing** recorded or enforced, and is terms acceptance mandatory for registration? | Project owner | Non-blocking | Open | Register form collects them; signup body does not map them to Cognito attributes |
| Q-027 | What does **rememberMe** change for session length or token storage? | TBD | Non-blocking | Open | Login form collects it; backend sign-in does not use it |
| Q-028 | On logout, must Cognito refresh tokens be revoked server-side, or is clearing browser storage enough? | TBD | Blocking | Open | Frontend calls missing `/auth/logout` then clears `localStorage` (I-005) |
| Q-029 | May one account hold concurrent sessions on multiple devices, and how are they ended? | TBD | Non-blocking | Open | No as-built session inventory or revoke API wired to routes |
| Q-065 | When the password used at registration does not match what Cognito holds for that account, what must the visitor see and be able to do? | TBD | Blocking | Open | Open gap from [MTG-2025.09.06-Infrastructure-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.09.06%20-%20Infrastructure%20-%20Auth%20and%20Subscription.md); production auth regressions also cited missing Cognito client secret after deploy |
| Q-066 | When, if ever, may Terraform be applied for Cognito (including a plan that destroys Cognito Terraform resources), IAM roles and Parameter Store changes, given the direction to keep Cognito outside Terraform and never to apply without an explicit ask? | Main developer | Blocking | Open | Shared with Platform Operations. From [MTG-2025.08.02-Cognito-Schema](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.02%20-%20Error%20Updating%20Cognito%20User%20Pool%20Schema.md); plan prepared, apply not run; does not change D-002 (still Proposed). Related: Q-003, R-004, DEP-001 |

## 5. Action Points

Mirrored from the [Action Register](../UNI%20-%2000%20Registers/Action%20Register.md) for this topic.

| ID | Action | Owner | Due | Status |
|---|---|---|---|---|
| A-003 | Verify tokens and roles on every write, administrator, order and AI route once Q-004 is answered | TBD | TBD | Open |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CODE-universale@68e6d73 | Code baseline `development` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
| CSAUNI-001 | Universale Platform (current-state architecture) | [CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| AVUNI-001 | Application Usage | [AVUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-001%20-%20Application%20Usage.md) |
| ISUNI-001 | Universale Backend REST API | [ISUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) |
| ISUNI-002 | AWS Cognito User Pool | [ISUNI-002](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md) |
| ADRUNI-002 | AWS Cognito Behind a Backend Auth Proxy | [ADRUNI-002](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-002%20-%20AWS%20Cognito%20Behind%20a%20Backend%20Auth%20Proxy.md) |
| MTG-2025.08.01-Achieve-Frontend | Achieve 100 Test Coverage for Frontend | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.01%20-%20Achieve%20100%20Test%20Coverage%20for%20Frontend.md) |
| MTG-2025.08.01-Continue | Continue the Job | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.01%20-%20Continue%20the%20Job.md) |
| MTG-2025.08.01-Reach-Coverage | Reach 100 Test Coverage | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.01%20-%20Reach%20100%20Test%20Coverage.md) |
| MTG-2025.08.01-Reach-Coverage-B | Reach 100 Test Coverage B | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.01%20-%20Reach%20100%20Test%20Coverage%20B.md) |
| MTG-2025.08.02-Achieve-Front-End | Achieve 100 Test Coverage for Front End | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.02%20-%20Achieve%20100%20Test%20Coverage%20for%20Front%20End.md) |
| MTG-2025.08.02-Cognito-Schema | Error Updating Cognito User Pool Schema | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.02%20-%20Error%20Updating%20Cognito%20User%20Pool%20Schema.md) |
| MTG-2025.09.06-Infrastructure-Auth | Infrastructure - Auth and Subscription | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.09.06%20-%20Infrastructure%20-%20Auth%20and%20Subscription.md) |
| MTG-2026.02.03-Architect-Auth | Architect - Auth Designer and AI | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md) |
| MTG-2026.02.07-Backend-Auth | Backend - Auth AI and Catalogue | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Backend%20-%20Auth%20AI%20and%20Catalogue.md) |
| MTG-2026.02.07-Front-End-Subscription | Front End - Subscription Auth Designer | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20Subscription%20Auth%20Designer.md) |
| MTG-2026.07.11-Architectural-Review-Platform | Architectural Project Review - Platform | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.07.11%20-%20Architectural%20Project%20Review%20-%20Platform.md) |
| MTG-2026.11.29-Documentation-Subscription | Documentation - Subscription Auth Designer | [MTG](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20Subscription%20Auth%20Designer.md) |
| DR-UNI | Decision Register (D-002) | [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md) |
| OQR-UNI | Open Questions Register (Q-003, Q-004) | [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md) |
| AR-UNI | Action Register (A-003) | [Action Register](../UNI%20-%2000%20Registers/Action%20Register.md) |
| RAID-UNI | RAID Log (topic items) | [RAID Log](../UNI%20-%2000%20Registers/RAID%20Log.md) |
| TOP-UNI | Topic Map | [Topic Map](../../UNI%20-%2000%20Project/Topic%20Map.md) |
| STK-UNI | Stakeholders | [Stakeholders](../../UNI%20-%2000%20Project/Stakeholders.md) |
| GLO-UNI | Glossary | [Glossary](../../UNI%20-%2000%20Project/Glossary.md) |

Primary code paths (read-only evidence): `universale-backend/src/routes/auth.routes.ts`, `controllers/auth.controller.ts`, `services/cognito.service.ts`, `middleware/auth.middleware.ts`; `universale-frontend/src/services/auth.service.ts`, `utils/auth.utils.ts`, `App.tsx`, `features/auth/components/AuthGuard/AuthGuard.tsx`.
