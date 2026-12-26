---
id: "BRUNI-003"
title: "3D Garment Designer"
type: business-requirements
status: Draft
version: "0.4"
owner: "TBD"
approvers: ["TBD", "TBD", "TBD"]
increment: "[TBC]"
last_updated: "2026-11-30"
sources: ["BAUNI-003", "CODE-universale@68e6d73"]
related: ["BAUNI-003"]
---

# BRUNI-003 - 3D Garment Designer

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial draft from BAUNI-003 candidate requirements; G2 Not ready accepted by user | BAUNI-003, CODE-universale@68e6d73 |
| 0.2 | 2026-11-30 | AI (Senior Business Analyst) | Rebuilt to match TPL-BR: single §3.1 Acceptance Criteria with #### FR headings; FR five-column table; DR/NFR/Open Items aligned; Q-070–Q-073 and A-008 as constraints | BAUNI-003, CODE-universale@68e6d73 |
| 0.3 | 2026-11-30 | AI (Senior Business Analyst) | Align to TPL-BR sections 1–5; remove Acceptance Criteria, Data Requirements and Open Items | same sources |
| 0.4 | 2026-11-30 | AI (Senior Business Analyst) | Strict TPL-BR alignment: remove non-template prose (increment notes, section preambles, acceptance-criteria/section-6 leftovers, post-traceability notes) | same sources |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business process owner | TBD | Open | - |
| Operations | TBD | Open | - |
| Product Owner | TBD | Open | - |

## 1. Purpose

This specification states the business requirements for the 3D Garment Designer: the capability for a visitor or registered user to choose a product, select meshes, apply textures or materials, and inspect a photorealistic 3D preview of a garment before any later order step.

It turns the candidate requirements in [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) into atomic, testable requirements. No business goal, process owner or increment has been agreed; requirements that depend on open questions are marked `[TBC]`.

## 2. Scope

| In scope | Out of scope (and where it goes) |
|---|---|
| Opening and using the primary garment designer journey | AI prompt → generation and texture import (AI Texture Generation / BAUNI-004) |
| Category and active-product selection for design | Creating or editing catalogue products, uploading models, and staff product-setup workflows as a separate process (Product Catalogue and Setup / BAUNI-005; actor of mesh-setup and placement panels is Q-011) |
| Loading a product’s 3D model and default mesh materials into the preview | Cart, checkout, payment, Printful order and server-saved designs (Order Fulfilment / BAUNI-006; Q-005) |
| Selecting a mesh and applying a catalogue texture to that mesh | Account registration and sign-in flows themselves (Account and Authentication / BAUNI-002), except post-auth navigation to the designer |
| Rotating, zooming and inspecting the garment in a 3D preview | Alpha-test subscription (BAUNI-001) |
| Recoverable failure when product setup cannot be loaded | Dual secondary editor journey until Q-032 resolves conflict C-01 (single primary designer is in scope as FR-08) |
| Browser-only design session behaviour unless a saved-design capability is agreed | Platform operations, rate limits and hosting SLAs beyond measures needed here (Platform Operations / BAUNI-007; volumes Q-015) |

## 3. Functional Requirements

| ID | Title | Actor or System | Behaviour and Rationale | Priority |
|---|---|---|---|---|
| FR-01 | Open designer without sign-in | As visitor | The visitor shall open the garment designer without signing in when they navigate to the designer entry point, so that they can try design before registering — subject to Q-034. Source: BAUNI-003 CRQ-01, S-01, BRL-C-001; access consistency with header links is Q-034 | Should |
| FR-02 | Select category and active product | As visitor | The visitor shall select a product category and then an active product when browsing the designer catalogue, so that they design on a sellable garment. Source: BAUNI-003 CRQ-02, S-02, S-04, BRL-C-004 | Must |
| FR-03 | Load model and default materials | As system | The system shall load the selected product’s 3D model and default mesh materials into the preview when a product is selected, so that the visitor sees a ready starting design. Source: BAUNI-003 CRQ-03, S-04, S-06, BRL-C-002, BRL-C-003; CSAUNI-001 §5.1; Glossary: Product setup, Mesh, Material | Must |
| FR-04 | Recoverable product-setup failure | As system | The system shall show a recoverable error when product setup fails to load for the selected product, so that the visitor can retry or continue as agreed (further options Q-030). Source: BAUNI-003 CRQ-04, S-05; Q-030 | Must |
| FR-05 | Select mesh and apply texture | As visitor | The visitor shall select a mesh on the model and apply a texture from the catalogue to that mesh when customising the garment, so that they customise parts of the garment. Source: BAUNI-003 CRQ-05, S-07, S-08, S-09, S-18; BRL-C-005, BRL-C-006; Glossary: Mesh, Texture, Map | Must |
| FR-06 | Inspect 3D preview | As visitor | The visitor shall rotate, zoom and inspect the garment in a 3D preview when a model is visible, so that they can judge the design before ordering. Source: BAUNI-003 CRQ-06, S-11; Project Context landing-page promise of photorealistic 3D preview | Must |
| FR-07 | Browser-only design session | As system | The system shall keep the design only in the visitor’s browser unless a saved-design capability is agreed (Q-005, Q-033), so that persistence expectations are explicit. Source: BAUNI-003 CRQ-07, S-10, BRL-C-007; Q-005, Q-033 | Could |
| FR-08 | Single primary designer | As platform | The platform shall present a single primary garment designer to customers when more than one design surface exists, so that there is one supported design journey (resolves C-01 / Q-032). Source: BAUNI-003 CRQ-08, C-01, Q-032, S-14 | Should |
| FR-09 | Restrict setup panels | As system | The system shall restrict mesh setup and model placement to the actors agreed for product setup (Q-011) when those panels or actions are available, so that customers cannot change catalogue configuration. Source: BAUNI-003 CRQ-09, S-12, Q-011, C-03, BRL-C-008 | Must |
| FR-10 | Navigate to designer after auth | As registered user | After successful sign-in or registration the registered user shall be taken to the designer, so that they continue into design without searching for it. Source: BAUNI-003 CRQ-10, S-13 | Should |

## 4. Non-Functional Requirements

| ID | Category | Requirement | Measure or acceptance | Priority |
|---|---|---|---|---|
| NFR-01 | Audit trail | Functional milestones of design sessions that the business chooses to retain (e.g. design saved, if agreed) shall be attributable | [TBC] event list and retention; none required for purely browser-only sessions until Q-005 / Q-033 | Could |
| NFR-02 | Archiving and retention | Client-facing design artefacts stored by the platform (if any) shall follow an agreed retention period | [TBC] pending saved-design scope (Q-005) | Could |
| NFR-03 | Configurability | Default starting product and static-product list used when no category applies shall be changeable without an undocumented code-only change once agreed as business parameters | Parameter list and owners [TBC]; candidates BRL-C-002, BRL-C-003 | Should |
| NFR-04 | Privacy and security | Mesh setup and model placement that change catalogue configuration shall be available only to authorised actors | Passes FR-09 acceptance; aligned with Q-004 / Q-011; no anonymous catalogue mutation | Must |
| NFR-05 | Privacy and security | Opening the designer without sign-in (FR-01) shall not expose staff-only setup actions | Combined with FR-09; guest may design but not configure catalogue | Must |
| NFR-06 | Performance and volumes | Category, product and product-setup retrieval for a single designer session shall complete within an agreed response time under agreed concurrent load | Response time and concurrency [TBC] (Q-015); note shared rate-limit risk I-017 | Must |
| NFR-07 | Availability | The designer journey shall be available within the platform availability target once that target is set | Availability % and recovery time [TBC] (Q-015) | Should |
| NFR-08 | Monitoring and reporting | Volumes of designer opens, product-setup failures and texture-apply actions shall be reportable once measures are agreed | Metrics list [TBC] (Q-015) | Should |
| NFR-09 | Accessibility | Interactive designer controls (category/product lists, mesh selection, texture pick, retry) shall meet the accessibility standard agreed for Universale UI | Standard and level [TBC] | Should |

## 5. Traceability

| Requirement | Source | Document | Design | Test | Story |
|---|---|---|---|---|---|
| FR-01 | CRQ-01, S-01, BRL-C-001, Q-034 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-02 | CRQ-02, S-02, S-03, S-16, S-17, BRL-C-004, Q-031, Q-035 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-03 | CRQ-03, S-04, S-06, BRL-C-002, BRL-C-003 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-04 | CRQ-04, S-05, Q-030 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-05 | CRQ-05, S-07, S-08, S-09, S-18, BRL-C-005, BRL-C-006 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-06 | CRQ-06, S-11 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-07 | CRQ-07, S-10, BRL-C-007, Q-005, Q-033 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-08 | CRQ-08, C-01, Q-032, S-14 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-09 | CRQ-09, S-12, Q-011, C-03, BRL-C-008 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| FR-10 | CRQ-10, S-13 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
| NFR-01–NFR-09 | BAUNI-003 §2, Q-015, I-017, Q-011 | [BAUNI-003](../UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | - | - | - |
