---
id: "AVUNI-002"
title: "Application Cooperation"
type: architecture-view
status: Draft
viewpoint: "Application Cooperation"
state: "Current"
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ISUNI-001", "ISUNI-002", "ISUNI-003", "ISUNI-004", "ISUNI-005"]
---

# AVUNI-002 - Application Cooperation

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the codebase | CSAUNI-001, CODE-universale@68e6d73 |

## 1. Purpose

| Item | Value |
|---|---|
| **Viewpoint** | Application Cooperation (ArchiMate 3.2) |
| **Question** | Which applications and services exchange what with which? |
| **Audience** | Architects, developers, operations |
| **Scope** | All integrations INT-01 to INT-09 of CSAUNI-001 section 5; current state |

## 2. Diagram

Application Cooperation view - Universale platform.

```mermaid
flowchart LR
    subgraph browser["Customer Browser (Location)"]
        frontend["Universale Web Frontend<br>(Application Component)"]
        local[("Editor State and Tokens<br>(Data Object)")]
    end
    subgraph aws["AWS eu-west-3 (Location)"]
        api(("Universale REST API<br>(Application Interface)"))
        backend["Universale Backend API<br>(Application Component)"]
        cognito["AWS Cognito User Pool<br>(Application Component)"]
        files[("Asset Files and Metadata<br>(Data Object)")]
    end
    subgraph atlas["MongoDB Atlas (Location)"]
        docs[("Catalogue, 3D Setup and Subscriptions<br>(Data Object)")]
    end
    subgraph external["Suppliers and the Internet (Location)"]
        apiframe["APIFrame<br>(Application Component)"]
        printful["Printful<br>(Application Component)"]
        hosts["Image Hosts<br>(Application Component)"]
    end

    backend -->|"composed of"| api
    api -->|"serves"| frontend
    frontend -.->|"writes"| local
    frontend -.->|"flow: catalogue, setup, asset, AI, subscription and account requests (INT-01, INT-02)"| backend
    backend -.->|"flow: sign-up, sign-in, password reset, user lists (INT-03)"| cognito
    backend -.->|"reads and writes (INT-04)"| docs
    backend -.->|"reads and writes (INT-05)"| files
    frontend -.->|"reads (INT-06)"| files
    backend -.->|"flow: prompts and task status (INT-07)"| apiframe
    hosts -.->|"flow: images to import (INT-08)"| backend
    backend -.->|"flow: product, variant and order requests (INT-09)"| printful
```

## 3. Elements

| Element | ArchiMate type | Layer | Description | Owner |
|---|---|---|---|---|
| Universale Web Frontend | Application Component | Application | React single-page application in the customer's browser | TBD |
| Editor State and Tokens | Data Object | Application | `localStorage` keys `editor3d_state`, `universale_access_token`, `universale_refresh_token` | - |
| Universale REST API | Application Interface | Application | [ISUNI-001](../UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) | TBD |
| Universale Backend API | Application Component | Application | Node.js and Express service | TBD |
| AWS Cognito User Pool | Application Component | Application | [ISUNI-002](../UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md); created by hand | TBD |
| Asset Files and Metadata | Data Object | Application | S3 bucket in production, local disk in development; [ISUNI-005](../UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md) | TBD |
| Catalogue, 3D Setup and Subscriptions | Data Object | Application | MongoDB collections; [AVUNI-004](AVUNI-004%20-%20Information%20Structure.md) | TBD |
| APIFrame | Application Component | Application | [ISUNI-004](../UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md) | Supplier |
| Printful | Application Component | Application | [ISUNI-003](../UNI%20-%2004%20Solution%20Design/ISUNI-003%20-%20Printful%20API.md) | Supplier |
| Image Hosts | Application Component | Application | Any web server whose image links are sent to the texture import, in practice the links APIFrame returns | - |

## 4. Relationships

| From | Relationship | To | Description | Data or protocol |
|---|---|---|---|---|
| Universale Web Frontend | Flow | Universale Backend API | INT-01 through Nginx `/api`; INT-02 to the build-time API address | REST, JSON over HTTPS |
| Universale Backend API | Flow | AWS Cognito User Pool | INT-03 | AWS SDK, user-password flow with secret hash |
| Universale Backend API | Access | Catalogue, 3D Setup and Subscriptions | INT-04 | MongoDB driver (Mongoose), TLS [TBC] |
| Universale Backend API | Access | Asset Files and Metadata | INT-05 | AWS SDK for S3 or file system |
| Universale Web Frontend | Access | Asset Files and Metadata | INT-06; pre-signed links valid for one hour, or the backend's `/storage` path in development | HTTPS GET |
| Universale Backend API | Flow | APIFrame | INT-07; 60-second timeout | REST, JSON over HTTPS |
| Image Hosts | Flow | Universale Backend API | INT-08; any `http` or `https` link, 30-second timeout | HTTP GET |
| Universale Backend API | Flow | Printful | INT-09; no screen calls it | REST, JSON over HTTPS |

## 5. Notes and Assumptions

- The connection string decides whether the MongoDB link uses TLS; the `mongodb+srv` scheme in the configuration normally implies it [TBC] (Q-009).
- When the database is unreachable at start, the backend keeps running without it and its health check still reports healthy (I-009).
- The `PrintfulOrder` and `PrintfulProduct` models exist but nothing stores Printful data locally (I-012).

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-backend/src/services/`, `universale-frontend/src/features/3d-editor/config/api.config.ts` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
