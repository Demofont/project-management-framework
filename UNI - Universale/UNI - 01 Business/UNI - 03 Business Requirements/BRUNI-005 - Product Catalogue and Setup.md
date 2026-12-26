---
id: "BRUNI-005"
title: "Product Catalogue and Setup"
type: business-requirements
status: Draft
version: "0.4"
owner: "TBD"
approvers: ["TBD", "TBD", "TBD"]
increment: "[TBC]"
last_updated: "2026-11-30"
sources: ["BAUNI-005", "ISUNI-005", "CODE-universale@68e6d73"]
related: ["ISUNI-001", "ADRUNI-003", "D-003", "I-002", "I-010", "I-016", "R-005", "Q-011", "Q-004", "Q-002", "Q-042", "Q-043", "Q-044", "Q-045", "Q-046", "Q-047", "Q-048", "Q-049", "Q-078", "Q-079", "Q-080", "A-002", "A-003", "A-010"]
---

# BRUNI-005 - Product Catalogue and Setup

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial draft from BAUNI-005 candidate requirements; G2 not ready accepted | BAUNI-005, ISUNI-005, CODE-universale@68e6d73 |
| 0.2 | 2026-11-30 | AI (Senior Business Analyst) | Rebuilt to match TPL-BR: single 3.1 Acceptance Criteria, one Data Requirements table, five-column FR and NFR tables; Open Items aligned to BAUNI-005 including Q-078 to Q-080 and A-010 | BAUNI-005, ISUNI-005, CODE-universale@68e6d73 |
| 0.3 | 2026-11-30 | AI (Senior Business Analyst) | Align to TPL-BR sections 1–5; remove Acceptance Criteria, Data Requirements and Open Items | same sources |
| 0.4 | 2026-11-30 | AI (Senior Business Analyst) | Strict TPL-BR alignment: remove non-template prose (increment notes, section preambles, acceptance-criteria/section-6 leftovers, post-traceability notes) | same sources |

### Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business process owner | TBD | Open | - |
| Operations | TBD | Open | - |
| Product Owner | TBD | Open | - |

## 1. Purpose

This specification states the business requirements for Product Catalogue and Setup: how categories and sellable products are maintained, how 3D model, material and texture assets are uploaded and listed, how mesh labels, default materials and model placement are configured, and how the designer obtains a product-setup aggregate for preview. Requirements are derived from as-built behaviour documented in BAUNI-005 at `CODE-universale@68e6d73`. They are not yet approved. Actors for catalogue writes and mesh/placement panels remain open (Q-004, Q-011). Official naming of the aggregate (Product Setup versus Product Configuration), GLB versus `.bin` upload mapping, and nested product variants versus Printful `variantId` remain open (Q-078, Q-079, Q-080).

## 2. Scope

| In scope | Out of scope (and where it goes) |
|---|---|
| Category and product create, read, update, delete | Printful catalogue browse and order creation (Order Fulfilment) |
| Model, material and texture asset upload, list, update, delete | AI prompt submission and Midjourney generation (AI Texture Generation) |
| Mesh configuration label and default material; model placement | Visitor material painting and lighting in the designer (3D Garment Designer) |
| Product-setup read for API products; built-in static product load path | Authentication mechanism design (Account and Authentication); FR-15 depends on Q-004 |
| Asset storage layout with `metadata.json` on local disk or S3 (D-003) | Live environment inventory and production branch cutover (Platform Operations; I-010, R-005, Q-002) |
| Pagination, upload type and size boundaries for catalogue and assets | Payment, cart, checkout |

## 3. Functional Requirements

| ID | Title | Actor or System | Behaviour and Rationale | Priority |
|---|---|---|---|---|
| FR-01 | Category management | As a caller | The platform shall allow a caller to create, read, update and delete a product category when a label is supplied on create, deriving a unique slug from that label, so that products can be grouped for browsing. Source: BAUNI-005; S-01..S-03; BRC-04 | Must |
| FR-02 | Product management | As a caller | The platform shall allow a caller to create, read, update and delete a product when name, price at least 0, categoryId, modelId and thumbnailId are supplied, with status one of `draft`, `active` or `archived` and currency defaulting to `USD` when omitted, so that sellable garments exist for the designer. Source: BAUNI-005; S-04..S-07; BRC-01..BRC-03 | Must |
| FR-03 | Product listing | As a caller | The platform shall list products with optional filters for status and categoryId, sortable by created date or price ascending or descending, returning a page of results with pagination metadata, so that catalogues can be browsed in pages. Source: BAUNI-005; S-05 | Must |
| FR-04 | Model upload | As a caller | The platform shall accept upload of a GLB or glTF model file into asset storage and analyse its meshes when the file type and size are within allowed limits, so that 3D garments can be offered. Source: BAUNI-005; S-08; S-09 | Must |
| FR-05 | Setup after model upload | As the platform | When a model upload succeeds, the platform shall create one mesh configuration per analysed mesh and create a model placement for that model when none already exists, so that the product is usable without a separate setup step. Source: BAUNI-005; S-08; BRC-05 | Must |
| FR-06 | Material management | As a caller | The platform shall allow create, read, update and delete of material assets, accepting up to 17 named map fields on create or update, so that meshes can use default materials. Source: BAUNI-005; S-10 | Must |
| FR-07 | Texture upload | As a caller | The platform shall accept upload of PNG, JPEG or WebP texture files and store the original plus 1024 and 256 pixel thumbnails with metadata, so that textures are available for design. Source: BAUNI-005; S-11; BRC-07 | Must |
| FR-08 | Asset listing | As a caller | The platform shall list assets of each type (model, material, texture) with page and limit, building the page after reading stored metadata, with default limit 10 and maximum limit 100, so that assets can be selected in pages. Source: BAUNI-005; S-11; BRC-08; ISUNI-005 | Should |
| FR-09 | Mesh configuration update | As a caller | The platform shall allow update of a mesh configuration label and defaultMaterialId for a mesh of a model when the configuration exists, so that product setup presents the correct materials. Source: BAUNI-005; S-13 | Must |
| FR-10 | Model placement | As a caller | The platform shall allow create, read, update and delete of model placement with position, rotation and scale (each x, y, z) for a modelId, so that the garment appears correctly in the designer. Source: BAUNI-005; S-14 | Must |
| FR-11 | Product-setup read | As the platform | The platform shall provide a product-setup read that returns product identity, model URL and placement, and meshes with labels, materials, maps and print area when the product exists, so that the designer can load an API product. Source: BAUNI-005; S-16 | Must |
| FR-12 | Unknown product setup | As the platform | The platform shall refuse product-setup when the product id does not identify a stored product, so that the designer receives a clear not-found outcome. Source: BAUNI-005; S-17 | Must |
| FR-13 | Built-in product load | As the designer | The designer shall load a product from the frontend built-in catalogue without calling product-setup when the product id is one of `default-body`, `skater-dress` or `all-seasons`, so that the three legacy products continue to work. Source: BAUNI-005; S-15; BRC-11; Q-043 | Should |
| FR-14 | Asset storage layout | As the platform | Asset storage shall use the folder layout `<type>/<id>/` with `original` file and `metadata.json` (and type-specific maps or thumbnails) on local disk or S3 according to configuration, so that uploads and product setup share one storage contract. Source: BAUNI-005; D-003; ISUNI-005; ADRUNI-003 | Must |
| FR-15 | Authorised catalogue writes | As an authorised administrator [TBC] | The platform shall allow create, update and delete of categories, products, assets, mesh configurations and placements only for callers authorised under the Account and Authentication model once Q-004 is answered, so that anonymous visitors cannot alter the catalogue. Source: BAUNI-005; S-22; I-002; Q-004; A-003 | Must (optional until Q-004) |

## 4. Non-Functional Requirements

| ID | Category | Requirement | Measure or acceptance | Priority |
|---|---|---|---|---|
| NFR-01 | Audit trail | Catalogue and asset create, update and delete milestones shall be attributable once FR-15 applies | Each successful write is associated with the authorised caller identity defined after Q-004; until then audit identity remains [TBC] | Should |
| NFR-02 | Archiving and retention | Retention of deleted assets, products and setup records shall be defined | Retention period and cascade rules agreed; today delete removes asset files only and leaves MongoDB references (Q-045) | Must (policy [TBC]) |
| NFR-03 | Configurability | Storage provider and bucket shall be selectable by configuration without code change | `STORAGE_PROVIDER` and bucket env vars control local vs S3; production start fails without bucket when S3 is selected (R-005, Q-002) | Must |
| NFR-04 | Privacy and security | Catalogue and asset write operations shall not be anonymously available once Q-004 is answered | FR-15 measure; as-built open writes are an accepted exception until then (I-002) | Must (optional until Q-004) |
| NFR-05 | Performance and volumes | Product and asset lists shall honour pagination defaults and asset list maximum | Default limit 10; asset list limit at most 100; per-file upload 50 MB; at most 25 files per request | Must |
| NFR-06 | Availability | Asset storage shall be configured before production use of catalogue features on the development baseline | Backend does not start in production without required S3 settings when S3 is selected; `main` branch gap tracked as I-010 | Must |
| NFR-07 | Monitoring and reporting | Catalogue size and asset counts shall be reportable | Volumes and reporting measures [TBC]; local development observed 2 models, 6 materials, 30 textures | Could |
| NFR-08 | Accessibility | Administration or staff UI for catalogue management | No admin UI as built; channel open (Q-048); accessibility measures [TBC] when UI exists | Won't (this increment) until UI agreed |

## 5. Traceability

| Requirement | Source | Document | Design | Test | Story |
|---|---|---|---|---|---|
| FR-01 | S-01..S-03; BRC-04 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-02 | S-04..S-07; BRC-01..BRC-03 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-03 | S-05 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-04 | S-08; S-09; Q-079 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-05 | S-08; BRC-05 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-06 | S-10 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-07 | S-11; BRC-07 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-08 | S-11; BRC-08; ISUNI-005 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-09 | S-13 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-10 | S-14 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-11 | S-16; Q-078 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-12 | S-17 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-13 | S-15; BRC-11; Q-043 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| FR-14 | D-003; ISUNI-005; ADRUNI-003 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md); [ISUNI-005](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md) | - | - | - |
| FR-15 | Q-004; I-002; S-22; A-003 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
| NFR-01..NFR-08 | BAUNI-005; ISUNI-005; Q-004; Q-002; Q-045; Q-048 | [BAUNI-005](../UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | - | - | - |
