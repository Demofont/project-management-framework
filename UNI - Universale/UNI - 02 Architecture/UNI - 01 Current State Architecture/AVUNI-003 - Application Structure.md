---
id: "AVUNI-003"
title: "Application Structure"
type: architecture-view
status: Draft
viewpoint: "Application Structure"
state: "Current"
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ISUNI-001"]
---

# AVUNI-003 - Application Structure

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the codebase | CSAUNI-001, CODE-universale@68e6d73 |

## 1. Purpose

| Item | Value |
|---|---|
| **Viewpoint** | Application Structure (ArchiMate 3.2) |
| **Question** | What are the Universale Web Frontend and the Universale Backend API made of? |
| **Audience** | Developers, application architects |
| **Scope** | Wired-up modules of `universale-frontend/src` and `universale-backend/src` at `development` `68e6d73`; current state |

## 2. Diagram

Application Structure view - Universale Web Frontend and Universale Backend API.

```mermaid
flowchart LR
    subgraph fe["Universale Web Frontend (Application Component)"]
        pages["Pages and Router<br>(Application Component)"]
        authf["Auth Feature<br>(Application Component)"]
        editor["3D Editor Feature<br>(Application Component)"]
        hero["Product Catalogue Hero<br>(Application Component)"]
        store["Redux Store<br>(Application Component)"]
        authc["Auth API Client<br>(Application Component)"]
        edc["Editor API Client<br>(Application Component)"]
        builtin[("Built-in Catalogue<br>(Data Object)")]
        state[("Editor State and Tokens<br>(Data Object)")]
    end
    subgraph be["Universale Backend API (Application Component)"]
        rest(("REST API under /api<br>(Application Interface)"))
        docs(("API Documentation at /api-docs<br>(Application Interface)"))
        subgraph modules["Route Modules (Grouping)"]
            acct["Account Module<br>(Application Component)"]
            assets["Asset Module<br>(Application Component)"]
            cat["Catalogue Module<br>(Application Component)"]
            setup["3D Setup Module<br>(Application Component)"]
            ai["AI Generation Module<br>(Application Component)"]
            pf["Printful Module<br>(Application Component)"]
            sub["Subscription Module<br>(Application Component)"]
        end
        storage["Storage Service<br>(Application Component)"]
        analyser["Model Analyser<br>(Application Component)"]
        mongo[("Mongoose Models<br>(Data Object)")]
    end

    pages -->|"aggregates"| authf
    pages -->|"aggregates"| editor
    pages -->|"aggregates"| hero
    store -->|"serves"| authf
    store -->|"serves"| editor
    store -.->|"writes"| state
    editor -.->|"reads"| builtin
    authc -->|"serves"| authf
    edc -->|"serves"| editor
    rest -->|"serves"| authc
    rest -->|"serves"| edc
    rest ---|"routes to"| modules
    storage -->|"serves"| assets
    storage -->|"serves"| setup
    analyser -->|"serves"| assets
    cat -.->|"reads and writes"| mongo
    setup -.->|"reads and writes"| mongo
    sub -.->|"reads and writes"| mongo
```

## 3. Elements

| Element | ArchiMate type | Layer | Description | Owner |
|---|---|---|---|---|
| Pages and Router | Application Component | Application | `src/App.tsx`, `src/pages/`: Home, Auth, designer, 3d-editor, Cart, Profile, NotFound; `/admin` placeholder | TBD |
| Auth Feature | Application Component | Application | `src/features/auth`: forms, `AuthGuard` (no route requires sign-in) | TBD |
| 3D Editor Feature | Application Component | Application | `src/features/3d-editor`: three.js scene, panels for products, materials, placement and mesh setup, image generation | TBD |
| Product Catalogue Hero | Application Component | Application | `src/features/product-catalog`: 3D garment on the landing page | TBD |
| Redux Store | Application Component | Application | `src/store`: slices `editor3d` (saved to `localStorage`), `product`, `auth` | TBD |
| Auth API Client | Application Component | Application | `src/services/auth.service.ts` and `src/utils/auth.utils.ts` with `fetch`, base address `REACT_APP_API_URL` or `/api`; `src/services/api.ts` with axios, base `/api`, for the alpha sign-up form | TBD |
| Editor API Client | Application Component | Application | `src/features/3d-editor/services/api/` with `fetch`; base address `/api`; 10-second retry window | TBD |
| Built-in Catalogue | Data Object | Application | `src/data/products.json` and `categories.json`: three products and three categories with model files under `public/models/` | TBD |
| Editor State and Tokens | Data Object | Application | Browser `localStorage` | - |
| REST API under /api | Application Interface | Application | [ISUNI-001](../UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md); plus `GET /health` | TBD |
| API Documentation at /api-docs | Application Interface | Application | Swagger UI for the OpenAPI definition inside `server.ts` | TBD |
| Account Module | Application Component | Application | `auth.routes.ts`, `auth.controller.ts`, `cognito.service.ts` | TBD |
| Asset Module | Application Component | Application | `asset.routes.ts`; model, material and texture controllers; uploads through multer | TBD |
| Catalogue Module | Application Component | Application | Product and category routes and controllers | TBD |
| 3D Setup Module | Application Component | Application | Model placement, placements, mesh configuration and product setup routes and controllers | TBD |
| AI Generation Module | Application Component | Application | `apiframe.routes.ts`, `apiframe.controller.ts`, `apiframe.service.ts` | TBD |
| Printful Module | Application Component | Application | `routes/printful.ts`, `controllers/printful.ts`, `services/printful.ts` | TBD |
| Subscription Module | Application Component | Application | `routes/subscribe.ts`, `Subscription` model | TBD |
| Storage Service | Application Component | Application | `storage.service.ts`: local disk or S3 provider | TBD |
| Model Analyser | Application Component | Application | `model-analyzer.service.ts`: reads meshes and bounding box from GLB and glTF files with glTF Transform | TBD |
| Mongoose Models | Data Object | Application | `Category`, `Product`, `MeshConfiguration`, `ModelPlacement`, `Subscription` | TBD |

## 4. Relationships

| From | Relationship | To | Description | Data or protocol |
|---|---|---|---|---|
| Pages and Router | Aggregation | Auth Feature, 3D Editor Feature, Product Catalogue Hero | Pages render the features | - |
| Redux Store | Serving | Auth Feature, 3D Editor Feature | Shared state | - |
| Redux Store | Access (write) | Editor State and Tokens | Editor state on every change; tokens written by the auth utilities | `localStorage` |
| Auth API Client, Editor API Client | Serving | Auth Feature, 3D Editor Feature | HTTP calls | `fetch`, axios |
| REST API under /api | Serving | Auth API Client, Editor API Client | All backend calls | REST, JSON |
| REST API under /api | Association (routes to) | Route Modules | Express routers mounted in `server.ts` | - |
| Storage Service | Serving | Asset Module, 3D Setup Module | Files and `metadata.json` | S3 or file system |
| Model Analyser | Serving | Asset Module | Mesh list on model upload | - |
| Catalogue, 3D Setup, Subscription modules | Access (read and write) | Mongoose Models | MongoDB documents | Mongoose |

## 5. Notes and Assumptions

- The Account, AI Generation and Printful modules call Cognito, APIFrame and Printful; those links are in [AVUNI-002](AVUNI-002%20-%20Application%20Cooperation.md).
- All requests pass Helmet (most protections switched off, "handled by Nginx"), CORS for one origin, a 50 MB body limit and a rate limit of 100 requests per 15 minutes per address. No module checks authentication (I-002).
- In development the backend also serves the local storage folder at `/storage` (`storage.middleware.ts`).
- Not shown because nothing uses them (I-012): the middleware `auth.middleware.ts`, `validation.ts`, `validate-request.ts` and `cache.ts` (Redis), with the `logger.ts` utility only `cache.ts` imports; `email.service.ts`; the models `Asset`, `PrintfulOrder` and `PrintfulProduct`; the empty folder `services/storage/`.

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-frontend/src/`, `universale-backend/src/` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
