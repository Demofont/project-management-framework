---
id: "BAUNI-006"
title: "Order Fulfilment"
type: business-analysis
status: Draft
version: "0.3"
owner: "TBD"
increment: "[TBC]"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73", "CSAUNI-001", "ISUNI-003", "MTG-2026.02.03-Architect-Catalogue", "MTG-2026.02.03-Architect-Auth", "MTG-2026.02.07-Backend-Orders", "MTG-2026.02.07-Front-End-AI", "MTG-2026.07.11-Architectural-Review-Product", "MTG-2026.11.29-Documentation-AI"]
related: ["ADRUNI-005", "D-005", "Q-005", "Q-016", "Q-017", "Q-050", "Q-051", "Q-052", "Q-053", "Q-054", "Q-055", "Q-081", "Q-082", "A-004", "A-005", "A-011", "I-016", "R-003", "DEP-003", "BRUNI-006"]
---

# BAUNI-006 - Order Fulfilment

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial as-is draft from reverse-engineered code and architecture | CODE-universale@68e6d73, CSAUNI-001, ISUNI-003 |
| 0.2 | 2026-11-29 | AI (Senior Business Analyst) | Trimmed to TPL-BA sections 1–6 | CODE-universale@68e6d73, CSAUNI-001, ISUNI-003 |
| 0.3 | 2026-11-29 | AI (Senior Business Analyst) | Meeting evidence: Printful manufacture vision, Product Setup `variantId`, commerce stubs, customization files vs client S3 URLs; Q-081, Q-082, A-011; Traceability | MTG-2026.02.03-Architect-Catalogue, MTG-2026.02.03-Architect-Auth, MTG-2026.02.07-Backend-Orders, MTG-2026.02.07-Front-End-AI, MTG-2026.07.11-Architectural-Review-Product, MTG-2026.11.29-Documentation-AI |

## 1. Summary

Order Fulfilment is the path from a designed garment to print-on-demand manufacture via Printful. Product vision names Printful for manufacture (MTG-2026.02.07-Front-End-AI); D-005 remains Proposed only. As built, the backend proxies Printful catalogue, variants, file upload, create order and get order; Product Setup returns a Printful `variantId` for fulfilment linkage (MTG-2026.02.07-Backend-Orders) while the durable mapping stays a placeholder (I-016). The architectural review records cart, checkout and payments as largely missing (MTG-2026.07.11-Architectural-Review-Product). Architect direction: customization carries generated files, not client S3 pre-signed URLs (MTG-2026.02.03-Architect-Auth). Commerce and order-flow scope remain open (Q-005).

> [!IMPORTANT]
> **Readiness for requirements (G2):** Not ready - cart, checkout, payment and Printful order-flow scope open (Q-005); increment not agreed; scenario outcomes open (Q-050 to Q-055); file handoff and order-persistence rules open (Q-081, Q-082); D-005 Proposed only (Q-016); product-to-variant mapping unresolved (Q-017, I-016).

## 2. Context and Problem Statement

The landing page promises on-demand production: design and preview in 3D, place the order, receive the garment made on demand (`universale-frontend/src/pages/Home/index.tsx`; [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 1). Front-end product vision states Hero Forge–like 3D customisable garments with Printful for manufacture and Midjourney for patterns (MTG-2026.02.07-Front-End-AI). That vision is not a Decision Register agreement: D-005 stays Proposed (Q-016). Architect work documented system architecture and Printful endpoint needs (MTG-2026.02.03-Architect-Catalogue). The code covers design; ordering has an API client but no screens that use it ([CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) section 3; [ISUNI-003](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-003%20-%20Printful%20API.md)). Reverse-engineering documentation keeps this topic G2 Not ready (MTG-2026.11.29-Documentation-AI).

As-built behaviour at `CODE-universale@68e6d73`: the backend proxies Printful catalogue (`GET /api/printful/products`), store variants (`GET /api/printful/products/{productId}/variants`), create order (`POST /api/printful/orders`, body passed through), get order (`GET /api/printful/orders/{orderId}`) and print-file upload (`POST /api/printful/files`). No customer UI drives those routes. The cart screen `/cart` shows an empty placeholder; there is no checkout, payment, saved-designs or order-history UI. The architectural project review records commerce stubs (cart, checkout, payments, admin) as largely missing despite enterprise docs (MTG-2026.07.11-Architectural-Review-Product), which reinforces Q-005 and Q-050 to Q-055. Product Setup is directed to include Printful `variantId` in its response for fulfilment linkage (MTG-2026.02.07-Backend-Orders); as built the response still falls back to the literal `PRINTFUL_VARIANT_ID` and a fixed print area 4500×6000 at 300 dpi because products are not durably mapped to Printful variants (I-016; Q-017). The Product schema has no `variantId` field. MongoDB models `PrintfulOrder` and `PrintfulProduct` exist but are unused (I-012). Printful order and file routes are public, so any API caller can create orders on the store account if Printful accepts (I-002). Recipient data is passed through to Printful and not stored by Universale on the active path; order volume targets remain `[TBC]` (Q-015).

Architect direction for designer/customization: the client generates print images and sends them as files with the customization API call (multipart), not via client upload to S3 using pre-signed URLs (MTG-2026.02.03-Architect-Auth). That direction is not evidenced as wired into an end-to-end Printful order path; whether it is the agreed fulfilment file handoff remains open (Q-081). Whether Universale must persist orders and handle payment or fulfilment webhooks for the agreed increment, beyond the as-built Printful proxy, is also open (Q-082; MTG-2026.07.11-Architectural-Review-Product).

Scope boundary: Product Catalogue and Setup is a separate topic; this document covers the Printful order path and the commercial steps that would consume a finished design, including the Product Setup `variantId` linkage used for fulfilment. Business scope for cart, checkout, payment, saved designs and the Printful order flow is `[TBC]` (Q-005); increment allocation is `[TBC]`. Stakeholders with interest here include the project owner (Q-005, D-005), customer/visitor identity and authorisation `[TBC]` (Q-004), Printful as external supplier (DEP-003), the main developer for as-built evidence, and Platform Operations for store token exposure (I-001, I-002).

Unresolved conflicts: the landing page and product vision promise manufacture/order while no checkout or order UI exists (Q-005; MTG-2026.02.07-Front-End-AI; MTG-2026.07.11-Architectural-Review-Product); Product Setup is expected to carry `variantId` for fulfilment while durable mapping remains a placeholder (Q-017, I-016; MTG-2026.02.07-Backend-Orders); D-005 / ADRUNI-005 remains Proposed until confirmed (Q-016); architect file-handoff direction is not confirmed as the fulfilment rule (Q-081); README and older docs that imply a fuller commerce stack yield to the code as evidence (Project Context section 7; I-011). Without an agreed fulfilment scope (Q-005), the platform cannot close the commercial journey the landing page describes, and supplier and security risks remain open (R-003, DEP-003). No to-be process is defined until Q-005 and D-005 are settled.

## 3. Decisions

Mirrored from the [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md); the register wins if they differ.

| ID | Decision | Status | Date | Source |
|---|---|---|---|---|
| D-005 | Use Printful for print-on-demand fulfilment - retrospective | Proposed | 2026-11-29 | [ADRUNI-005](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-005%20-%20Printful%20for%20Print-on-Demand%20Fulfilment.md); [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md) |

> [!NOTE]
> Front-end vision names Printful for manufacture (MTG-2026.02.07-Front-End-AI). That does not change D-005: status remains Proposed until confirmed (Q-016).

## 4. Open Questions

| ID | Question | Directed to | Priority | Status | Answer or notes |
|---|---|---|---|---|---|
| Q-005 | Are cart, checkout, payment, saved designs and the Printful order flow in scope, and with which payment provider? | Project owner | Blocking | Open | Reinforced by MTG-2026.07.11-Architectural-Review-Product (commerce stubs: cart / checkout / payments largely missing); blocks G2 for this topic |
| Q-016 | Should D-005 be confirmed as Agreed, and is Printful the only fulfilment supplier for the agreed increment? | Project owner | Blocking | Open | D-005 is Proposed (retrospective); rationale [TBC] in ADRUNI-005; vision evidence MTG-2026.02.07-Front-End-AI (Printful for manufacture) is not an Agreed decision |
| Q-017 | How should a Universale product and design map to a Printful `variant_id`, print files and print area? | Project owner | Blocking | Open | Product Setup response includes Printful `variantId` for fulfilment linkage (MTG-2026.02.07-Backend-Orders); as-built still falls back to `PRINTFUL_VARIANT_ID` and fixed print area (I-016); Product schema has no `variantId` field |
| Q-050 | Outcome, routing and communication when a visitor tries to buy a finished design | TBD | Blocking | Open | Scenario gap; design held in browser only; reinforced by commerce stubs (MTG-2026.07.11-Architectural-Review-Product); linked to Q-005 |
| Q-051 | Payment step, provider and failure handling | TBD | Blocking | Open | Scenario gap; payment provider [TBC]; reinforced by missing payments stub (MTG-2026.07.11-Architectural-Review-Product); linked to Q-005 |
| Q-052 | Mapping from paid design to Printful items and files | TBD | Blocking | Open | Scenario gap; linked to Q-005, Q-017, I-016; file transport also Q-081 |
| Q-053 | How fulfilment status is obtained and shown (webhook vs poll vs none) | TBD | Blocking | Open | Scenario gap; no webhook route in code; linked to Q-005 and Q-082 |
| Q-054 | Whether designs are saved and how they re-enter the order path | TBD | Blocking | Open | Scenario gap; linked to Q-005 |
| Q-055 | Customer communication when as-built ordering cannot complete end to end | TBD | Blocking | Open | Scenario gap; landing page promises place order; linked to Q-005 |
| Q-081 | Must print and customization files for fulfilment be sent as multipart files (client-generated), not via client S3 pre-signed URLs? | Project owner | Blocking | Open | Architect direction: customization API carries files, not client S3 URLs (MTG-2026.02.03-Architect-Auth); not evidenced end-to-end on the Printful order path |
| Q-082 | For the agreed increment, must Universale persist orders and handle payment or fulfilment webhooks, or is the as-built Printful create/get proxy sufficient? | Project owner | Blocking | Open | Architectural review: commerce stubs and order-domain gaps (MTG-2026.07.11-Architectural-Review-Product); `PrintfulOrder` model unused (I-012); linked to Q-005, Q-053 |

## 5. Action Points

| ID | Action | Owner | Due | Status |
|---|---|---|---|---|
| A-004 | Answer Q-005 (cart, checkout, payment, saved designs, Printful order flow and payment provider) and confirm or reject D-005 | TBD | TBD | Open |
| A-005 | Define product-to-Printful variant and print-area mapping rules to close I-016 and Q-017 (Product Setup already returns `variantId` for linkage) | TBD | TBD | Open |
| A-011 | Confirm whether customization/print files for Printful must be multipart file upload (not client S3 pre-signed URLs) per architect direction (Q-081) | TBD | TBD | Open |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CODE-universale@68e6d73 | Code baseline `development` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| ISUNI-003 | Printful API | [ISUNI-003](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-003%20-%20Printful%20API.md) |
| ADRUNI-005 | Printful for Print-on-Demand Fulfilment | [ADRUNI-005](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-005%20-%20Printful%20for%20Print-on-Demand%20Fulfilment.md) |
| MTG-2026.02.03-Architect-Catalogue | Architect - Catalogue Orders and Ops | [2026.02.03 - Architect - Catalogue Orders and Ops](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Catalogue%20Orders%20and%20Ops.md) |
| MTG-2026.02.03-Architect-Auth | Architect - Auth Designer and AI | [2026.02.03 - Architect - Auth Designer and AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md) |
| MTG-2026.02.07-Backend-Orders | Backend - Orders and Operations | [2026.02.07 - Backend - Orders and Operations](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Backend%20-%20Orders%20and%20Operations.md) |
| MTG-2026.02.07-Front-End-AI | Front End - AI Catalogue Orders | [2026.02.07 - Front End - AI Catalogue Orders](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20AI%20Catalogue%20Orders.md) |
| MTG-2026.07.11-Architectural-Review-Product | Architectural Project Review - Product | [2026.07.11 - Architectural Project Review - Product](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.07.11%20-%20Architectural%20Project%20Review%20-%20Product.md) |
| MTG-2026.11.29-Documentation-AI | Documentation - AI Catalogue Orders | [2026.11.29 - Documentation - AI Catalogue Orders](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20AI%20Catalogue%20Orders.md) |
| D-005 | Decision Register | [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md) |
| Q-005 | Open Questions Register | [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md) |
| I-016, R-003, DEP-003, I-012 | RAID Log | [RAID Log](../UNI%20-%2000%20Registers/RAID%20Log.md) |
