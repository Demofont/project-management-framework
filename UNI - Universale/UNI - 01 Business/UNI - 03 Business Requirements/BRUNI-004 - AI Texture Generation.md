---
id: "BRUNI-004"
title: "AI Texture Generation"
type: business-requirements
status: Draft
version: "0.4"
owner: "TBD"
approvers: ["TBD", "TBD", "TBD"]
increment: "[TBC]"
last_updated: "2026-11-30"
sources: ["BAUNI-004", "ISUNI-004", "CODE-universale@68e6d73"]
related: ["BAUNI-004", "ISUNI-004"]
---

# BRUNI-004 - AI Texture Generation

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial draft from BAUNI-004 candidates; G2 Not ready accepted | BAUNI-004, ISUNI-004, CODE-universale@68e6d73 |
| 0.2 | 2026-11-30 | AI (Senior Business Analyst) | Rebuilt to match TPL-BR; Open Items refreshed from BAUNI-004 v0.3 (Q-075 to Q-077, A-009) | BAUNI-004, ISUNI-004, CODE-universale@68e6d73 |
| 0.3 | 2026-11-30 | AI (Senior Business Analyst) | Align to TPL-BR sections 1–5; remove Acceptance Criteria, Data Requirements and Open Items | same sources |
| 0.4 | 2026-11-30 | AI (Senior Business Analyst) | Strict TPL-BR alignment: remove non-template prose (increment notes, section preambles, acceptance-criteria/section-6 leftovers, post-traceability notes) | same sources |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business process owner | TBD | Open | - |
| Operations | TBD | Open | - |
| Product Owner | TBD | Open | - |

## 1. Purpose

This specification states the business requirements for AI texture generation in the Universale 3D designer: a visitor enters a text prompt, the platform obtains tiled images through APIFrame Midjourney via the backend, and imports them as shared texture assets for later selection. It covers the as-built behaviours documented in BAUNI-004 CRQ-01 to CRQ-11 and adds a Must SSRF host-allowlist control required by I-014. Content and commercial IP rules remain `[TBC]` pending Q-014. Print or upscale quality after the 1024px thumbnail Direction remains `[TBC]` pending Q-075. No payment or purchase of AI credit is specified; credit exhaustion is handled only as a supplier or configuration error message.

## 2. Scope

| In scope | Out of scope (and where it goes) |
|---|---|
| Enter prompt and start generation from the designer material catalogue when a mesh is selected | File upload of textures (Product Catalogue and Setup; confirmation pending Q-077) |
| Append tile suffix; backend-relayed imagine and fetch via APIFrame | Midjourney or APIFrame internals ([ISUNI-004](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md) for interface detail) |
| Poll task status; import image links as texture assets with thumbnails and source URL | Applying textures to meshes beyond listing for selection (3D Garment Designer) |
| Progress display; empty-prompt and failure messages; refuse when APIFrame is not configured | Cart, checkout, Printful ordering (Order Fulfilment) |
| Host allow-list for texture import fetches (I-014) | Payment or top-up of APIFrame / Midjourney credit |
| Content and IP compliance as `[TBC]` NFR pending Q-014 | Agreed content policy wording until Q-014 is answered |
| Increment `[TBC]` | Authorisation and quota rules until Q-004 / Q-039 are answered |
| - | Agreed print or upscale quality for manufacture until Q-075 is answered |

## 3. Functional Requirements

| ID | Title | Actor or System | Behaviour and Rationale | Priority |
|---|---|---|---|---|
| FR-01 | Request AI texture generation | As a visitor | The visitor shall be able to enter a text prompt and request AI texture generation from the designer material catalogue when a mesh is selected, so that seamless textures can be created for the design. Source: BAUNI-004 CRQ-01, S-01, S-03 | Must |
| FR-02 | Append tile suffix | As the system | The system shall append the tile suffix to the prompt before submitting the imagine task when the suffix is not already present, so that generated images tile seamlessly. Source: BAUNI-004 CRQ-02, RC-02, S-10 | Must |
| FR-03 | Submit imagine task | As the system | The system shall submit the imagine task through the backend to APIFrame and return a task identifier to the designer, so that generation can be tracked without exposing supplier credentials. Source: BAUNI-004 CRQ-03; ISUNI-004 | Must |
| FR-04 | Poll task status | As the system | The system shall poll the imagine task status at a fixed interval until the task completes or fails, so that the visitor learns when images are ready or the attempt has failed. Source: BAUNI-004 CRQ-04, RC-06, S-01, S-06 | Must |
| FR-05 | Import generated images | As the system | When generation completes with image URLs, the system shall import those images as texture assets with thumbnails and record the source URL, so that the images are usable as catalogue textures. Source: BAUNI-004 CRQ-05, RC-04, RC-05, S-01 | Must |
| FR-06 | Name texture after prompt | As the system | The system shall name imported AI textures after the visitor's prompt, so that the visitor can recognise them in the catalogue. Source: BAUNI-004 CRQ-06, S-01 | Should |
| FR-07 | Show generation progress | As the system | The system shall show generation progress to the visitor while the task is running, so that the visitor can see that work is under way. Source: BAUNI-004 CRQ-07, S-01 | Should |
| FR-08 | Reject empty prompt | As the system | The system shall not start generation when the prompt is empty or whitespace-only, so that invalid requests are not sent to the supplier. Source: BAUNI-004 CRQ-08, RC-01, S-02 | Must |
| FR-09 | Surface generation failures | As the system | The system shall inform the visitor when APIFrame is not configured, the task fails, no image URLs are returned, or import fails, so that the visitor knows why generation did not complete. Source: BAUNI-004 CRQ-09, S-04 to S-08, S-16 | Must |
| FR-10 | List imported textures | As the system | The system shall make newly imported AI textures available in the texture catalogue for selection, so that the visitor can choose them for a mesh. Source: BAUNI-004 CRQ-10, S-01, S-17 | Must |
| FR-11 | Refuse when not configured | As the system | The system shall refuse imagine and fetch when APIFrame credentials are not configured, so that failed or unsafe calls are not attempted. Source: BAUNI-004 CRQ-11, RC-03, S-04 | Must |
| FR-12 | Allow-list import hosts | As the system | When importing textures from links, the system shall fetch image bytes only from hosts on an approved allow-list and shall refuse other hosts, so that server-side request forgery against private or arbitrary addresses is prevented. Source: BAUNI-004 RC-08, S-13; I-014 | Must |

## 4. Non-Functional Requirements

| ID | Category | Requirement | Measure or acceptance | Priority |
|---|---|---|---|---|
| NFR-01 | Audit trail | Generation start, task completion or failure, and each import success or failure shall be observable for support | At least one log or status record per imagine, terminal fetch outcome and import attempt; retention `[TBC]` | Should |
| NFR-02 | Archiving and retention | Retention, deletion and moderation of AI-generated textures shall follow agreed rules | Rules `[TBC]` pending Q-041 and Q-036 | Must once Q-041 answered; Draft `[TBC]` |
| NFR-03 | Configurability | Poll interval and tile suffix shall be changeable by configuration without implying a code change in the requirement | Poll interval default 5 s; tile suffix from configuration; overall poll time limit `[TBC]` | Should |
| NFR-04 | Privacy and security | Texture import shall not fetch arbitrary URLs; only allow-listed hosts may be retrieved from the server environment | 100% of import fetches restricted by FR-12; private, loopback and metadata targets refused; I-014 | Must |
| NFR-05 | Privacy and security | AI prompts and generated images shall comply with content and IP rules for commercial garment printing | Allowed and blocked subjects and licence terms `[TBC]` pending Q-014; R-001 | Must once Q-014 answered; Draft `[TBC]` |
| NFR-06 | Privacy and security | Who may invoke AI generation and import shall match the agreed access model | Access model `[TBC]` pending Q-004 and Q-039; as-built open access is not an approved requirement | Must once Q-004 answered; Draft `[TBC]` |
| NFR-07 | Performance and volumes | The platform shall support the expected volume of AI generation requests | Expected volume and credit budget `[TBC]` pending Q-015; APIFrame call timeout 60 s as built | Must once Q-015 answered; Draft `[TBC]` |
| NFR-08 | Availability | AI generation depends on APIFrame being reachable and configured | When not configured, FR-11 applies; supplier outage surfaces via FR-09; dependency DEP-004 / R-003 | Should |
| NFR-09 | Monitoring and reporting | Operators shall be able to see that AI generation and import are failing or succeeding | Failure and success outcomes reportable; dashboards `[TBC]` | Should |
| NFR-10 | Accessibility | Generation controls in the designer shall be usable with the same accessibility baseline as the designer UI | Baseline `[TBC]` with the 3D Garment Designer topic | Could |

## 5. Traceability

| Requirement | Source | Document | Design | Test | Story |
|---|---|---|---|---|---|
| FR-01 | CRQ-01; S-01; S-03 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-02 | CRQ-02; RC-02; S-10 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-03 | CRQ-03; ISUNI-004 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md); [ISUNI-004](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md) | - | - | - |
| FR-04 | CRQ-04; RC-06; S-01; S-06 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-05 | CRQ-05; RC-04; RC-05; S-01 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-06 | CRQ-06; S-01 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-07 | CRQ-07; S-01 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-08 | CRQ-08; RC-01; S-02 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-09 | CRQ-09; S-04..S-08; S-16 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-10 | CRQ-10; S-01; S-17 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-11 | CRQ-11; RC-03; S-04 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| FR-12 | RC-08; S-13; I-014 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
| NFR-01..NFR-10 | BAUNI-004; I-014; Q-014; Q-004; Q-015; Q-041 | [BAUNI-004](../UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | - | - | - |
