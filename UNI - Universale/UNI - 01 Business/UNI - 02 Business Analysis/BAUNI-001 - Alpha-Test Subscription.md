---
id: "BAUNI-001"
title: "Alpha-Test Subscription"
type: business-analysis
status: Draft
version: "0.3"
owner: "TBD"
increment: "[TBC]"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73", "CSAUNI-001", "ISUNI-001", "TOP-UNI", "CTX-UNI", "GLO-UNI", "STK-UNI", "OQR-UNI", "RAID-UNI", "AR-UNI", "DR-UNI", "MTG-2025.09.06-Infrastructure-Auth", "MTG-2026.02.07-Front-End-Subscription", "MTG-2026.11.29-Documentation-Subscription"]
related: ["CSAUNI-001", "ISUNI-001", "TOP-UNI", "BRUNI-001"]
---

# BAUNI-001 - Alpha-Test Subscription

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial as-is analysis from code baseline and CSAUNI-001 | CODE-universale@68e6d73, CSAUNI-001 |
| 0.2 | 2026-11-29 | AI (Senior Business Analyst) | Trimmed to TPL-BA sections 1–6 | CODE-universale@68e6d73, CSAUNI-001 |
| 0.3 | 2026-11-29 | AI (Senior Business Analyst) | Meeting evidence: First/Last Name and Mongo restore; landing signup direction; documentation citation | MTG-2025.09.06-Infrastructure-Auth, MTG-2026.02.07-Front-End-Subscription, MTG-2026.11.29-Documentation-Subscription |

## 1. Summary

As-is analysis of alpha-test and newsletter sign-up on the landing page (`POST /api/subscribe`, MongoDB `subscriptions`), evidenced in code at `68e6d73`, CSAUNI-001 and three meeting summaries. The form was directed to **First Name** / **Last Name** with Mongo persistence restored after a temporary database-unavailable fallback (MTG-2025.09.06-Infrastructure-Auth); landing and signup direction continued in MTG-2026.02.07-Front-End-Subscription.
Privacy purpose, consent, retention and access remain open (Q-006); the subscriber list is readable without sign-in (I-003). Increment and change scope are not agreed. Frontend versus backend checkbox validation conflict remains (Q-021). No outbound email or staff follow-up appears in the subscribe path. Status stays Draft.

> [!IMPORTANT]
> **Readiness for requirements (G2):** Not ready - blockers: Q-006 (purpose, consent, retention, access); I-003 (unauthenticated subscriber list and personal data in logs); increment and change scope `[TBC]`; gate approvers and business process owner TBD; unresolved frontend versus backend validation conflict (Q-021); no agreed Decision Register items for this topic; missing outcomes for post-sign-up contact (Q-018), preference change (Q-019), list access (Q-020) and storage-unavailable visitor outcome (Q-062).

## 2. Context and Problem Statement

The landing page (`universale-frontend/src/pages/Home/index.tsx`) invites visitors to "Get Early Access" / "Help to Shape the Future of Universale" and embeds `SignupForm`. The form collects **First Name**, **Last Name**, **Email**, and two checkboxes: alpha testing and newsletter. Submit label: **Reserve My Spot**. Footer copy: "Early adopter spots are limited." and "We respect your privacy and never spam."

On submit the frontend posts to `/api/subscribe` (`universale-frontend/src/services/api.ts`). The backend stores a Subscription document in MongoDB (`universale-backend/src/routes/subscribe.ts`, `universale-backend/src/models/Subscription.ts`) with email (unique, lower-cased, trimmed), first and last name (trimmed), `alphaTesting` and `newsletter` (default false), and timestamps. Success returns HTTP 201; missing or invalid fields return 400; duplicate email returns 409. There is no screen to manage subscribers; `GET /api/subscribe` returns every subscription sorted by `createdAt` descending, without authentication ([CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) section 5.4 and 6; I-003). Personal data is also written to application logs on request, validation failure, success and error.

**As-is behaviour (happy path and main rejects).** Visitor opens the landing page, enters names and email, chooses alpha and/or newsletter, and clicks Reserve My Spot. The frontend validates required fields and email format; `validateForm` then requires `alphaTesting` true before it posts. The backend logs the body, checks required fields and email format, looks up the email case-insensitively, and either inserts a Subscription (201) or returns 400 / 409 / 500. On 201 the form shows success (API `message` or "Thank you for signing up! We will contact you soon.") and clears. Separately, any caller may `GET /api/subscribe` without sign-in and receive the full list with personal data. No subscribe email send or staff follow-up workflow appears in code; there is no update path for preference flags (re-subscribe yields 409).

**Meeting evidence (new).** In MTG-2025.09.06-Infrastructure-Auth the subscriber (alpha) form was changed from a single full name to **First Name** and **Last Name**, and MongoDB persistence was restored on the server after a “database temporarily unavailable” fallback — intended visitor outcome when storage is unavailable remains `[TBC]` (Q-062). In MTG-2026.02.07-Front-End-Subscription, landing/hero UX and signup rules were directed (`[msg 129]`–`[msg 163]`); the summary does not record the intended checkbox rule, so the frontend versus backend conflict stays open (Q-021). MTG-2026.11.29-Documentation-Subscription is a documentation/alignment session that reverse-engineered Draft analysis for this topic; it adds no new subscription business facts (auth findings belong mainly to BAUNI-002).

**Scope boundaries (as built).** In scope: landing-page sign-up form (`SignupForm` on Home `#signup`), `POST /api/subscribe` create, `GET /api/subscribe` list as built, and MongoDB `subscriptions` fields as in the model. Out of scope for this topic: Cognito account registration and sign-in (Account and Authentication — different topic on the [Topic Map](../../UNI%20-%2000%20Project/Topic%20Map.md)), cart / checkout / orders, and any to-be redesign (none agreed). Live subscriber volumes and operational follow-up are `[TBC]`. Increment allocation: `[TBC]` — no increments defined in the [Project Profile](../../UNI%20-%2000%20Project/Project%20Profile.md). Stakeholders evidenced or implied: anonymous visitor (submits the form); project owner (purpose, consent, retention, access — Q-006, not evidenced in code); main developer (implementation); administrator / staff (intended list users `[TBC]`; API list is public — I-003); `support@theuniversale.com` (declared for alerts in Terraform, not wired to subscribe in code).

**Why it matters.** The flow is live capability in the baseline and holds personal data (email, names). Without agreed purpose, consent, retention and access (Q-006), and with the list exposed (I-003), data-protection risk is certain.

**Unresolved conflicts.** OpenAPI `POST /api/subscribe` requires `name` while implementation requires `firstName` and `lastName` ([ISUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) section 4.10; code wins for as-is; OpenAPI outdated — I-011); integration tests still send `name` and appear stale. The submit button enables when either checkbox is set, but `validateForm` requires alpha testing (Q-021); the backend accepts both flags false while the frontend button does not. CSAUNI-001 §5.4 says "choose alpha testing or newsletter"; frontend validation effectively requires alpha. Form copy promises contact and privacy, but no email is sent on subscribe and the email service is unused (Q-018; I-012). README does not describe subscription; OpenAPI does but wrongly (I-011). No Decision Register items for this topic; UX and signup directions in meetings are not logged as decisions unless explicitly agreed.

## 3. Decisions

No Decision Register items are tagged to Alpha-Test Subscription. Retrospective platform decisions (D-001 MongoDB, and others) are not specific to this topic.

| ID | Decision | Status | Date | Source |
|---|---|---|---|---|
| - | No decisions for this topic | - | - | [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md) |

## 4. Open Questions

Items for this topic from the [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md), plus scenario gaps raised as Q-018 onwards (not yet in the register).

| ID | Question | Directed to | Priority | Status | Answer or notes |
|---|---|---|---|---|---|
| Q-006 | What are the purpose, consent, retention period and access rules for subscriber data? | Project owner | Blocking for G2 | Open | Raised from I-003; no answer in code or the three subscription-related summaries |
| Q-018 | What contact or email confirmation happens after a successful sign-up? | TBD | Blocking for G2 | Open | Form promises "We will contact you soon."; no subscribe email or workflow in code |
| Q-019 | How can an existing subscriber change alpha testing or newsletter preference flags? | TBD | Open | Open | No update route used by UI; re-subscribe returns 409 |
| Q-020 | Who is intended to call `GET /api/subscribe`, and under what access rules? | TBD | Blocking for G2 | Open | Code allows anyone; related to Q-006 and I-003 |
| Q-021 | What is the intended checkbox rule: alpha testing required, or alpha or newsletter? | TBD | Blocking for G2 | Open | Button enables either; `validateForm` requires alpha; backend accepts both false. MTG-2026.02.07-Front-End-Subscription directed signup rules `[msg 129]`–`[msg 163]`; summary does not record the intended rule |
| Q-062 | When subscription storage is unavailable, what should the visitor be told and what happens to their submission? | TBD | Open | Open | MTG-2025.09.06-Infrastructure-Auth: Mongo persistence restored after a “database temporarily unavailable” fallback; intended visitor outcome `[TBC]` |

## 5. Action Points

No Action Register items are tagged to Alpha-Test Subscription. Related work on credentials (A-001) and authorisation (A-003) lives under other topics. No new actions required from the three summaries.

| ID | Action | Owner | Due | Status |
|---|---|---|---|---|
| - | No actions for this topic | - | - | - |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform (current-state architecture) | [CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| ISUNI-001 | Universale Backend REST API | [ISUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) |
| TOP-UNI | Topic Map | [Topic Map](../../UNI%20-%2000%20Project/Topic%20Map.md) |
| CTX-UNI | Project Context | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) |
| CODE-universale@68e6d73 | Code baseline (branch `development`) | `UNI - Universale/Universale/` at commit `68e6d73` |
| MTG-2025.09.06-Infrastructure-Auth | Infrastructure - Auth and Subscription | [2025.09.06 - Infrastructure - Auth and Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.09.06%20-%20Infrastructure%20-%20Auth%20and%20Subscription.md) |
| MTG-2026.02.07-Front-End-Subscription | Front End - Subscription Auth Designer | [2026.02.07 - Front End - Subscription Auth Designer](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20Subscription%20Auth%20Designer.md) |
| MTG-2026.11.29-Documentation-Subscription | Documentation - Subscription Auth Designer | [2026.11.29 - Documentation - Subscription Auth Designer](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20Subscription%20Auth%20Designer.md) |
