---
id: "BRUNI-006"
title: "Order Fulfilment"
type: business-requirements
status: Draft
version: "0.4"
owner: "TBD"
approvers: ["TBD", "TBD", "TBD"]
increment: "[TBC]"
last_updated: "2026-11-30"
sources: ["BAUNI-006", "ISUNI-003", "CODE-universale@68e6d73"]
related: ["BAUNI-006", "D-005", "Q-005", "Q-016", "Q-017", "Q-050", "Q-051", "Q-052", "Q-053", "Q-054", "Q-055", "Q-081", "Q-082", "A-011", "I-016", "ADRUNI-005"]
---

# BRUNI-006 - Order Fulfilment

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial draft from BAUNI-006 candidates; G2 Not ready accepted | BAUNI-006, ISUNI-003, CODE-universale@68e6d73 |
| 0.2 | 2026-11-30 | AI (Senior Business Analyst) | Rebuilt to match TPL-BR: FR columns, single 3.1 Acceptance Criteria, NFR categories, Open Items including Q-081, Q-082 and A-011 | BAUNI-006, ISUNI-003, CODE-universale@68e6d73 |
| 0.3 | 2026-11-30 | AI (Senior Business Analyst) | Align to TPL-BR sections 1–5; remove Acceptance Criteria, Data Requirements and Open Items | same sources |
| 0.4 | 2026-11-30 | AI (Senior Business Analyst) | Strict TPL-BR alignment: remove non-template prose (increment notes, section preambles, acceptance-criteria/section-6 leftovers, post-traceability notes) | same sources |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business process owner | TBD | Open | - |
| Operations | TBD | Open | - |
| Product Owner | TBD | Open | - |

## 1. Purpose

Order Fulfilment covers the as-built Printful proxy path that lets a caller create and retrieve print-on-demand orders, upload print files and read catalogue or store variants, plus the empty cart route that exists in the Web Frontend. It also records the governance requirement that cart line items, checkout, payment, saved designs and customer-facing fulfilment status must not be specified until commercial scope is agreed (Q-005). This specification does not invent an end-to-end customer buy journey.

## 2. Scope

| In scope | Out of scope (and where it goes) |
|---|---|
| Printful create-order and get-order proxy behaviours (CRQ-01..03, CRQ-08) | Cart line items, totals and checkout UI — Won't until Q-005; see BA open questions |
| Printful catalogue and store-variant listing (CRQ-04, CRQ-05) | Payment capture, payment provider and payment failure handling — Won't until Q-005; see BA open questions |
| Print-file upload and missing-file rejection (CRQ-06, CRQ-07) | Saved designs re-entering the order path — Won't until Q-005; Q-054 |
| Product-setup response fields used toward ordering: `variantId` and print area (CRQ-09, CRQ-10); values remain constrained by I-016 / Q-017 | Customer-facing fulfilment status (webhook vs poll vs none) — Won't until Q-005; Q-053 |
| Web Frontend `/cart` route reachable from the header (CRQ-11) as empty placeholder only | Persist orders in Universale MongoDB (`PrintfulOrder`) — [TBC]; Q-082; I-012 |
| Agreement of commercial scope before specifying buy-journey behaviours (CRQ-12) | Product Catalogue CRUD and asset storage — BAUNI-005 / BRUNI-005 |
| File-handoff rule for fulfilment (multipart vs client S3) remains open — Q-081 / A-011 | Platform credential and public-route hardening — BAUNI-007 / related RAID (I-001, I-002) |
| | 3D design and AI texture generation — other topics |

## 3. Functional Requirements

| ID | Title | Actor or System | Behaviour and Rationale | Priority |
|---|---|---|---|---|
| FR-01 | Forward create-order body | As the Backend API | The Backend API shall accept `POST /api/printful/orders` and forward the request body to Printful create-order when a caller submits an order, so that a print-on-demand order can be placed via the proxy. Source: BAUNI-006 CRQ-01; S-01; ISUNI-003 | Should |
| FR-02 | Return created order | As the Backend API | The Backend API shall return HTTP 201 with the Printful order representation when create-order succeeds, so that the caller receives the created order. Source: BAUNI-006 CRQ-02; S-01 | Should |
| FR-03 | Get order by id | As the Backend API | The Backend API shall expose `GET /api/printful/orders/{orderId}` and return the Printful order when it exists, so that a caller can retrieve order state. Source: BAUNI-006 CRQ-03; S-03; ISUNI-003 | Should |
| FR-04 | List Printful catalogue | As the Backend API | The Backend API shall expose `GET /api/printful/products` and return the Printful catalogue result using the public catalogue client, so that catalogue products can be listed. Source: BAUNI-006 CRQ-04; S-06; ISUNI-003 | Could |
| FR-05 | List store variants | As the Backend API | The Backend API shall expose `GET /api/printful/products/{productId}/variants` using the store token and return store product variants, so that store-specific variants are available. Source: BAUNI-006 CRQ-05; S-07; ISUNI-003 | Should |
| FR-06 | Upload print file | As the Backend API | The Backend API shall accept `POST /api/printful/files` with multipart field `file` and return the Printful file URL when a file is present, so that print files can be hosted for order items. Source: BAUNI-006 CRQ-06; S-04; ISUNI-003 | Should |
| FR-07 | Reject missing upload file | As the Backend API | The Backend API shall respond HTTP 400 with message `No file uploaded` when the print-file upload has no file, so that invalid uploads are refused. Source: BAUNI-006 CRQ-07; S-05 | Must |
| FR-08 | Generic Printful failure payload | As the Backend API | The Backend API shall respond with a generic error payload when a Printful call fails, without exposing Printful's reason to the caller, so that supplier detail stays server-side. Source: BAUNI-006 CRQ-08; S-02; ISUNI-003 section 6 | Should |
| FR-09 | Product-setup variant id | As the Backend API | The Backend API shall include a `variantId` string for the product in the product-setup response, so that fulfilment linkage can be attempted (mapping correctness [TBC] per Q-017 / I-016). Source: BAUNI-006 CRQ-09; S-14; MTG-2026.02.07-Backend-Orders | Could |
| FR-10 | Product-setup print area | As the Backend API | The Backend API shall include print area width, height and dpi per mesh in the product-setup response, so that print sizing is available to callers (as-built fixed values conflict with durable mapping — I-016). Source: BAUNI-006 CRQ-10; S-14 | Could |
| FR-11 | Cart route | As the Web Frontend | The Web Frontend shall provide a `/cart` route reachable from the header, so that visitors can open the cart placeholder. Source: BAUNI-006 CRQ-11; S-08 | Could |
| FR-12 | Agree commercial scope first | As the Project owner / Product Owner | The Project owner / Product Owner shall agree scope for cart line items, checkout, payment provider, saved designs and customer-facing order status before those behaviours are specified as Must, Should or Could requirements, so that buy-journey requirements are not invented. Source: BAUNI-006 CRQ-12; Q-005 | Must |
| FR-13 | Cart line items | As a Visitor | The Visitor shall hold designs or products as cart lines with quantities and totals when commercial cart scope is agreed — deferred until Q-005 / Q-050. Source: Q-005; Q-050 | Won't (this increment) |
| FR-14 | Checkout | As a Visitor | The Visitor shall complete a checkout step after cart when commercial checkout scope is agreed — deferred until Q-005 / Q-050. Source: Q-005; Q-050 | Won't (this increment) |
| FR-15 | Payment | As a Visitor / system | The platform shall capture payment with a named provider before fulfilment when payment scope is agreed — deferred until Q-005 / Q-051; no provider invented. Source: Q-005; Q-051 | Won't (this increment) |
| FR-16 | Saved designs in order path | As a Visitor | The Visitor shall reuse a saved design when creating an order when saved-design scope is agreed — deferred until Q-005 / Q-054. Source: Q-005; Q-054 | Won't (this increment) |
| FR-17 | Customer fulfilment status | As a Visitor / system | The platform shall show or notify fulfilment status changes (webhook, poll or none) when status scope is agreed — deferred until Q-005 / Q-053 / Q-082. Source: Q-005; Q-053; Q-082 | Won't (this increment) |
| FR-18 | End-to-end place-order journey | As a Visitor | The Visitor shall complete design-to-paid-fulfilment as promised on the landing page when commercial and mapping scope are agreed — deferred until Q-005, Q-052, Q-055 and I-016 / Q-017. Source: Q-005; Q-052; Q-055; I-016 | Won't (this increment) |

## 4. Non-Functional Requirements

| ID | Category | Requirement | Measure or acceptance | Priority |
|---|---|---|---|---|
| NFR-01 | Audit trail | When a Printful call fails, the Backend API shall retain enough server-side detail to diagnose the failure without returning that detail to the caller | Printful reason available in server logs for failed proxy calls; caller sees generic payload (FR-08). Source: BAUNI-006; ISUNI-003 section 6 | Should |
| NFR-02 | Archiving and retention | Outgoing customer communications for order confirmation or fulfilment status shall follow agreed retention once communications are in scope | None in this topic until Q-005 / Q-055 define communications. Source: Q-005; Q-055 | Won't (this increment) |
| NFR-03 | Configurability | Print area and variant mapping parameters shall be durable and configurable once mapping rules are agreed | Durable configurable mapping [TBC]; as-built uses fixed print area and placeholder variant (I-016). Source: Q-017; I-016 | [TBC] |
| NFR-04 | Privacy and security | Recipient personal data on create-order shall not be persisted by Universale on the active order path | Recipient fields pass through to Printful; Universale does not write them in the active path (unused `PrintfulOrder` model noted under I-012 / Q-082). Source: ISUNI-003 section 7; BAUNI-006 | Should |
| NFR-05 | Privacy and security | Store token remains server-side only for authenticated Printful operations | `PRINTFUL_API_KEY` used by backend only; catalogue listing does not use the store token. Source: ISUNI-003; BAUNI-006 | Must |
| NFR-06 | Performance and volumes | Order and upload volumes and peak concurrency shall meet agreed targets | Targets [TBC] (Q-015); upload held in memory without a size limit on the route [TBC]. Source: BAUNI-006; ISUNI-003 section 7 | [TBC] |
| NFR-07 | Availability | Fulfilment via Printful depends on Printful availability and store account | Dependency DEP-003 and risk R-003 remain open; no SLA figure asserted here. Source: DEP-003; R-003 | [TBC] |
| NFR-08 | Monitoring and reporting | Volumes of create-order success vs failure and file-upload rejection shall be reportable | Reportable counts [TBC]; not evidenced as built. Source: BAUNI-006 | [TBC] |
| NFR-09 | Accessibility | Cart and any future checkout UI shall meet the agreed accessibility baseline for visitor-facing screens | Only `/cart` placeholder in scope; accessibility for inventable checkout [TBC] after Q-005. Source: FR-11; Q-005 | [TBC] |

## 5. Traceability

| Requirement | Source | Document | Design | Test | Story |
|---|---|---|---|---|---|
| FR-01 | CRQ-01; S-01 | [BAUNI-006 - Order Fulfilment](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | [ISUNI-003](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-003%20-%20Printful%20API.md) | - | - |
| FR-02 | CRQ-02; S-01 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | ISUNI-003 | - | - |
| FR-03 | CRQ-03; S-03 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | ISUNI-003 | - | - |
| FR-04 | CRQ-04; S-06 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | ISUNI-003 | - | - |
| FR-05 | CRQ-05; S-07 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | ISUNI-003 | - | - |
| FR-06 | CRQ-06; S-04 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | ISUNI-003 | - | - |
| FR-07 | CRQ-07; S-05 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | ISUNI-003 | - | - |
| FR-08 | CRQ-08; S-02 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | ISUNI-003 section 6 | - | - |
| FR-09 | CRQ-09; S-14; MTG-2026.02.07-Backend-Orders | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-10 | CRQ-10; S-14 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-11 | CRQ-11; S-08 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-12 | CRQ-12; Q-005 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-13 | Q-005; Q-050 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-14 | Q-005; Q-050 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-15 | Q-005; Q-051 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-16 | Q-005; Q-054 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-17 | Q-005; Q-053; Q-082 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| FR-18 | Q-005; Q-052; Q-055; I-016 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
| NFR-01..NFR-09 | BAUNI-006; ISUNI-003; Q-005; Q-017; Q-055; Q-082 | [BAUNI-006](../UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | - | - | - |
