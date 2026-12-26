---
id: "AVUNI-006"
title: "Layered"
type: architecture-view
status: Draft
viewpoint: "Layered"
state: "Future"
version: "0.1"
owner: "TBD"
last_updated: "2026-11-30"
sources: ["FSAUNI-001", "CSAUNI-001", "BRUNI-002", "BRUNI-003", "BRUNI-007", "ADRUNI-004"]
related: ["FSAUNI-001", "AVUNI-007"]
---

# AVUNI-006 - Layered

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-30 | AI (Senior System Architect) | Initial future-state overview for FSAUNI-001 | FSAUNI-001, CSAUNI-001 |

## 1. Purpose

| Item | Value |
|---|---|
| **Viewpoint** | Layered (ArchiMate 3.2) |
| **Question** | What is the whole target picture for Universale, from business roles and processes to applications and hosting? |
| **Audience** | Architects; project owner; Product Owner |
| **Scope** | Target state proposed in FSAUNI-001; commerce buy journey excluded until Q-005; hosting remains remediated EC2 per ADRUNI-004 (Proposed) |

## 2. Diagram

Layered view - Universale platform target.

```mermaid
flowchart TB
    subgraph business["Business"]
        visitor["Visitor<br>(Business Role)"]
        user["Registered User<br>(Business Role)"]
        admin["Administrator<br>(Business Role · new)"]
        ops["Operations<br>(Business Role · changed)"]
        subscribe("Sign Up for Alpha Testing<br>(Business Process)")
        account("Register and Sign In<br>(Business Process · changed)")
        design("Design a Garment<br>(Business Process · changed)")
        generate("Generate AI Textures<br>(Business Process · changed)")
        setup("Set Up a Product<br>(Business Process · changed)")
        operate("Deploy and Operate Platform<br>(Business Process · changed)")
    end
    subgraph application["Application"]
        frontend["Universale Web Frontend<br>(Application Component · changed)"]
        backend["Universale Backend API<br>(Application Component · changed)"]
        cognito["AWS Cognito User Pool<br>(Application Component)"]
        printful["Printful<br>(Application Component)"]
        apiframe["APIFrame<br>(Application Component)"]
        api(("Universale REST API<br>(Application Interface · changed)"))
        designSvc(["Garment Design<br>(Application Service)"])
        aiSvc(["AI Texture Generation<br>(Application Service · changed)"])
        catSvc(["Catalogue and Product Setup<br>(Application Service · changed)"])
        authSvc(["Account<br>(Application Service · changed)"])
        subSvc(["Subscription<br>(Application Service · changed)"])
        orderSvc(["Printful Fulfilment Proxy<br>(Application Service · changed)"])
        docs[("Catalogue, Setup and Subscriptions<br>(Data Object)")]
        files[("Asset Files and Metadata<br>(Data Object · changed)")]
    end
    subgraph technology["Technology"]
        alb["Application Load Balancer<br>(Node)"]
        feNode["Frontend EC2 with Nginx<br>(Node · changed)"]
        beNode["Backend EC2 with Node.js<br>(Node · changed)"]
        s3(["S3 Assets Bucket<br>(Technology Service · changed)")]
        secrets(["Approved Secret Store<br>(Technology Service · new)"])
        monitor(["Monitoring and Alerting<br>(Technology Service · new)"])
        atlas["MongoDB Atlas Cluster<br>(Node)"]
        pipeline["GitHub Actions Pipeline<br>(Node · changed)"]
    end

    admin -->|"specializes"| user
    user -->|"specializes"| visitor
    visitor -->|"assigned to"| subscribe
    visitor -->|"assigned to"| account
    visitor -->|"assigned to"| design
    visitor -->|"assigned to"| generate
    admin -->|"assigned to"| setup
    ops -->|"assigned to"| operate
    designSvc -->|"serves"| design
    aiSvc -->|"serves"| generate
    catSvc -->|"serves"| setup
    catSvc -->|"serves"| design
    authSvc -->|"serves"| account
    subSvc -->|"serves"| subscribe
    backend -.->|"realizes"| designSvc
    backend -.->|"realizes"| aiSvc
    backend -.->|"realizes"| catSvc
    backend -.->|"realizes"| authSvc
    backend -.->|"realizes"| subSvc
    backend -.->|"realizes"| orderSvc
    printful -->|"serves"| orderSvc
    backend -->|"composed of"| api
    api -->|"serves"| frontend
    frontend -->|"serves"| visitor
    backend -.->|"reads and writes"| docs
    backend -.->|"reads and writes"| files
    cognito -->|"serves"| authSvc
    apiframe -->|"serves"| aiSvc
    alb -->|"serves"| feNode
    alb -->|"serves"| beNode
    feNode -->|"serves"| frontend
    beNode -->|"serves"| backend
    s3 -->|"serves"| backend
    secrets -->|"serves"| pipeline
    secrets -->|"serves"| beNode
    monitor -->|"serves"| ops
    atlas -->|"serves"| backend
    pipeline -->|"serves"| operate
```

## 3. Elements

| Element | ArchiMate type | Layer | Description | Owner |
|---|---|---|---|---|
| Visitor | Business Role | Business | Opens the site; may design and subscribe without sign-in subject to Q-034 | - |
| Registered User | Business Role | Business | Cognito-backed account; uses signed-in session | TBD |
| Administrator | Business Role | Business | Authorised for catalogue and product-setup writes once Q-004 / Q-011 answered | TBD |
| Operations | Business Role | Business | Deploys, restarts, rolls back and responds to alerts | TBD |
| Sign Up for Alpha Testing | Business Process | Business | Landing-page subscription create path | TBD |
| Register and Sign In | Business Process | Business | Account lifecycle per BRUNI-002 Must/Should | TBD |
| Design a Garment | Business Process | Business | Single primary designer; no staff setup panels for visitors | TBD |
| Generate AI Textures | Business Process | Business | Prompt to tiled textures via APIFrame | TBD |
| Set Up a Product | Business Process | Business | Mesh labels, defaults and placement for authorised actors only | TBD |
| Deploy and Operate Platform | Business Process | Business | Pipeline deploy, health, rollback and monitoring | TBD |
| Universale Web Frontend | Application Component | Application | React SPA; single primary designer | TBD |
| Universale Backend API | Application Component | Application | Express REST API with enforced auth on protected routes once agreed | TBD |
| Universale REST API | Application Interface | Application | [ISUNI-001](../UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) | TBD |
| AWS Cognito User Pool | Application Component | Application | [ISUNI-002](../UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md) | TBD |
| Printful | Application Component | Application | [ISUNI-003](../UNI%20-%2004%20Solution%20Design/ISUNI-003%20-%20Printful%20API.md) | Supplier |
| APIFrame | Application Component | Application | [ISUNI-004](../UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md) | Supplier |
| Catalogue, Setup and Subscriptions | Data Object | Application | MongoDB Atlas collections | TBD |
| Asset Files and Metadata | Data Object | Application | S3 or local layout per [ISUNI-005](../UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md); state no longer co-located with Terraform state | TBD |
| Application Load Balancer | Node | Technology | HTTPS entry | TBD |
| Frontend EC2 with Nginx | Node | Technology | Serves SPA; restricted admin access | TBD |
| Backend EC2 with Node.js | Node | Technology | Runs API; not publicly exposed beyond LB path | TBD |
| S3 Assets Bucket | Technology Service | Technology | Asset store only | TBD |
| Approved Secret Store | Technology Service | Technology | Credentials; tooling `[TBC]` | TBD |
| Monitoring and Alerting | Technology Service | Technology | Unavailability detection; tooling `[TBC]` | TBD |
| MongoDB Atlas Cluster | Node | Technology | Operational database | TBD |
| GitHub Actions Pipeline | Node | Technology | Build, test, reviewed apply, deploy | TBD |

## 4. Relationships

| From | Relationship | To | Description | Data or protocol |
|---|---|---|---|---|
| Administrator | Specialization | Registered User | Admin is a Cognito user with elevated role once Q-004 answered | - |
| Registered User | Specialization | Visitor | Signed-in visitor | - |
| Application services | Serving | Business processes | Each service supports its process as labelled | - |
| Backend API | Realization | Application services | Express implements the services | REST |
| Backend API | Composition | Universale REST API | API interface of the backend | HTTPS |
| Universale REST API | Serving | Web Frontend | Browser calls `/api` | REST, JSON |
| Cognito / APIFrame / Printful | Serving | Account / AI / Printful services | External providers | AWS SDK / REST |
| ALB and EC2 nodes | Serving | Frontend and Backend | Hosting path per ADRUNI-004 | HTTPS |
| Secret store | Serving | Pipeline and backend host | Inject credentials without git | `[TBC]` |
| Monitoring | Serving | Operations | Alerts on unavailability | `[TBC]` |

## 5. Notes and Assumptions

- Printful Fulfilment Proxy is realised by the backend and served by Printful, but has no customer "Place Order" business process in this view until Q-005 (BRUNI-006 FR-12).
- Containerisation on ECS Fargate with CloudFront (MTG-2026.07.19) is not shown; it would require a new or superseding ADR before replacing the Technology band.
- Role names for Administrator remain `[TBC]` until Q-004 and Q-011 are answered.

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| FSAUNI-001 | Universale Platform | [FSAUNI-001](FSAUNI-001%20-%20Universale%20Platform.md) |
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
