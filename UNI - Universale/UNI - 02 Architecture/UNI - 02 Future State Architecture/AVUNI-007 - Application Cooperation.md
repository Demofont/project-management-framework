---
id: "AVUNI-007"
title: "Application Cooperation"
type: architecture-view
status: Draft
viewpoint: "Application Cooperation"
state: "Future"
version: "0.1"
owner: "TBD"
last_updated: "2026-11-30"
sources: ["FSAUNI-001", "CSAUNI-001", "AVUNI-002", "BRUNI-001", "BRUNI-002", "BRUNI-004", "BRUNI-007"]
related: ["FSAUNI-001", "AVUNI-006", "ISUNI-001", "ISUNI-002", "ISUNI-003", "ISUNI-004", "ISUNI-005"]
---

# AVUNI-007 - Application Cooperation

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-30 | AI (Senior System Architect) | Initial future-state cooperation view for FSAUNI-001 | FSAUNI-001, AVUNI-002 |

## 1. Purpose

| Item | Value |
|---|---|
| **Viewpoint** | Application Cooperation (ArchiMate 3.2) |
| **Question** | Which applications exchange what with which in the target Universale landscape? |
| **Audience** | Enterprise, application and domain architects; developers |
| **Scope** | Target integrations INT-01 to INT-11 of FSAUNI-001 section 4; future state |

## 2. Diagram

Application Cooperation view - Universale platform target.

```mermaid
flowchart LR
    subgraph browser["Customer Browser (Location)"]
        frontend["Universale Web Frontend<br>(Application Component · changed)"]
        local[("Editor State and Tokens<br>(Data Object)")]
    end
    subgraph aws["AWS eu-west-3 (Location)"]
        api(("Universale REST API<br>(Application Interface · changed)"))
        backend["Universale Backend API<br>(Application Component · changed)"]
        cognito["AWS Cognito User Pool<br>(Application Component)"]
        files[("Asset Files and Metadata<br>(Data Object · changed)")]
        secrets["Approved Secret Store<br>(Application Component · new)"]
        monitor["Monitoring and Alerting<br>(Application Component · new)"]
    end
    subgraph atlas["MongoDB Atlas (Location)"]
        docs[("Catalogue, 3D Setup and Subscriptions<br>(Data Object)")]
    end
    subgraph external["Suppliers and Approved Hosts (Location)"]
        apiframe["APIFrame<br>(Application Component)"]
        printful["Printful<br>(Application Component)"]
        hosts["Allow-Listed Image Hosts<br>(Application Component · changed)"]
    end
    subgraph delivery["Delivery (Location)"]
        pipeline["GitHub Actions Pipeline<br>(Application Component · changed)"]
    end

    backend -->|"composed of"| api
    api -->|"serves"| frontend
    frontend -.->|"writes"| local
    frontend -.->|"flow: catalogue, setup, asset, AI, subscription and account requests with auth on protected routes (INT-01, INT-02 · changed)"| backend
    backend -.->|"flow: sign-up, sign-in, confirmation, password reset, user attributes (INT-03)"| cognito
    backend -.->|"reads and writes (INT-04)"| docs
    backend -.->|"reads and writes (INT-05)"| files
    frontend -.->|"reads (INT-06)"| files
    backend -.->|"flow: prompts and task status when authorised (INT-07 · changed)"| apiframe
    hosts -.->|"flow: images from allow-listed hosts only (INT-08 · changed)"| backend
    backend -.->|"flow: product, variant, file and order requests when authorised (INT-09 · changed)"| printful
    secrets -->|"serves"| backend
    secrets -->|"serves"| pipeline
    pipeline -.->|"flow: credentials and config references (INT-10 · new)"| secrets
    monitor -.->|"flow: unavailability signals (INT-11 · new)"| backend
```

## 3. Elements

| Element | ArchiMate type | Layer | Description | Owner |
|---|---|---|---|---|
| Universale Web Frontend | Application Component | Application | React SPA; single primary designer; protected screens once Q-004 answered | TBD |
| Editor State and Tokens | Data Object | Application | Browser `localStorage` for editor state and tokens; residual risk I-015 until closed | - |
| Universale REST API | Application Interface | Application | [ISUNI-001](../UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md); protected routes refuse anonymous writers | TBD |
| Universale Backend API | Application Component | Application | Express service with auth, allow-list import, DB-aware health, per-client rate limits | TBD |
| AWS Cognito User Pool | Application Component | Application | [ISUNI-002](../UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md) | TBD |
| Asset Files and Metadata | Data Object | Application | S3 or local layout; [ISUNI-005](../UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md); no Terraform state | TBD |
| Catalogue, 3D Setup and Subscriptions | Data Object | Application | MongoDB collections; subscriber list not anonymously readable | TBD |
| Approved Secret Store | Application Component | Application | Holds platform credentials; tooling `[TBC]` (BRUNI-007 NFR-09) | TBD |
| Monitoring and Alerting | Application Component | Application | Detects site/API unavailability; tooling `[TBC]` | TBD |
| APIFrame | Application Component | Application | [ISUNI-004](../UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md) | Supplier |
| Printful | Application Component | Application | [ISUNI-003](../UNI%20-%2004%20Solution%20Design/ISUNI-003%20-%20Printful%20API.md) | Supplier |
| Allow-Listed Image Hosts | Application Component | Application | Only hosts on the import allow-list (BRUNI-004 FR-12) | - |
| GitHub Actions Pipeline | Application Component | Application | Deploy and infrastructure apply using secrets from the store | TBD |

## 4. Relationships

| From | Relationship | To | Description | Data or protocol |
|---|---|---|---|---|
| Universale Web Frontend | Flow | Universale Backend API | INT-01, INT-02; auth on protected routes once Q-004 answered | REST, JSON over HTTPS |
| Universale Backend API | Flow | AWS Cognito User Pool | INT-03 | AWS SDK |
| Universale Backend API | Access | Catalogue, 3D Setup and Subscriptions | INT-04 | MongoDB driver (Mongoose) |
| Universale Backend API | Access | Asset Files and Metadata | INT-05 | AWS SDK for S3 or file system |
| Universale Web Frontend | Access | Asset Files and Metadata | INT-06 | HTTPS GET pre-signed or `/storage` |
| Universale Backend API | Flow | APIFrame | INT-07; authorised callers | REST, JSON over HTTPS |
| Allow-Listed Image Hosts | Flow | Universale Backend API | INT-08; non-allow-listed hosts refused | HTTP GET |
| Universale Backend API | Flow | Printful | INT-09; authorised callers; no customer checkout UI | REST, JSON over HTTPS |
| Approved Secret Store | Serving | Backend API and Pipeline | INT-10 | Store-specific `[TBC]` |
| Monitoring and Alerting | Flow | Backend API / site | INT-11; probes health including database | HTTPS `[TBC]` |

## 5. Notes and Assumptions

- Compared with [AVUNI-002](../UNI%20-%2001%20Current%20State%20Architecture/AVUNI-002%20-%20Application%20Cooperation.md): unrestricted Image Hosts are replaced by Allow-Listed Image Hosts; secret store and monitoring are new; protected flows require auth once Q-004 is answered.
- Subscriber create (INT-01 subscribe path) remains available to visitors; subscriber list access does not (BRUNI-001 NFR-04).
- Token storage in `localStorage` (I-015) is unchanged until an accepted alternative is recorded; it is not resolved by this view.
- Exact secret-store and monitoring products are `[TBC]`; elements stay until tooling is chosen in an ADR or operations decision.

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| FSAUNI-001 | Universale Platform | [FSAUNI-001](FSAUNI-001%20-%20Universale%20Platform.md) |
| AVUNI-002 | Application Cooperation (current) | [AVUNI-002](../UNI%20-%2001%20Current%20State%20Architecture/AVUNI-002%20-%20Application%20Cooperation.md) |
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
