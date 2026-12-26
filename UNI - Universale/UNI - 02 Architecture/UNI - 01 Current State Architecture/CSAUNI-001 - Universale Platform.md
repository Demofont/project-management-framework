---
id: "CSAUNI-001"
title: "Universale Platform"
type: current-state-architecture
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73"]
related: ["AVUNI-001", "AVUNI-002", "AVUNI-003", "AVUNI-004", "AVUNI-005", "FSAUNI-001", "AVUNI-006", "AVUNI-007", "ISUNI-001", "ISUNI-002", "ISUNI-003", "ISUNI-004", "ISUNI-005", "ADRUNI-001", "ADRUNI-002", "ADRUNI-003", "ADRUNI-004", "ADRUNI-005", "ADRUNI-006", "RBUNI-001"]
---

# CSAUNI-001 - Universale Platform

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the codebase | CODE-universale@68e6d73 |

> [!IMPORTANT]
> Reverse engineered from the code at `development` `68e6d73` ([Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3). It describes what the code does; what runs in each environment is not verified (AS-002, Q-001). Two findings are critical: credentials are committed to the repository (I-001) and no backend route requires authentication (I-002).

## 1. Summary

Universale is a web shop for garments that customers design in a 3D editor. A React single-page application talks to a Node.js REST API, which keeps the catalogue and 3D setup in MongoDB Atlas, stores 3D models, materials and textures as files in Amazon S3, signs users in through AWS Cognito, generates textures with Midjourney through APIFrame and has a client for the Printful print-on-demand API. It runs on two EC2 instances in AWS eu-west-3 behind a load balancer, built with Terraform and deployed with Ansible from GitHub Actions. The main problems are security: committed credentials, an API without authentication and exposed personal data. Checkout and ordering are not built.

## 2. Scope

| In scope | Out of scope |
|---|---|
| Web frontend, backend API, their data and file storage | Business processes outside the platform, e.g. customer service, returns |
| Integrations with Cognito, MongoDB Atlas, S3, Printful and APIFrame | Internal workings of the suppliers |
| Hosting, network, deployment and CI/CD as coded | The live state of the environments (Q-001) |

## 3. Business Context

The code knows three kinds of users: anonymous visitors, signed-in users with the role `user`, and users with the role `admin` in the Cognito attribute `custom:role`. Every screen and every API route is open to anonymous visitors, so roles change only what the menu shows. Details in [AVUNI-001 Application Usage](AVUNI-001%20-%20Application%20Usage.md).

| Process | Actors | Systems involved | Notes |
|---|---|---|---|
| Sign up for alpha testing or the newsletter | Visitor | Web Frontend, Backend API, MongoDB Atlas | Stores email, first and last name (I-003) |
| Register and sign in | Visitor | Web Frontend, Backend API, Cognito | Several account functions call missing endpoints (I-005) |
| Design a garment in 3D | Visitor | Web Frontend, Backend API, MongoDB Atlas, asset storage | No sign-in needed; the design is kept only in the browser |
| Generate AI textures | Visitor | Web Frontend, Backend API, APIFrame, asset storage | No sign-in needed; every request uses APIFrame credit |
| Set up a product for the designer: mesh labels, default materials, placement | Not defined (Q-011) | Web Frontend, Backend API, MongoDB Atlas | Panels in the designer, open to every visitor |
| Manage products, categories and assets | Administrator [TBC] (Q-004) | Backend API, MongoDB Atlas, asset storage | API only; no screens |
| Order a designed garment | Customer [TBC] (Q-005) | Backend API, Printful | Printful client only; no cart, checkout or payment |

## 4. Application Landscape

| Application | Purpose | Owner | Technology | Notes |
|---|---|---|---|---|
| Universale Web Frontend | Landing page, account screens, 3D designer | TBD | React 18, TypeScript, Redux Toolkit, React Router 6, three.js with React Three Fiber, Tailwind CSS, Create React App | Built and served by Nginx on its own EC2 instance; [AVUNI-003](AVUNI-003%20-%20Application%20Structure.md) |
| Universale Backend API | REST API for catalogue, 3D setup, assets, accounts, subscriptions, AI and Printful | TBD | Node.js 18, Express 4, TypeScript, Mongoose 8, AWS SDK 3, glTF Transform, sharp, multer | systemd service on its own EC2 instance, port 5001; [ISUNI-001](../UNI%20-%2004%20Solution%20Design/ISUNI-001%20-%20Universale%20Backend%20REST%20API.md) |
| AWS Cognito user pool | User accounts and tokens | TBD | AWS managed service | Created by hand, not in code (R-004); [ISUNI-002](../UNI%20-%2004%20Solution%20Design/ISUNI-002%20-%20AWS%20Cognito%20User%20Pool.md) |
| MongoDB Atlas | Operational database | TBD | Managed MongoDB | Tier and backups [TBC] (Q-009); [ADRUNI-001](../UNI%20-%2004%20Solution%20Design/ADRUNI-001%20-%20MongoDB%20Atlas%20as%20Operational%20Database.md) |
| Amazon S3 assets bucket | Files of 3D models, materials and textures | TBD | AWS managed service | Local disk in development; also holds the Terraform state (R-002); [ISUNI-005](../UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md) |
| Printful | Print-on-demand products and orders | Supplier | External REST API | [ISUNI-003](../UNI%20-%2004%20Solution%20Design/ISUNI-003%20-%20Printful%20API.md) |
| APIFrame | Midjourney image generation | Supplier | External REST API | [ISUNI-004](../UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md) |
| GitHub Actions pipeline | Infrastructure, build, deployment, checks | TBD | GitHub Actions, Terraform, Ansible, Playwright, Trivy | [AVUNI-005](AVUNI-005%20-%20Implementation%20and%20Deployment.md) |

## 5. Integrations

Details of who exchanges what in [AVUNI-002 Application Cooperation](AVUNI-002%20-%20Application%20Cooperation.md).

| ID | Source | Target | Data | Mechanism | Frequency |
|---|---|---|---|---|---|
| INT-01 | Web Frontend | Backend API | Catalogue, product setup, assets, AI tasks, subscriptions | REST over HTTPS to `/api` on the frontend host, passed on by Nginx to the backend | On user action |
| INT-02 | Web Frontend | Backend API | Account requests | REST over HTTPS to the build-time API address, `api.` host via the load balancer [TBC] | On user action |
| INT-03 | Backend API | Cognito | Sign-up, sign-in, password reset, user lists | AWS SDK, user-password flow with client secret | On request |
| INT-04 | Backend API | MongoDB Atlas | Catalogue, 3D setup, subscribers | MongoDB driver through Mongoose | On request |
| INT-05 | Backend API | Asset storage | Asset files and `metadata.json` | AWS SDK for S3, or local file system | On request |
| INT-06 | Web Frontend | Asset storage | Model, map and texture files | HTTPS GET with pre-signed URLs valid for one hour, or the backend's `/storage` path | On load |
| INT-07 | Backend API | APIFrame | Prompts, task status, image links | REST over HTTPS | On user action; polled every 5 seconds |
| INT-08 | Backend API | Any web host | Images to import as textures | HTTP GET of caller-supplied links (I-014) | On user action |
| INT-09 | Backend API | Printful | Products, variants, orders, print files | REST over HTTPS | On request; no screen calls it |

INT-02 depends on `REACT_APP_API_URL`, set at build time from a pipeline secret. The Terraform user data and the Ansible template set it to `https://api.<domain>` without `/api`, while the backend serves `/api/auth/...` - whether account requests reach the backend in production is [TBC] (I-005).

### 5.1 Load a Product in the Designer

Sequence - load a product in the designer.

```mermaid
sequenceDiagram
    actor V as Visitor
    participant FE as Universale Web Frontend
    participant BE as Universale Backend API
    participant DB as MongoDB Atlas
    participant ST as Asset storage
    V->>FE: Open the designer, choose a category and a product
    FE->>BE: GET /api/categories and GET /api/products
    BE->>DB: Find categories and products
    BE-->>FE: Categories and products
    alt Built-in product from the frontend bundle
        FE->>FE: Load the model file shipped with the frontend
    else Product from the API
        FE->>BE: GET /api/product-setup/productId and GET /api/products/productId
        BE->>DB: Read product, model placement and mesh configurations
        BE->>ST: Read model and material metadata
        BE-->>FE: Product setup with model, mesh and map links
        FE->>ST: GET model and map files
    end
    FE-->>V: 3D preview with meshes and materials
```

### 5.2 Generate AI Textures

Sequence - generate AI textures.

```mermaid
sequenceDiagram
    actor V as Visitor
    participant FE as Universale Web Frontend
    participant BE as Universale Backend API
    participant AF as APIFrame
    participant IH as Image host
    participant ST as Asset storage
    V->>FE: Enter a prompt in the material catalogue
    FE->>BE: POST /api/apiframe/imagine with the prompt and the tile suffix
    BE->>AF: POST /imagine
    AF-->>BE: Task ID
    BE-->>FE: Task ID
    loop Every 5 seconds until finished or failed
        FE->>BE: POST /api/apiframe/fetch with the task ID
        BE->>AF: POST /fetch
        AF-->>BE: Status and, when finished, image links
        BE-->>FE: Status and image links
    end
    FE->>BE: POST /api/assets/textures/import with the image links
    BE->>IH: GET each image
    BE->>ST: Write texture, thumbnails and metadata
    BE-->>FE: Imported textures
    FE->>BE: GET /api/assets/textures
    FE-->>V: New textures, named after the prompt
```

### 5.3 Register and Sign In

Sequence - register and sign in.

```mermaid
sequenceDiagram
    actor V as Visitor
    participant FE as Universale Web Frontend
    participant BE as Universale Backend API
    participant CG as AWS Cognito
    V->>FE: Submit the registration form
    FE->>BE: POST /api/auth/signup
    BE->>CG: SignUp with secret hash
    CG-->>BE: User created
    BE->>CG: InitiateAuth with user and password
    alt Sign-in succeeds
        CG-->>BE: Access, ID and refresh token
        BE-->>FE: 201 with user marked as email-verified, and tokens
        FE->>FE: Store the tokens in localStorage
    else Sign-in not possible, e.g. account unconfirmed [TBC]
        BE-->>FE: 201 registered, please sign in
    end
    V->>FE: Sign in later
    FE->>BE: POST /api/auth/signin
    BE->>CG: InitiateAuth
    CG-->>BE: Tokens or a challenge
    BE-->>FE: Tokens or the challenge to answer
```

### 5.4 Sign Up for Alpha Testing

Sequence - sign up for alpha testing.

```mermaid
sequenceDiagram
    actor V as Visitor
    participant FE as Universale Web Frontend
    participant BE as Universale Backend API
    participant DB as MongoDB Atlas
    V->>FE: Enter email, first and last name, choose alpha testing or newsletter
    FE->>BE: POST /api/subscribe
    BE->>BE: Check required fields and email format, write the request to the log
    BE->>DB: Look up the email, insert the subscription
    alt New email
        BE-->>FE: 201 Created
    else Email already subscribed
        BE-->>FE: 409 Conflict
    end
```

## 6. Data

Entities and relationships in [AVUNI-004 Information Structure](AVUNI-004%20-%20Information%20Structure.md).

| Entity | System of record | Consumers | Notes |
|---|---|---|---|
| Category | MongoDB `categories` | Designer | Three more categories are built into the frontend bundle |
| Product | MongoDB `products` | Designer, product setup | Three built-in products ship with the frontend, including the default one |
| Mesh configuration | MongoDB | Product setup, mesh setup panel | Created automatically when a model is uploaded |
| Model placement | MongoDB | Product setup, placement panel | Created automatically when a model is uploaded |
| Subscription | MongoDB `subscriptions` | No screen; readable by anyone through the API | Personal data: email, first and last name (I-003, Q-006) |
| User account | Cognito | Backend API | Email, given and family name; role attribute [TBC] (Q-003) |
| Model, material, texture, image | Asset storage, one folder and `metadata.json` per asset | Designer, product setup | Not in MongoDB; listing reads the storage ([ISUNI-005](../UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md)) |
| Design in progress | Browser `localStorage` | Designer | Materials per mesh, selected product, lights; not saved on the server |
| Tokens | Browser `localStorage` | Web Frontend | Readable by any script on the page (I-015) |

## 7. Architecture Views

| View | Viewpoint | Document |
|---|---|---|
| Who uses which application | Application Usage | [AVUNI-001](AVUNI-001%20-%20Application%20Usage.md) |
| Which applications exchange what | Application Cooperation | [AVUNI-002](AVUNI-002%20-%20Application%20Cooperation.md) |
| What the frontend and backend are made of | Application Structure | [AVUNI-003](AVUNI-003%20-%20Application%20Structure.md) |
| Which data exist and how they relate | Information Structure | [AVUNI-004](AVUNI-004%20-%20Information%20Structure.md) |
| Where and on what the platform runs | Implementation and Deployment | [AVUNI-005](AVUNI-005%20-%20Implementation%20and%20Deployment.md) |

## 8. Pain Points and Constraints

Every item is defined in the [RAID Log](../../UNI%20-%2001%20Business/UNI%20-%2000%20Registers/RAID%20Log.md); this table points to it.

| ID | Pain point or constraint | Impact | Source |
|---|---|---|---|
| P-01 | Cloud, GitHub, Printful and database credentials committed to the repository (I-001) | Security - anyone with repository access controls the platform | `terraform/main/terraform.tfvars` |
| P-02 | No backend route requires authentication or a role (I-002) | Security - anyone can change the catalogue, delete assets, place Printful orders and list users | `universale-backend/src/server.ts` |
| P-03 | Subscriber list readable without sign-in; personal data written to logs (I-003) | Data protection | `universale-backend/src/routes/subscribe.ts` |
| P-04 | Parts of secrets written to deployment and application logs (I-004) | Security | `ansible/playbooks/deployment/`, `cognito.service.ts` |
| P-05 | Account functions in the frontend call endpoints the backend lacks (I-005) | Users cannot log out, refresh a session, confirm email or reset a password from the screens | `universale-frontend/src/services/auth.service.ts` |
| P-06 | Production deploys `main`, 42 commits behind `development`, with placeholder asset storage (I-010) | Live features unclear; next release fails without storage settings (R-005) | Git branches; `ansible/templates/backend.env.j2` |
| P-07 | Pipeline triggers, documentation and environment names do not match the repository (I-006) | Development environment not deployed by the pipeline | `.github/workflows/main.yml` |
| P-08 | Deployment builds on the servers, always deploys `main` and applies infrastructure without review (I-007) | Outages and unreviewed changes | `.github/workflows/main.yml`, `ansible/playbooks/deployment/` |
| P-09 | SSH and the backend port open to the internet; old TLS policy (I-008) | Security | `terraform/modules/security`, `terraform/modules/alb` |
| P-10 | One instance per tier in one availability zone; no backups or alarms in code; health check ignores the database (I-009) | Availability, recovery | `terraform/modules/`, `server.ts` |
| P-11 | Texture import fetches any link the caller sends (I-014) | Security - requests into the AWS network | `texture.controller.ts` |
| P-12 | Tokens in `localStorage`; permissive content security policy (I-015) | Security | `auth.utils.ts`, `frontend.nginx.conf.j2` |
| P-13 | Products not mapped to Printful variants; print area fixed (I-016) | Ordering cannot work end to end | `product-setup.controller.ts` |
| P-14 | Cognito created by hand; Terraform state in the assets bucket (R-004, R-002) | Rebuild and recovery | `terraform/main/` |
| P-15 | README, pipeline README and OpenAPI definition differ from the code (I-011) | Wrong picture for new team members | `README.md`, `server.ts` |
| P-16 | Unused models, services, middleware, Terraform modules and playbooks (I-012) | Maintenance effort, confusion | Section 8.1 |
| P-17 | Low test coverage; integration tests skipped in the pipeline (I-013) | Regressions found late | Section 8.1 |
| P-18 | Rate limit most likely shared by all visitors behind the proxies: 100 requests per 15 minutes in total (I-017) | Availability - the designer stops working under light load | `server.ts`, `frontend.nginx.conf.j2` |

### 8.1 Build and Test Baseline

| Area | Tests in the code | Line coverage | In the pipeline |
|---|---|---|---|
| Backend | Unit tests for basics, Cognito service, material and product controllers; integration tests for API and Cognito; one end-to-end suite | 19.6 % (161 of 820 lines), report of 2025-08-02 | Lint and unit tests run; integration tests skipped ("infrastructure not ready") |
| Frontend | About 30 test files, mostly authentication; Playwright end-to-end tests | 15.0 % (278 of 1857 lines), report of 2025-08-02 | Lint, unit and integration tests run; Playwright tests in a separate job; performance tests disabled |
| Infrastructure | None | - | `terraform plan` errors are ignored |

Code present but not wired up: the authentication, validation, request-validation and cache middleware; the models `Asset`, `PrintfulOrder` and `PrintfulProduct`; the email service; the Terraform modules `cognito`, `mongodb` and `ec2`; the playbooks `install-mongodb.yml` and `deploy-backend.yml`; the frontend variable `REACT_APP_USE_STATIC_DATA_ONLY`. None appear in the views.

## 9. Traceability

| Document                | Title                                     | Link                                                                           |
| ----------------------- | ----------------------------------------- | ------------------------------------------------------------------------------ |
| CODE-universale@68e6d73 | Universale codebase, branch `development` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
| CTX-UNI                 | Project Context                           | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md)           |
