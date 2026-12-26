---
id: "AVUNI-001"
title: "Application Usage"
type: architecture-view
status: Draft
viewpoint: "Application Usage"
state: "Current"
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: []
---

# AVUNI-001 - Application Usage

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the codebase | CSAUNI-001, CODE-universale@68e6d73 |

## 1. Purpose

| Item | Value |
|---|---|
| **Viewpoint** | Application Usage (ArchiMate 3.2) |
| **Question** | Which users and processes rely on which parts of the Universale platform? |
| **Audience** | Product owner, business analysts, architects |
| **Scope** | Processes with screens in the frontend at `development` `68e6d73`; current state |

## 2. Diagram

Application Usage view - Universale platform.

```mermaid
flowchart TB
    subgraph business["Business"]
        visitor["Visitor<br>(Business Role)"]
        user["Registered User<br>(Business Role)"]
        subgraph processes["Platform Processes (Grouping)"]
            subscribe("Sign Up for Alpha Testing<br>(Business Process)")
            account("Register and Sign In<br>(Business Process)")
            design("Design a Garment<br>(Business Process)")
            generate("Generate AI Textures<br>(Business Process)")
            setup("Set Up a Product<br>(Business Process)")
        end
    end
    subgraph application["Application"]
        frontend["Universale Web Frontend<br>(Application Component)"]
        ui(("Web Screens<br>(Application Interface)"))
        subService(["Subscription<br>(Application Service)"])
        accService(["Account<br>(Application Service)"])
        catService(["Catalogue and Product Setup<br>(Application Service)"])
        assetService(["Asset Delivery<br>(Application Service)"])
        aiService(["AI Image Generation<br>(Application Service)"])
        backend["Universale Backend API<br>(Application Component)"]
    end

    user -->|"specializes"| visitor
    visitor -->|"assigned to"| processes
    frontend -->|"composed of"| ui
    ui -->|"serves"| processes
    subService -->|"serves"| subscribe
    accService -->|"serves"| account
    catService -->|"serves"| design
    catService -->|"serves"| setup
    assetService -->|"serves"| design
    aiService -->|"serves"| generate
    backend -.->|"realizes"| subService
    backend -.->|"realizes"| accService
    backend -.->|"realizes"| catService
    backend -.->|"realizes"| assetService
    backend -.->|"realizes"| aiService
```

## 3. Elements

| Element | ArchiMate type | Layer | Description | Owner |
|---|---|---|---|---|
| Visitor | Business Role | Business | Anyone opening the site; every screen and route is open to them | - |
| Registered User | Business Role | Business | Visitor with a Cognito account and the role `user`; sees a profile menu | - |
| Sign Up for Alpha Testing | Business Process | Business | Leave email, first and last name for alpha testing or the newsletter | TBD |
| Register and Sign In | Business Process | Business | Create an account and sign in | TBD |
| Design a Garment | Business Process | Business | Choose a product, select meshes, apply materials and textures, adjust lights | TBD |
| Generate AI Textures | Business Process | Business | Create seamless textures from a text prompt | TBD |
| Set Up a Product | Business Process | Business | Label meshes, set default materials and the model's placement; who does this is open (Q-011) | TBD |
| Universale Web Frontend | Application Component | Application | React single-page application | TBD |
| Web Screens | Application Interface | Application | Landing page, `/auth`, `/designer`, `/3d-editor` | TBD |
| Subscription | Application Service | Application | `POST /api/subscribe` | TBD |
| Account | Application Service | Application | `/api/auth/*` in front of Cognito | TBD |
| Catalogue and Product Setup | Application Service | Application | Categories, products, product setup, mesh configurations, model placement | TBD |
| Asset Delivery | Application Service | Application | Model, material and texture files and their metadata | TBD |
| AI Image Generation | Application Service | Application | APIFrame tasks and texture import | TBD |
| Universale Backend API | Application Component | Application | Node.js REST API | TBD |

## 4. Relationships

| From | Relationship | To | Description | Data or protocol |
|---|---|---|---|---|
| Registered User | Specialization | Visitor | A registered user can do everything a visitor can | - |
| Visitor | Assignment | Platform Processes | No process requires sign-in (`requireAuth={false}` on every route) | - |
| Web Screens | Serving | Platform Processes | The screens of each process | HTTPS |
| Subscription | Serving | Sign Up for Alpha Testing | Stores the sign-up | REST, JSON |
| Account | Serving | Register and Sign In | Sign-up and sign-in through Cognito | REST, JSON |
| Catalogue and Product Setup | Serving | Design a Garment, Set Up a Product | Loads and saves the 3D setup of a product | REST, JSON |
| Asset Delivery | Serving | Design a Garment | Delivers 3D files and maps | HTTPS, pre-signed links |
| AI Image Generation | Serving | Generate AI Textures | Submits prompts, polls, imports images | REST, JSON |
| Universale Backend API | Realization | All application services | Routes in `universale-backend/src/server.ts` | - |

## 5. Notes and Assumptions

- Roles come from the Cognito attribute `custom:role` (`user` or `admin`). The role `admin` only shows a menu link to `/admin`, which is a "Coming Soon" page; no administrator process exists in the screens.
- Catalogue and asset management (products, categories, models, materials, texture upload) and Printful ordering exist only as API routes, with no screen and no authentication (I-002). They are not processes in this view; who is meant to use them is open (Q-004, Q-005).
- Cart and profile pages are placeholders without behaviour.

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-frontend/src/App.tsx`, `universale-backend/src/server.ts` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
