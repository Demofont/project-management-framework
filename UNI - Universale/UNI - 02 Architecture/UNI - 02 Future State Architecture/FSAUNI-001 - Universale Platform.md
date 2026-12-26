---
id: "FSAUNI-001"
title: "Universale Platform"
type: future-state-architecture
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-30"
sources: ["CSAUNI-001", "BRUNI-001", "BRUNI-002", "BRUNI-003", "BRUNI-004", "BRUNI-005", "BRUNI-006", "BRUNI-007", "ADRUNI-001", "ADRUNI-002", "ADRUNI-003", "ADRUNI-004", "ADRUNI-005", "ADRUNI-006", "MTG-2026.07.11-Architectural-Review-Platform", "MTG-2026.07.11-Architectural-Review-Product", "MTG-2026.07.19-Production-Readiness"]
related: ["AVUNI-006", "AVUNI-007", "ADRUNI-001", "ADRUNI-002", "ADRUNI-003", "ADRUNI-004", "ADRUNI-005", "ADRUNI-006", "ISUNI-001", "ISUNI-002", "ISUNI-003", "ISUNI-004", "ISUNI-005"]
---

# FSAUNI-001 - Universale Platform

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-30 | AI (Senior System Architect) | Initial draft: target landscape from CSAUNI-001, draft BRUNI-001..007 and Proposed ADRs | CSAUNI-001, BRUNI-001..007, ADRUNI-001..006 |

> [!IMPORTANT]
> Business requirements BRUNI-001 to BRUNI-007 are `Draft` and G3 is not passed. This future-state architecture is a proposal for review, not an approved target. Cart, checkout, payment, saved designs and customer fulfilment status remain out of target until Q-005 is answered (BRUNI-006 FR-12). Hosting stays on the remediated EC2 path of ADRUNI-004 / D-004 (Proposed); the 2026-07-19 containerisation direction was not confirmed and is not the target here.

## 1. Summary

The target is the same Universale platform as today - React frontend, Express backend, Cognito, MongoDB Atlas, S3 assets, Printful and APIFrame - made safe and operable enough to run the as-built product capabilities under agreed access rules. What changes most is security and operations: authenticated write paths, secrets out of source and logs, allow-listed texture import, health that includes the database, per-client rate limits, reviewed deploy and rollback, and restricted product-setup actions. Commerce beyond the Printful proxy and an empty cart route is not in this target until commercial scope is agreed.

## 2. Drivers and Principles

| # | Driver or principle | Source |
|---|---|---|
| 1 | Harden security and operability before any re-platform of the application shape | MTG-2026.07.11-Architectural-Review-Platform; CSAUNI-001 P-01..P-12 |
| 2 | Keep the Express monolith and designer-first product boundary; do not rebuild as microservices for their own sake | MTG-2026.07.11-Architectural-Review-Platform; MTG-2026.07.11-Architectural-Review-Product |
| 3 | Retain Cognito behind the backend auth proxy, MongoDB Atlas, file-based assets, Printful and APIFrame unless a new ADR supersedes them | ADRUNI-001..006 |
| 4 | Do not invent cart, checkout, payment or fulfilment UX until commercial scope is agreed | BRUNI-006 FR-12; Q-005 |
| 5 | Catalogue, asset, order, AI and admin mutations require an authenticated, authorised session once the access model is agreed | BRUNI-002 NFR-07; BRUNI-005 FR-15; I-002; Q-004 |
| 6 | Platform credentials never live in source control or routine logs; they live only in an approved secret store | BRUNI-007 FR-07, NFR-08, NFR-09; I-001; I-004 |
| 7 | Texture import fetches only allow-listed hosts | BRUNI-004 FR-12; I-014 |
| 8 | Delivery uses infrastructure-as-code with reviewed production apply, correct branch-to-environment mapping, post-deploy health that includes the database, and rollback to a known-good build | BRUNI-007 FR-01..FR-08, FR-12, FR-13; ADRUNI-004; D-004 (Proposed) |
| 9 | Unknowns stay `[TBC]`; live environment state is not asserted until verified | Framework rules; Q-001; AS-002 |

## 3. Target Application Landscape

| Application | Change | Purpose | Notes |
|---|---|---|---|
| Universale Web Frontend | Changed | Landing page, account screens, single primary 3D designer, cart placeholder | Retire customer use of `/3d-editor` once FR-08 is accepted (BRUNI-003); mesh setup and placement only for authorised actors (FR-09); account screens aligned to endpoints that exist or are added under auth scope |
| Universale Backend API | Changed | REST API for subscribe, auth proxy, catalogue, assets, AI and Printful | Enforce authentication and authorisation on write, admin, order and AI routes once Q-004 is answered; health includes database reachability; per-client rate limits; allow-listed import hosts |
| AWS Cognito User Pool | Unchanged | User accounts and tokens | Still behind the backend proxy (ADRUNI-002); pool configuration documented per environment (BRUNI-002 NFR-03; Q-003); create-by-hand risk remains until Cognito is in IaC or otherwise governed (R-004) |
| MongoDB Atlas | Unchanged | Catalogue, 3D setup, subscriptions | ADRUNI-001; backup and network access per BRUNI-007 FR-14 / Q-009 |
| Amazon S3 assets bucket | Changed | 3D models, materials, textures | Layout unchanged (ADRUNI-003, ISUNI-005); production storage keys required to start (BRUNI-007 FR-12); Terraform state moved out of this bucket (FR-13; R-002) |
| Printful | Unchanged | Print-on-demand catalogue, files and orders via proxy | ISUNI-003; ADRUNI-005; no customer buy journey in this target (BRUNI-006) |
| APIFrame | Unchanged | Midjourney imagine and fetch for textures | ISUNI-004; ADRUNI-006; generation gated by agreed access model once Q-004 / Q-039 answered |
| GitHub Actions pipeline | Changed | Build, test, deploy, infrastructure apply | Environment-to-branch mapping (FR-06); reviewed production apply (FR-05); post-deploy health gate (FR-02); secrets not in logs |
| Approved secret store | New | Hold platform credentials for deploy and runtime | Tooling `[TBC]` (BRUNI-007 NFR-09); closes I-001 / I-004 pattern |
| Monitoring and alerting | New | Detect site and API unavailability | Contact and tooling `[TBC]` (BRUNI-007 FR-10; Q-058) |
| Arbitrary image hosts (unrestricted fetch) | Retired | - | Replaced by allow-listed import hosts only (BRUNI-004 FR-12) |
| Public unauthenticated catalogue and subscriber mutation/list | Retired | - | As accepted behaviour; replaced by authorised access (I-002, I-003; BRUNI-001 NFR-04; BRUNI-005 FR-15) |

## 4. Target Integrations

| ID | Source | Target | Data | Mechanism | Change |
|---|---|---|---|---|---|
| INT-01 | Web Frontend | Backend API | Catalogue, product setup, assets, AI, subscription | REST over HTTPS via Nginx `/api` | Changed - write and AI calls carry auth once Q-004 answered |
| INT-02 | Web Frontend | Backend API | Account requests | REST over HTTPS to API host | Changed - path and endpoint set match so confirm, reset and related flows work as specified in BRUNI-002; logout/refresh/profile remain Won't this increment per BRUNI-002 scope unless scope changes |
| INT-03 | Backend API | Cognito | Sign-up, sign-in, confirmation, password reset, user attributes | AWS SDK, user-password flow with client secret | Unchanged mechanism; secrets from secret store |
| INT-04 | Backend API | MongoDB Atlas | Catalogue, 3D setup, subscribers | MongoDB driver (Mongoose), TLS `[TBC]` Q-009 | Unchanged; health depends on reachability |
| INT-05 | Backend API | Asset storage (S3 or local) | Asset files and `metadata.json` | AWS SDK or file system | Unchanged layout; production config required |
| INT-06 | Web Frontend | Asset storage | Model, map and texture files | HTTPS GET pre-signed URLs or `/storage` in development | Unchanged |
| INT-07 | Backend API | APIFrame | Prompts, task status, image links | REST over HTTPS | Changed - callers authorised once access model agreed |
| INT-08 | Backend API | Allow-listed image hosts | Generated image bytes | HTTP GET to approved hosts only | Changed - host allow-list; arbitrary hosts refused |
| INT-09 | Backend API | Printful | Products, variants, orders, print files | REST over HTTPS | Changed - order and file routes require auth once Q-004 answered; still no customer checkout UI |
| INT-10 | Pipeline / runtime | Secret store | Credentials and config references | Store-specific API `[TBC]` | New |
| INT-11 | Monitoring | Alert contact | Unavailability signals | Channel `[TBC]` | New |

## 5. Gap Analysis

| Area | Current state | Future state | Gap | Addressed by |
|---|---|---|---|---|
| API authentication | No route requires auth (I-002) | Write, admin, order and AI routes refuse unauthenticated callers once Q-004 answered | Wire auth middleware; agree role model | BRUNI-002 NFR-07; BRUNI-005 FR-15; A-003; SD / ADR `[TBC]` |
| Subscriber privacy | Public list; personal data in logs (I-003) | Unauthenticated list denied; no clear-text PII in subscribe logs | Remove or protect GET; redact logs | BRUNI-001 NFR-01, NFR-04 |
| Secrets | Credentials in git and logs (I-001, I-004) | Secrets only in approved store; not in logs | Rotate, remove from history, wire store | BRUNI-007 FR-07; A-001 |
| Account flows | Frontend calls missing endpoints (I-005) | Flows in BRUNI-002 Must/Should work end to end | Implement or retire unused UI calls; logout/refresh/profile Won't this increment | BRUNI-002; ISUNI-001 / ISUNI-002 update |
| Designer surfaces | `/designer` and `/3d-editor` | Single primary designer for customers | Retire or hide secondary editor for customers | BRUNI-003 FR-08; Q-032 |
| Product setup access | Open to every visitor (Q-011) | Only agreed actors | Restrict panels and write APIs | BRUNI-003 FR-09; BRUNI-005 FR-15 |
| AI texture import | Fetches any URL (I-014) | Allow-listed hosts only | Host allow-list and refusal path | BRUNI-004 FR-12 |
| AI and Printful access | Open proxy | Authenticated use once model agreed | Auth on routes; quota `[TBC]` Q-039 | BRUNI-004 NFR-06; BRUNI-006 |
| Order UX | Printful proxy; empty `/cart` | Same; no inventable checkout | Commercial scope before further design | BRUNI-006 FR-12; Q-005 |
| Variant mapping | Placeholder / fixed print area (I-016) | Durable mapping once agreed | Product–Printful mapping rules | BRUNI-006 FR-09, FR-10; Q-017 |
| Health and deploy | Health ignores DB; always deploys `main`; unreviewed apply (I-006, I-007, I-009, I-010) | Health includes DB; branch mapping; reviewed apply; rollback | Pipeline and health changes | BRUNI-007 FR-02, FR-04..FR-08, FR-12 |
| Rate limiting | Shared counter behind ALB (I-017) | Per-client limits; health probes excluded | Rate-limit design | BRUNI-007 FR-09 |
| Network | SSH and backend port public (I-008) | Limited to LB and authorised admin | Security group and access path | BRUNI-007 FR-15 |
| Terraform state | In assets bucket (R-002) | Separate restricted state store | Move state; IAM split | BRUNI-007 FR-13 |
| Observability | No coded alarms | Unavailability alerting | Tooling and contact | BRUNI-007 FR-10; Q-058 |
| Hosting shape | EC2 + Terraform + Ansible | Same, remediated | Optional later move to containers not in this FSA | ADRUNI-004; MTG-2026.07.19 open |

## 6. Architecture Views

| View | Viewpoint | Document |
|---|---|---|
| Target overview from business to technology | Layered | [AVUNI-006](AVUNI-006%20-%20Layered.md) |
| Which applications exchange what in the target | Application Cooperation | [AVUNI-007](AVUNI-007%20-%20Application%20Cooperation.md) |

## 7. Risks and Assumptions

> [!WARNING]
> The project registers folder `UNI - 01 Business/UNI - 00 Registers/` is missing on disk. IDs below are mirrored from CSAUNI-001 and the draft BRs; restore the RAID Log before treating this table as authoritative.

| ID | Risk or assumption | Impact | Mitigation |
|---|---|---|---|
| I-001 | Credentials committed to the repository | Full platform compromise | A-001 rotation and secret store; BRUNI-007 FR-07 |
| I-002 | Unauthenticated API writes | Catalogue, assets, orders and users exposed | Auth enforcement after Q-004; BRUNI-002 NFR-07 |
| I-003 | Subscriber PII readable and logged | Data-protection breach | BRUNI-001 NFR-01, NFR-04 |
| I-014 | Texture import SSRF | Access into AWS network | BRUNI-004 FR-12 allow-list |
| I-016 | Products not mapped to Printful variants | End-to-end order cannot work | Q-017; keep commerce out of target until agreed |
| R-002 | Terraform state in assets bucket | Application role can alter infrastructure state | BRUNI-007 FR-13 |
| R-004 | Cognito created by hand | Rebuild and drift | Document Q-003; consider IaC ADR |
| R-005 | Production storage keys missing on current baseline | Backend fails to start | BRUNI-007 FR-12 |
| AS-002 | Live environments not verified | Target may not match what runs today | Q-001; A-002 |
| Q-005 | Commercial buy journey undefined | No FSA for cart/checkout/payment | BRUNI-006 FR-12; park until answered |
| Q-004 | Who may do what undefined | Auth model incomplete | Blocks G4 detail for SD; keep `[TBC]` in views |

## 8. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| BRUNI-001 | Alpha-Test Subscription | [BRUNI-001](../../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-001%20-%20Alpha-Test%20Subscription.md) |
| BRUNI-002 | Account and Authentication | [BRUNI-002](../../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-002%20-%20Account%20and%20Authentication.md) |
| BRUNI-003 | 3D Garment Designer | [BRUNI-003](../../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-003%20-%203D%20Garment%20Designer.md) |
| BRUNI-004 | AI Texture Generation | [BRUNI-004](../../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-004%20-%20AI%20Texture%20Generation.md) |
| BRUNI-005 | Product Catalogue and Setup | [BRUNI-005](../../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) |
| BRUNI-006 | Order Fulfilment | [BRUNI-006](../../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-006%20-%20Order%20Fulfilment.md) |
| BRUNI-007 | Platform Operations | [BRUNI-007](../../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-007%20-%20Platform%20Operations.md) |
| AVUNI-006 | Layered | [AVUNI-006](AVUNI-006%20-%20Layered.md) |
| AVUNI-007 | Application Cooperation | [AVUNI-007](AVUNI-007%20-%20Application%20Cooperation.md) |
