---
id: "BAUNI-003"
title: "3D Garment Designer"
type: business-analysis
status: Draft
version: "0.3"
owner: "TBD"
increment: "[TBC]"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73", "CSAUNI-001", "AVUNI-001", "MTG-2025.08.02-Achieve-Front-End", "MTG-2025.09.06-Infrastructure-Auth", "MTG-2026.02.03-Architect-Auth", "MTG-2026.02.07-Front-End-Subscription", "MTG-2026.07.11-Architectural-Review-Product", "MTG-2026.11.29-Documentation-Subscription"]
related: ["AVUNI-001", "CTX-UNI", "TOP-UNI", "BRUNI-003"]
---

# BAUNI-003 - 3D Garment Designer

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial as-is analysis from reverse-engineered architecture and frontend 3D editor code | CODE-universale@68e6d73, CSAUNI-001, AVUNI-001 |
| 0.2 | 2026-11-29 | AI (Senior Business Analyst) | Trimmed to TPL-BA sections 1–6 | CODE-universale@68e6d73, CSAUNI-001, AVUNI-001 |
| 0.3 | 2026-11-29 | AI (Senior Business Analyst) | Folded MTG evidence for designer merge, access, mesh setup, hero lighting, print render and MVP boundary; refreshed G2 | MTG-2025.08.02-Achieve-Front-End, MTG-2025.09.06-Infrastructure-Auth, MTG-2026.02.03-Architect-Auth, MTG-2026.02.07-Front-End-Subscription, MTG-2026.07.11-Architectural-Review-Product, MTG-2026.11.29-Documentation-Subscription |

## 1. Summary

This analysis describes the 3D garment design capability as built on `development` at `68e6d73`, enriched with directions from coding and architecture chats (2025-08 to 2026-11). A visitor designs a garment in the browser by choosing a product, selecting meshes, applying materials or textures, adjusting lights and inspecting a three.js preview. No Decision Register item is Agreed for this topic; chat directions (merge editors, public vs role-gated access, print-image render, designer-first MVP) remain unconfirmed. Designs are not stored on the server; commerce paths are stubs (Q-005). Two public editor routes still exist (`/designer` and `/3d-editor`).

> [!IMPORTANT]
> **Readiness for requirements (G2):** Not ready - increment and process owner `[TBC]` (Q-010); Q-011, Q-004, Q-005, Q-032 and Q-034 remain open (including unresolved public-vs-role-gated and two-editor directions); scenario outcomes Q-030 to Q-035 and new gaps Q-070 to Q-073 open; volumes `[TBC]` (Q-015); no Agreed decisions for this topic.

## 2. Context and Problem Statement

Universale’s landing page promises “Advanced Customization”, “Photorealistic 3D Preview” and a “How It Works” step to design and preview in 3D ([Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 1; `universale-frontend/src/pages/Home/index.tsx`). The code covers that design step; cart, checkout and ordering are not built ([CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) section 3). An architectural review assessed a designer-first MVP (strong 3D editor and product-setup BFF as a natural first boundary) and noted commerce stubs (cart, checkout, payments, admin) largely missing despite enterprise docs ([MTG-2026.07.11-Architectural-Review-Product](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.07.11%20-%20Architectural%20Project%20Review%20-%20Product.md)); whether that MVP boundary is agreed remains open (Q-073; commerce scope already Q-005).

As built ([AVUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-001%20-%20Application%20Usage.md)):

- **Process:** Design a Garment - choose a product, select meshes, apply materials and textures, adjust lights.
- **Screens:** `/designer` (current designer with product catalogue, material catalogue, placement and mesh setup panels) and `/3d-editor` (earlier control-panel editor, last change 2025-09-12). Coding chats directed that Designer behaviour match the old 3D editor (mesh select, materials, no spurious pattern pane) and that Designer and 3D editor merge into one role-gated `/designer` with AuthGuard and role-based menu access ([MTG-2026.02.03-Architect-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md)) — direction only, not a Decision Register item (Q-032; A-008).
- **Access:** Every route uses `requireAuth={false}` (`universale-frontend/src/App.tsx`). Header links to Designer and 3D Editor appear only when signed in; after sign-in or registration the app navigates to `/designer` (`Header.tsx`, `LoginForm.tsx`, `RegisterForm.tsx`). A guest can open `/designer` by URL without a header link (Q-034). Later direction: keep the designer public for now with environment-based auth bypass ([MTG-2026.02.07-Front-End-Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20Subscription%20Auth%20Designer.md)), which conflicts with the earlier role-gated merge direction (Q-004, Q-034). Documentation review repeated that auth is not enforced end-to-end as built ([MTG-2026.11.29-Documentation-Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20Subscription%20Auth%20Designer.md)).
- **Persistence:** Editor state writes to browser `localStorage` key `editor3d_state`; on load the slice forces the default product `skater-dress`, clears materials and closes panels, so prior material choices are not restored (`editor3dSlice.ts`). Nothing saves a customer design to the backend.
- **Product load:** Categories from `GET /api/categories` (static fallback if the API fails). With a category selected, active products from `GET /api/products`. Selecting a non-static product loads `GET /api/product-setup/{productId}` and `GET /api/products/{productId}`; static IDs `default-body`, `skater-dress`, `all-seasons` skip product-setup and use bundled models (`useProductSetup.ts`, `ProductCatalog.tsx`, CSAUNI-001 section 5.1). Product-setup failure shows an overlay with retry; further visitor options after failure are open (Q-030). When no category is selected the UI can show static `products.json` while empty-state copy also says select a category (Q-031). When categories fail and static fallback is disabled or also fails, an error banner with retry is shown (`useCategories.ts`, Q-035).
- **Mesh and materials:** Clicking a mesh opens the material catalogue; clicking the same mesh again clears selection and closes the panel. Applying a catalogue texture sets the diffuse map on that mesh and writes state to `localStorage`. Textures API failure shows an error banner with retry on the texture list. Orbit controls support rotate, zoom and inspect. Architecture chat directed client-side render of print images, per-mesh materials and print areas, and a customization API that carries files rather than client S3 pre-signed URLs ([MTG-2026.02.03-Architect-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md)) — direction only (Q-071, Q-072). Texture import versus upload naming and print-quality / upscale concerns (1024px as thumbnail, not print cap) were also direction only in that chat.
- **Placement and mesh setup:** Placement and Mesh Setup panels open from the designer for any visitor and can change and save placement or mesh config via API with no role check (`MainPanel.tsx`, `PlacementPanel.tsx`, `MeshSetupPanel.tsx`; intended actor Q-011). Frontend chat directed a Mesh Setup panel for designer mesh configuration and materials ([MTG-2026.02.07-Front-End-Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20Subscription%20Auth%20Designer.md)); who may use it remains open.
- **Hero versus designer visuals:** Coding chats updated Hero garment size, fabric material like `/designer`, patterns from `patterns.json`, floating/wobbling animation, and HeroGarment lighting versus Designer ([MTG-2025.08.02-Achieve-Front-End](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.02%20-%20Achieve%20100%20Test%20Coverage%20for%20Front%20End.md); [MTG-2025.09.06-Infrastructure-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.09.06%20-%20Infrastructure%20-%20Auth%20and%20Subscription.md)). Whether hero must permanently match designer lighting and materials is not agreed (Q-070).
- **Boundary with other topics:** AI texture generation (prompt → APIFrame → import) lives in the material catalogue panel but belongs to topic AI Texture Generation. Mesh labels, default materials and model placement panels belong to Product Catalogue and Setup; who may use them is Q-011 ([Topic Map](../../UNI%20-%2000%20Project/Topic%20Map.md)). Cart, checkout, payment, Printful order and saved designs on the server belong to Order Fulfilment (Q-005). Account registration itself belongs to Account and Authentication. Increment allocation is `[TBC]` - no increments defined ([Project Profile](../../UNI%20-%2000%20Project/Project%20Profile.md)).

Actors as built: a visitor can open designer routes without sign-in; a registered user is navigated to `/designer` after login or register and sees Designer and 3D Editor links; staff or administrator for mesh setup and placement is `[TBC]` (Q-011, Q-004) because the panels share the designer UI with no role check; project owner / Product Owner for goals, increment and G2 approval is TBD (Q-010).

Unresolved conflicts:

- Two editors: `/designer` (product/material/placement/mesh-setup) and `/3d-editor` (ControlPanel for transform, materials, lights); both linked for authenticated users. Direction to merge into one role-gated `/designer` is recorded in MTG-2026.02.03 but not Agreed (Q-032; A-008).
- Guest may open `/designer` by URL without sign-in, but the header only shows Designer when authenticated; later direction keeps designer public for now, conflicting with role-gated merge (Q-034).
- Mesh setup and placement look like staff product setup but sit in the customer designer with no role check (Q-011).
- `localStorage` persists editor state, yet load clears product, materials and panel - partial persistence (Q-033).
- Product catalogue empty-state copy says select a category while code also serves static products when no category is selected (Q-031).
- Landing page “How It Works” includes place order after design; designer has no path to a working order (deferred to Order Fulfilment / Q-005); commerce stubs reconfirmed in MTG-2026.07.11.
- Hero lighting/materials updated to resemble designer in coding chats; lasting product rule not agreed (Q-070).

Why this matters: without an agreed as-is picture and confirmed access/editor rules, requirements cannot separate customer design from staff product setup, nor decide which editor is the product surface. Designs that exist only in the browser block any later order fulfilment (Q-005). Volumes and service levels for visitors, designs and related load are `[TBC]` (Q-015). No to-be process is Agreed; chat directions are not Decision Register items.

## 3. Decisions

| ID | Decision | Status | Date | Source |
|---|---|---|---|---|
| - | No decisions recorded for this topic | - | - | [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md) |

Directions in MTG-2026.02.03 (merge to role-gated `/designer`; client-side print render; per-mesh materials) and MTG-2026.02.07 (designer public for now; Mesh Setup panel) are not mirrored here as decisions; they remain open questions and A-008.

## 4. Open Questions

| ID | Question | Directed to | Priority | Status | Answer or notes |
|---|---|---|---|---|---|
| Q-011 | Who uses the mesh setup and placement panels in the designer: customers or staff? | Project owner | Blocking for scope | Open | Mirrored from [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md); Topic Map assigns primary topic Product Catalogue and Setup; panels are in `/designer`. MTG-2026.02.07 directed a Mesh Setup panel for designer mesh configuration and materials — actor still open |
| Q-004 | Which operations are for customers, which for administrators and which public, and who are the administrators? | Project owner | Blocking for access rules | Open | Affects whether design and setup stay public (`requireAuth={false}`). MTG-2026.02.03 directed role-gated `/designer`; MTG-2026.02.07 directed public for now — conflict unresolved |
| Q-005 | Are cart, checkout, payment, saved designs and the Printful order flow in scope, and with which payment provider? | Project owner | Blocking for design persistence | Open | As built, designs are browser-only. MTG-2026.07.11 notes commerce stubs (cart / checkout / payments / admin) largely missing |
| Q-015 | Which volumes and service levels are expected: visitors, designs, AI requests, orders, availability and recovery time? | Project owner | Non-blocking | Open | Volumes and SLAs remain `[TBC]` |
| Q-030 | After product-setup load fails, what should the visitor see and be able to do besides retry? | TBD | Blocking for S-04 | Open | Placeholder from scenario matrix |
| Q-031 | When no category is selected, should the designer show bundled static products, an empty list, or force a category first? | TBD | Blocking for S-02 | Open | Code shows static `products.json` when no category; empty message text also says select a category (`ProductCatalog.tsx`) |
| Q-032 | Is `/3d-editor` still a supported customer journey, a developer tool, or retired? | TBD | Blocking for conflict C-01 | Open | Both routes linked in authenticated header. MTG-2026.02.03 direction: merge Designer and 3D editor into one role-gated `/designer` (not Agreed; see A-008) |
| Q-033 | Should material and lighting choices persist across sessions or devices? | TBD | Blocking for S-08 | Open | `localStorage` writes state but reload resets product and materials |
| Q-034 | May an unauthenticated visitor reach `/designer` by URL, and should the header expose Designer when signed out? | TBD | Blocking for S-01 | Open | Route open; header link only when authenticated. MTG-2026.02.07 directed designer public for now and environment-based auth bypass — conflicts with MTG-2026.02.03 role-gated direction |
| Q-035 | What happens when categories fail and static fallback is disabled? | TBD | Non-blocking | Open | `useCategories.ts` shows an error banner when fallback is off or also fails |
| Q-070 | Must the landing-page Hero garment permanently match designer lighting and materials, or was that a one-off visual tweak? | TBD | Non-blocking | Open | MTG-2025.08.02 and MTG-2025.09.06 directed HeroGarment lighting/materials like `/designer`; no Decision Register item |
| Q-071 | Must print images for fulfilment be rendered client-side in the designer, and what quality or resolution rules apply? | TBD | Blocking | Open | MTG-2026.02.03 directed client-side print-image render; also noted 1024px as thumbnail not print cap — direction only |
| Q-072 | Are per-mesh materials and per-mesh print areas required for the agreed increment? | TBD | Blocking | Open | MTG-2026.02.03 directed per-mesh materials and print areas; not Agreed |
| Q-073 | Is the first product increment agreed as designer-first (3D designer and product-setup) with commerce deferred? | Project owner | Blocking for increment | Open | MTG-2026.07.11 agent assessment only; linked to Q-005 and Project Profile increment `[TBC]` |

## 5. Action Points

| ID | Action | Owner | Due | Status |
|---|---|---|---|---|
| A-008 | Confirm whether `/3d-editor` is retired in favour of a single `/designer`, and whether access is public (interim) or role-gated, so Q-032 and Q-034 can be answered | TBD | TBD | Open |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CODE-universale@68e6d73 | Universale codebase baseline | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
| CSAUNI-001 | Universale Platform (current-state architecture) | [CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| AVUNI-001 | Application Usage | [AVUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-001%20-%20Application%20Usage.md) |
| MTG-2025.08.02-Achieve-Front-End | Achieve 100 Test Coverage for Front End | [2025.08.02 - Achieve 100 Test Coverage for Front End](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.08.02%20-%20Achieve%20100%20Test%20Coverage%20for%20Front%20End.md) |
| MTG-2025.09.06-Infrastructure-Auth | Infrastructure - Auth and Subscription | [2025.09.06 - Infrastructure - Auth and Subscription](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2025.09.06%20-%20Infrastructure%20-%20Auth%20and%20Subscription.md) |
| MTG-2026.02.03-Architect-Auth | Architect - Auth Designer and AI | [2026.02.03 - Architect - Auth Designer and AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md) |
| MTG-2026.02.07-Front-End-Subscription | Front End - Subscription Auth Designer | [2026.02.07 - Front End - Subscription Auth Designer](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20Subscription%20Auth%20Designer.md) |
| MTG-2026.07.11-Architectural-Review-Product | Architectural Project Review - Product | [2026.07.11 - Architectural Project Review - Product](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.07.11%20-%20Architectural%20Project%20Review%20-%20Product.md) |
| MTG-2026.11.29-Documentation-Subscription | Documentation - Subscription Auth Designer | [2026.11.29 - Documentation - Subscription Auth Designer](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20Subscription%20Auth%20Designer.md) |
| CTX-UNI | Project Context | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) |
| TOP-UNI | Topic Map | [Topic Map](../../UNI%20-%2000%20Project/Topic%20Map.md) |
| OQR-UNI | Open Questions Register | [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md) |
| RAID-UNI | RAID Log | [RAID Log](../UNI%20-%2000%20Registers/RAID%20Log.md) |
| DR-UNI | Decision Register | [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md) |
