---
id: "BAUNI-005"
title: "Product Catalogue and Setup"
type: business-analysis
status: Draft
version: "0.3"
owner: "TBD"
increment: "[TBC]"
last_updated: "2026-11-29"
sources: ["MTG-2026.02.03-Architect-Catalogue", "MTG-2026.02.07-Backend-Auth", "MTG-2026.02.07-Front-End-AI", "MTG-2026.11.29-Documentation-AI", "CODE-universale@68e6d73", "CSAUNI-001", "ISUNI-005"]
related: ["ISUNI-001", "ADRUNI-003", "D-003", "I-002", "I-010", "I-016", "R-005", "Q-011", "Q-004", "Q-002", "Q-049", "Q-078", "Q-079", "Q-080", "A-002", "A-003", "A-010", "BRUNI-005", "BAUNI-006"]
---

# BAUNI-005 - Product Catalogue and Setup

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial as-is draft from reverse-engineered architecture and code | CODE-universale@68e6d73, CSAUNI-001, ISUNI-005, ISUNI-001, ADRUNI-003 |
| 0.2 | 2026-11-29 | AI (Senior Business Analyst) | Trimmed to TPL-BA sections 1–6 | CODE-universale@68e6d73, CSAUNI-001, ISUNI-005, ISUNI-001, ADRUNI-003 |
| 0.3 | 2026-11-29 | AI (Senior Business Analyst) | Incorporated MTG-2026.02.03, MTG-2026.02.07 Backend/Front End and MTG-2026.11.29 Documentation; added Q-078 to Q-080 and A-010 | MTG-2026.02.03-Architect-Catalogue, MTG-2026.02.07-Backend-Auth, MTG-2026.02.07-Front-End-AI, MTG-2026.11.29-Documentation-AI |

## 1. Summary

Product Catalogue and Setup covers sellable categories and products, 3D asset storage, mesh labels, default materials, model placement, and the Product Setup aggregate the designer loads for a product. Meeting evidence (MTG-2026.02.03, MTG-2026.02.07 Backend and Front End) directed categories and products via API, placement as a separate resource, a read-only Product Setup GET with writes on sub-resources, and variants nested under Product; official naming (Product Setup vs Product Configuration) remains open (Q-078). As-built at `CODE-universale@68e6d73` matches the aggregate-GET shape and separate placement/mesh writes, still without catalogue screens or auth (I-002), with Printful `variantId` placeholders in Product Setup (Q-049, I-016) and an unresolved GLB versus `.bin` upload mapping (Q-079, A-010). Increment and owners are not agreed. Gate G2 is not met.

> [!IMPORTANT]
> **Readiness for requirements (G2):** Not ready - blocking: Q-011 (mesh setup and placement ownership); Q-004 (who may manage catalogue and assets); Q-078 (official Product Setup vs Product Configuration name); Q-079 / A-010 (GLB vs `.bin` mapping); Q-080 (nested product variants vs Printful `variantId`); Q-049 (Printful fields in Product Setup vs Order Fulfilment); increment and scope `[TBC]`; D-003 only Proposed; main vs development catalogue gap (I-010); storage deployment gap (R-005, Q-002); open scenario gaps Q-042 to Q-048.

## 2. Context and Problem Statement

Universale presents a catalogue of 3D-customisable garments. The designer loads categories and products, then a product setup that combines the product record, model file, placement, mesh configurations and materials ([Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 5; [CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) section 5.1; [MTG-2026.02.07-Front-End-AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20AI%20Catalogue%20Orders.md)). Catalogue create/update/delete and asset upload have no administration screens; they are API-only ([AVUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-001%20-%20Application%20Usage.md)). Mesh setup and placement panels are part of the designer UI but configure shared product data, so ownership of that process between this topic and 3D Garment Designer is open (Q-011).

Why this matters:

- **Risk:** Anyone who can reach the API can create, change or delete products, categories and assets (I-002). Deleting a model removes files but leaves MongoDB mesh configurations, placement and products pointing at it ([AVUNI-004](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-004%20-%20Information%20Structure.md)). Model uploads that arrive as `application/octet-stream` were flagged as storing GLB content as `.bin` rather than `.glb` ([MTG-2026.02.03-Architect-Catalogue](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Catalogue%20Orders%20and%20Ops.md); Q-079; A-010).
- **Client impact:** Visitors who open the designer need a working catalogue and product setup; on `main` those routes and real storage are missing or placeholder (I-010). Releasing `development` without `STORAGE_PROVIDER` and a bucket stops the backend in production (R-005). Front-end wiring loads the scene from Product Setup with TIMEOUT and RETRY_DELAY on catalogue APIs ([MTG-2026.02.07-Front-End-AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20AI%20Catalogue%20Orders.md)).
- **Effort:** Two catalogues coexist - three built-in products in `products.json` and API products with product-setup - with different load paths (`useProductSetup.ts`).
- **Fulfilment dependency:** Product Setup returns a fixed print area and a placeholder Printful `variantId` (I-016); whether those fields belong to this topic or solely Order Fulfilment is open (Q-049; also BAUNI-006 / Q-017). Mapping blocks end-to-end use of catalogue products.

This analysis describes the as-is process and meeting-directed shape only. No to-be process is agreed. [MTG-2026.11.29-Documentation-AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20AI%20Catalogue%20Orders.md) records that reverse-engineering produced Draft analyses and BRs for this topic with G2/G3 Not ready.

**Directed API shape (meeting evidence, not Decision Register entries).** [MTG-2026.02.03-Architect-Catalogue](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Catalogue%20Orders%20and%20Ops.md) and [MTG-2026.02.07-Backend-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Backend%20-%20Auth%20AI%20and%20Catalogue.md) directed: categories and products via API; model placement as a separate per-product (model) resource; Product Setup as a read-only aggregate GET with writes on sub-resources (meshes, placement, materials); variants nested under the Product API. Preferring the name **Product Setup** over **Product Configuration** was stated in that architect session, but the summary still records the official name as open (Q-078). These directions are not mirrored as Agreed decisions in the Decision Register; D-003 (file-based asset storage) remains Proposed only.

**Scope (as-is).** In scope: categories and products in MongoDB (list, create, update, delete via API); model, material and texture assets in file storage with `metadata.json`; mesh configurations and model placement as writable sub-resources; the product-setup aggregate read; mesh setup and placement panels as the only UI that writes setup data; the dual load path of built-in `products.json` versus API product-setup; the branch gap of catalogue features on `development` versus `main` (I-010); Printful `variantId` and print area as fields currently returned by Product Setup pending Q-049. Out of scope: Printful catalogue browse and order creation (Order Fulfilment), except the shared Printful mapping questions; AI prompt submission and Midjourney generation (AI Texture Generation); visitor material painting and lighting in the designer (3D Garment Designer); the authentication mechanism itself (Account) though authorisation answers are needed via Q-004; live environment inventory except as open questions (Platform Operations); payment, cart and checkout. Increment allocation is `[TBC]` - no increments are defined in the [Project Profile](../../UNI%20-%2000%20Project/Project%20Profile.md).

**Stakeholders.** Visitors browse products and load product setup in the designer, and as built can also open mesh and placement panels (Q-011). Staff or administrators are the intended actors of write APIs; who they are is open (Q-004, Q-048). The project owner is directed to for Q-011, Q-004, Q-042, Q-043, Q-045, Q-048, Q-049, Q-078 and Q-080. The main developer (Artemios-Arthur Hovhannisyan) is directed to for Q-002, Q-079 and A-010. MongoDB Atlas holds categories, products, mesh configurations and placements (DEP-002). Amazon S3 or local disk holds asset files (ISUNI-005; R-005). Gate approver names are TBD (Q-010, outside this topic).

**As-is behaviour.** An unauthenticated actor manages categories, products and assets through the Backend API, or configures mesh labels, default materials and placement in the designer; the Backend API writes MongoDB and asset storage; the designer loads product setup for preview. The actor of the setup panels is undefined (Q-011). Observed as-built outcomes (code baseline plus meeting-directed catalogue work):

- Categories: create generates a slug from the label (optional icon, order, parentId); list supports optional `parentId` and `includeEmpty`; update or delete by id or slug can leave orphan products (Q-044). No UI; API only; no auth (I-002). Directed via API in [MTG-2026.02.03-Architect-Catalogue](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Catalogue%20Orders%20and%20Ops.md) and [MTG-2026.02.07-Backend-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Backend%20-%20Auth%20AI%20and%20Catalogue.md).
- Products: create requires name, price ≥0, categoryId, modelId and thumbnailId; status defaults to `draft` and currency to `USD`; list supports optional status, categoryId, sort, page and limit (default limit 10); status may be set to `draft`, `active` or `archived` (who may change and designer visibility open - Q-042); delete removes the product document while assets and setup records remain. categoryId and asset IDs are not validated. Nested Universale product variants under the Product API were directed in MTG-2026.02.03; as-built Printful variant listing remains under `/api/printful/...` and Product Setup returns a placeholder `variantId` (Q-080; Q-049; I-016; [ISUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) §§4.7, 4.8).
- Model upload (GLB or glTF within multer limits): asset stored under `model/{id}/`; mesh configurations created per analysed mesh; placement created if none. Wrong type or oversize (50 MB per file / 25 files) returns 400. Architect session flagged MIME-derived extension mapping that can store GLB as `.bin` (Q-079; A-010). Material create accepts up to 17 map fields under `material/{id}/maps/`. Texture upload (PNG, JPEG or WebP) stores original, `thumb_1024`, `thumb_256` and metadata; list pages are built in memory after reading all metadata. Delete of a model removes files only; mesh configurations, placement and products are left (Q-045).
- Mesh Setup and Placement panels: patch label and defaultMaterialId, or create/update position, rotation and scale; open to every visitor as built (Q-011). Placement is a separate resource aggregated into Product Setup on read (MTG-2026.02.03; ISUNI-001 §4.6–4.7).
- Product Setup aggregate: `GET /api/product-setup/{productId}` is read-only; writes go through mesh-configuration, model-placement and related asset/product routes (MTG-2026.02.03; ISUNI-001 §4.7). Designer load: built-in IDs in `STATIC_PRODUCT_IDS` (`default-body`, `skater-dress`, `all-seasons`) skip product-setup and use legacy `products.json` and bundled GLB (Q-043). API products call the aggregate GET; missing product returns 404; missing model metadata continues with empty model URL and a logged warning; missing default material uses a placeholder material with a logged warning. Map URLs assume `maps/<map>.png` even when uploads keep another extension (Q-047). Print area is fixed 4500×6000 at 300 dpi; `variantId` falls back to the literal `PRINTFUL_VARIANT_ID` (I-016; Q-049).
- Anyone may call catalogue or asset write APIs without a token and succeed if the payload is valid (I-002; Q-004). Production on `main` has no categories, placement, mesh-configuration, product-setup or APIFrame routes and uses placeholder storage that stores nothing (I-010). Backend start with `NODE_ENV=production` and no `STORAGE_PROVIDER` / bucket stops the process (R-005; Q-002).

**Data held (as-is).** Category, Product, Mesh configuration and Model placement live in MongoDB; production volumes are not evidenced. Model, material, texture and image assets live on local `storage/` or S3 as `metadata.json` plus files (local development observed: 2 models, 6 materials, 30 textures; production `[TBC]`). Product setup is transit-only. Three built-in products live in frontend `products.json`. Volumes and service levels remain `[TBC]` (Q-015, owned by Platform Operations).

**Unresolved conflicts.** `main` (production deploy branch) lacks categories, model placement, mesh configuration, product setup and APIFrame routes and uses placeholder storage; `development` at `68e6d73` has the full catalogue and file storage - no agreed release plan (Q-001; treat `development` as analysis baseline AS-001). Releasing `development` without storage env vars stops the backend under `NODE_ENV=production` (Q-002; A-002). Built-in `products.json` versus MongoDB/API catalogue has no decision (Q-043). Product setup always requests `maps/<map>.png` while uploads keep original extensions (Q-047). Mesh setup and placement are designer UI but write shared setup data; Topic Map splits designer versus catalogue (Q-011). Catalogue and asset writes are open; unused auth middleware would restrict them (I-002; Q-004; A-003). Product-to-Printful mapping and print area are fixed placeholders in product setup (I-016; Q-005; Q-049). Directed nested Product variants conflict with as-built Printful-only variant routes and the Product Setup placeholder (Q-080). Official Product Setup versus Product Configuration naming is preferred toward Setup in MTG-2026.02.03 but still open there (Q-078). GLB versus `.bin` storage mapping remains flagged (Q-079; A-010). Unused MongoDB `Asset` model versus file-based metadata decision (D-003 Proposed; I-012). README / earlier docs describing different stacks: code wins for as-is (I-011).

Business-rule candidates observed in code and meeting direction (price ≥0; status enum; currency default `USD`; unique category slug from label; model upload creates mesh configs and default placement; upload size limits; texture thumbnails; asset list paging after full metadata read; fixed print area and variantId fallback; static product IDs skip product-setup; storage provider defaults and bucket required in production; no auth on writes; Product Setup read-only aggregate with sub-resource writes) are not yet in a Business Rules Catalogue. Candidate requirements derived from as-built behaviour are deferred to gate G3 after G2; gaps such as authentication on writes, cascade on asset delete, Printful values, nested variants, naming and retirement of built-in products need decisions first.

## 3. Decisions

Mirrored from the [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md); the register wins if they differ.

| ID | Decision | Status | Date | Source |
|---|---|---|---|---|
| D-003 | Store assets as files with a `metadata.json` each, on S3 or local disk - retrospective | Proposed | 2026-11-29 | [ADRUNI-003](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-003%20-%20File-Based%20Asset%20Storage%20With%20JSON%20Metadata.md) |

> [!NOTE]
> Meeting directions on Product Setup naming, aggregate-GET shape, separate placement, nested variants and GLB extension mapping are recorded in section 2 and as open questions where unfinished. They are not new Decision Register rows; no Agreed decision was logged for those items.

## 4. Open Questions

Topic questions from the [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md), plus placeholders for missing as-is scenario combinations and gaps raised by the catalogue meetings. Register items keep their register IDs.

| ID | Question | Directed to | Priority | Status | Answer or notes |
|---|---|---|---|---|---|
| Q-011 | Who uses the mesh setup and placement panels in the designer: customers or staff? | Project owner | Blocking | Open | Shared with 3D Garment Designer: panels live in `/designer` but change catalogue setup data; this topic owns the setup data; designer topic owns design-time use. Source: AVUNI-001 |
| Q-004 | Which operations are for customers, which for administrators and which public, and who are the administrators? | Project owner | Blocking | Open | Shared with Account and Authentication; required before catalogue and asset write routes can be protected (I-002, A-003) |
| Q-002 | Which storage provider and bucket does production use, and where are they set if not in the deployment templates? | Main developer | Blocking for next release | Open | Platform Operations owns the environment answer; blocks catalogue asset use on release (R-005, ISUNI-005) |
| Q-042 | Which product statuses (`draft`, `active`, `archived`) may appear in the designer catalogue, and who may change status? | Project owner | Blocking | Open | API filters by `status`; designer filter behaviour not evidenced as a business rule |
| Q-043 | How should the three built-in frontend products (`default-body`, `skater-dress`, `all-seasons`) relate to API products: permanent fallback, migration target, or retire? | Project owner | Blocking | Open | `STATIC_PRODUCT_IDS` skip product-setup API; legacy `products.json` path |
| Q-044 | What must happen when `categoryId`, `modelId`, `thumbnailId` or `defaultMaterialId` point to a missing category or asset? | TBD | Blocking | Open | IDs are strings without referential checks (ISUNI-001 §5.3; AVUNI-004) |
| Q-045 | After a model, material or texture is deleted from storage, must related MongoDB products, mesh configurations and placements be removed, archived or left? | Project owner | Blocking | Open | Delete removes files only (ISUNI-005; AVUNI-004) |
| Q-046 | What does `Product.thumbnailId` identify (texture, image asset, or other), and is it required for designer listing? | TBD | Non-blocking | Open | Required on the Product model; meaning not shown in code (AVUNI-004) |
| Q-047 | Must material map files always be PNG named `maps/<map>.png` for product setup, or must product setup honour the uploaded extension? | TBD | Non-blocking | Open | Product setup builds `.png` paths; uploads keep their own extension (ISUNI-005 §7) |
| Q-048 | Until administration screens exist, through which channel (API tools, scripts, other) may staff create and change catalogue and assets? | Project owner | Blocking | Open | API only as built; depends on Q-004 |
| Q-049 | Are print area dimensions and Printful `variantId` part of product setup for this topic, or solely Order Fulfilment? | Project owner | Non-blocking | Open | As-built Product Setup returns fixed 4500×6000 at 300 dpi and `PRINTFUL_VARIANT_ID` fallback (I-016); shared with BAUNI-006 / Q-017; architect and code treat `variantId` as a Product Setup field pending ownership (MTG-2026.02.03; ISUNI-001 §5.5) |
| Q-078 | Is the official business name of the aggregate concept and API **Product Setup** (preferred in the architect session) or **Product Configuration**? | Project owner | Blocking | Open | MTG-2026.02.03 executive summary still lists the final official name as open; glossary currently uses Product setup |
| Q-079 | When a client uploads a GLB with MIME `application/octet-stream`, must storage keep extension `.glb` rather than `.bin`, and is that the required business rule for all model uploads? | Main developer | Blocking | Open | Flagged for fix in MTG-2026.02.03; confirmation against baseline `68e6d73` and any residual mismatch is A-010 |
| Q-080 | Must Universale product variants exist as a nested sub-resource under the Product API (as directed in MTG-2026.02.03), and how do those variants relate to the Printful `variantId` returned by Product Setup? | Project owner | Blocking | Open | Directed nested variants under Product; as-built lists Printful variants under `/api/printful/...` and Product Setup uses a placeholder (I-016; Q-049; BAUNI-006) |

## 5. Action Points

Mirrored from the [Action Register](../UNI%20-%2000%20Registers/Action%20Register.md) where they affect this topic, plus meeting-driven follow-up.

| ID | Action | Owner | Due | Status |
|---|---|---|---|---|
| A-002 | Check CSAUNI-001 and AVUNI-005 against the live environments and answer Q-001, Q-002, Q-003 and Q-009 | TBD | TBD | Open |
| A-003 | Verify tokens and roles on every write, administrator, order and AI route once Q-004 is answered | TBD | TBD | Open |
| A-010 | Confirm whether model-upload MIME-to-extension mapping at the analysis baseline stores GLB as `.glb` (not `.bin`), and correct residual mismatch if still present | Main developer | TBD | Open |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| MTG-2026.02.03-Architect-Catalogue | Architect - Catalogue Orders and Ops | [2026.02.03 - Architect - Catalogue Orders and Ops](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Catalogue%20Orders%20and%20Ops.md) |
| MTG-2026.02.07-Backend-Auth | Backend - Auth AI and Catalogue | [2026.02.07 - Backend - Auth AI and Catalogue](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Backend%20-%20Auth%20AI%20and%20Catalogue.md) |
| MTG-2026.02.07-Front-End-AI | Front End - AI Catalogue Orders | [2026.02.07 - Front End - AI Catalogue Orders](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20AI%20Catalogue%20Orders.md) |
| MTG-2026.11.29-Documentation-AI | Documentation - AI Catalogue Orders | [2026.11.29 - Documentation - AI Catalogue Orders](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20AI%20Catalogue%20Orders.md) |
| CODE-universale@68e6d73 | Code baseline `development` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
| CSAUNI-001 | Universale Platform (current-state architecture) | [CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| AVUNI-001 | Application Usage | [AVUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-001%20-%20Application%20Usage.md) |
| AVUNI-004 | Information Structure | [AVUNI-004](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-004%20-%20Information%20Structure.md) |
| ISUNI-001 | Universale Backend REST API | [ISUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) |
| ISUNI-005 | Asset Storage Layout | [ISUNI-005](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md) |
| ADRUNI-003 | File-Based Asset Storage With JSON Metadata | [ADRUNI-003](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-003%20-%20File-Based%20Asset%20Storage%20With%20JSON%20Metadata.md) |
| DR-UNI | Decision Register (D-003) | [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md) |
| OQR-UNI | Open Questions Register (Q-011, Q-004, Q-002) | [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md) |
| AR-UNI | Action Register (A-002, A-003) | [Action Register](../UNI%20-%2000%20Registers/Action%20Register.md) |
| RAID-UNI | RAID Log (topic items) | [RAID Log](../UNI%20-%2000%20Registers/RAID%20Log.md) |
| TOP-UNI | Topic Map | [Topic Map](../../UNI%20-%2000%20Project/Topic%20Map.md) |
| STK-UNI | Stakeholders | [Stakeholders](../../UNI%20-%2000%20Project/Stakeholders.md) |
| GLO-UNI | Glossary | [Glossary](../../UNI%20-%2000%20Project/Glossary.md) |

Primary code paths (read-only evidence): `universale-backend/src/routes/product.routes.ts`, `categories.routes.ts`, `asset.routes.ts`, `product-setup.routes.ts`, `mesh-configuration.routes.ts`, `model-placement.routes.ts`, `placements.routes.ts`; `controllers/product.controller.ts`, `categories.controller.ts`, `model.controller.ts`, `material.controller.ts`, `texture.controller.ts`, `product-setup.controller.ts`, `mesh-configuration.controller.ts`, `model-placement.controller.ts`; `models/Product.ts`, `Category.ts`, `MeshConfiguration.ts`, `ModelPlacement.ts`; `services/storage.service.ts`; `universale-frontend/src/features/3d-editor/hooks/useProductSetup.ts`, `components/organisms/MeshSetupPanel/`, `PlacementPanel/`, `product/ProductCatalog/`, `data/products.json`.
