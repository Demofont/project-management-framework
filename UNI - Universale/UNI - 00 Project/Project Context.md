---
id: "CTX-UNI"
title: "Project Context"
type: project-context
status: Draft
version: "0.2"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73"]
related: ["PRF-UNI", "CSAUNI-001"]
---

# CTX-UNI - Project Context

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Created from the reverse engineering of the Universale codebase | CODE-universale@68e6d73 |
| 0.2 | 2026-11-29 | AI (Delivery Lead) | Project folder renamed to `UNI - Universale` | Q-013 |

> [!IMPORTANT]
> Everything here comes from the code. It shows what the system does, not why or for whom. Goals, owners and the state of the live environments are open until a person confirms them, see the [Open Questions Register](../UNI%20-%2001%20Business/UNI%20-%2000%20Registers/Open%20Questions%20Register.md).

## 1. Goal

The landing page (`universale-frontend/src/pages/Home/index.tsx`) describes the product as a "wide e-commerce market with 3D customizable products":

| Promise on the landing page | What the code has today |
|---|---|
| Advanced Customization - customisation tools and Generative AI | 3D designer with materials, textures and AI texture generation |
| Photorealistic 3D Preview - rotate, zoom, inspect | three.js scene in the 3D designer |
| Premium Materials - high-quality, sustainable materials | Material library with physically based maps |
| Sustainable Production - on-demand production | Printful API client; no checkout or order screen yet |

The landing page's "How It Works" has three steps: design and preview in 3D, place the order, receive the product made on demand. The code covers the first step; ordering has an API but no screens (section 5).

## 2. Scope of This Documentation

| In scope | Out of scope |
|---|---|
| Universale web frontend, backend API and their data | Business model, pricing, marketing and brand |
| Infrastructure as code, deployment scripts and CI/CD in the repository | The live state of the AWS account, MongoDB Atlas, Cognito and the suppliers (Q-001, Q-003, Q-009) |
| External services the code calls: AWS Cognito, MongoDB Atlas, Amazon S3, Printful, APIFrame | Earlier documents outside the code (section 7) |

## 3. Code Baseline

| Item | Value |
|---|---|
| Repository | `theUniversale/universale` on GitHub; local copy in `UNI - Universale/Universale/` |
| Baseline | Branch `development`, commit `68e6d73` of 2026-02-07, cited as `CODE-universale@68e6d73` |
| Working copy | One uncommitted styling change in `MainPanel.tsx` (icon sizes); the `docs/` folder deleted in the working copy - not material |
| History | 397 commits on `development` from 2025-03-29 to 2026-02-07: 390 by one contributor and 7 by a second (see [Stakeholders](Stakeholders.md)); 404 commits across all branches |
| Size | 739 tracked files: `universale-frontend/`, `universale-backend/`, `terraform/`, `ansible/`, `.github/` |

| Branch | Last commit | Notes |
|---|---|---|
| `development` | 2026-02-07 | Baseline; the integration branch |
| `main` | 2025-08-29 | Deployed to production by the pipeline; 42 commits behind `development` |
| `origin/acceptance`, `origin/testing` | 2025-07-22 | Environments declared in Terraform; not used by the pipeline |
| `refactored-architecture`, one `cursor/` branch | - | Work branches |

> [!WARNING]
> `main` differs from the baseline. On `main` the backend has no categories, model placement, mesh configuration, product setup or APIFrame routes, and its asset storage is a placeholder that stores nothing (`universale-backend/src/services/storage/storage.service.ts` on `main`). If production runs `main`, the 3D designer cannot load or save assets there (Q-001).

## 4. Systems

| System | Kind | Details |
|---|---|---|
| Universale Web Frontend | Own application | React single-page application - [CSAUNI-001](../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) section 4 |
| Universale Backend API | Own application | Node.js and Express REST API - [ISUNI-001](../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) |
| AWS Cognito | Identity provider | User accounts and sign-in - [ISUNI-002](../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md) |
| MongoDB Atlas | Managed database | Catalogue, 3D setup and subscribers - [ADRUNI-001](../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-001%20-%20MongoDB%20Atlas%20as%20Operational%20Database.md) |
| Amazon S3 or local disk | File storage | 3D models, materials, textures - [ISUNI-005](../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md) |
| Printful | Supplier | Print-on-demand products and orders - [ISUNI-003](../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-003%20-%20Printful%20API.md) |
| APIFrame | Supplier | Midjourney image generation for textures - [ISUNI-004](../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md) |
| AWS eu-west-3 (Paris) | Hosting | VPC, EC2, load balancer, certificates, DNS, S3, IAM - [AVUNI-005](../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-005%20-%20Implementation%20and%20Deployment.md) |
| GitHub and GitHub Actions | Delivery | Source code, CI/CD pipeline |

## 5. Capabilities as Built

| Capability | Screens | Backend | State in the code |
|---|---|---|---|
| Alpha-test and newsletter sign-up | Landing page form | `POST /api/subscribe` | Works |
| Account registration and sign-in | `/auth` | `/api/auth/signup`, `/api/auth/signin` | Works; logout, token refresh, profile, email confirmation and password reset call endpoints that do not exist (I-005) |
| 3D garment design: category, product, mesh selection, materials, lighting | `/designer`; a second editor at `/3d-editor`, last changed 2025-09-12 | Categories, products, product setup, assets | Works |
| AI texture generation | Designer, material catalogue panel | `/api/apiframe`, texture import | Works |
| Product setup: mesh labels, default materials, model placement | Designer, mesh setup and placement panels - open to every visitor | Mesh configurations, model placement | Works; intended users unknown (Q-011) |
| Catalogue and asset management | None | Products, categories, models, materials, textures | API only, without authentication (I-002) |
| Cart, checkout, orders, profile | `/cart`, `/profile` placeholders | Printful product and order proxy | Not built; no payment code (Q-005) |
| Administration | `/admin` "Coming Soon" | Cognito user list | Not built |

## 6. Environments

| Environment | Declared in | Domain | Deployed from | Live state |
|---|---|---|---|---|
| Production | Terraform, pipeline | `theuniversale.com`, `api.theuniversale.com` | `main` | [TBC] (Q-001) |
| Development | Terraform, pipeline | `dev.theuniversale.com` | Pipeline trigger `develop`; the branch is named `development` (I-006) | [TBC] (Q-001) |
| Testing, Acceptance | Terraform variables, frontend environment action | `test-api.`, `acc-api.theuniversale.com` | Not deployed by the pipeline | [TBC] (Q-001) |
| Local | `.env` files, local `storage/` folder | Frontend development server; backend on `localhost:5001` | Working copy | Developer machine |

## 7. Existing Documentation

These sources were read as claims, not as evidence; where they disagree with the code, the code is documented and the gap is recorded (I-011, Q-007, Q-008).

| Source | Notes |
|---|---|
| `README.md` in the repository | Describes PostgreSQL, Redis, WebSocket, Docker, Kubernetes and an admin dashboard - none are in the code |
| `.github/README.md` | Describes workflows that do not exist |
| OpenAPI definition in `universale-backend/src/server.ts` | Field names differ from the implementation for sign-up and subscription ([ISUNI-001](../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md)) |
| `docs/` in git, deleted in the working copy; the folder `UniversaleApplication` at the root of the Obsidian vault, outside this workspace | Earlier documents with the same files; not migrated (Q-008) |

## 8. Increments

None defined. The next step is an as-is business analysis per topic in the [Topic Map](Topic%20Map.md) by the Senior Business Analyst.
