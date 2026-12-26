---
id: "ISUNI-001"
title: "Universale Backend REST API"
type: interface-specification
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ISUNI-002", "ISUNI-003", "ISUNI-004", "ISUNI-005"]
---

# ISUNI-001 - Universale Backend REST API

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the routes and controllers | CSAUNI-001, CODE-universale@68e6d73 |

> [!CAUTION]
> No operation checks authentication or a role. Every write, delete, administrator and order operation below can be called by anyone who can reach the API (I-002).

## 1. Purpose

The REST API through which the Universale Web Frontend reads and changes the catalogue, the 3D setup of products and the assets, signs users in, stores alpha-test sign-ups, generates AI textures and reaches Printful. It is implemented in `universale-backend/src/server.ts` and `universale-backend/src/routes/`; this specification describes the implementation, not the OpenAPI definition (section 4.10).

## 2. Interface Overview

| Item | Value |
|---|---|
| **Provider** | Universale Backend API |
| **Consumer** | Universale Web Frontend; anyone on the internet, as the API is public |
| **Pattern** | Synchronous API |
| **Protocol** | REST with JSON over HTTPS; `multipart/form-data` for uploads. TLS ends at the load balancer; the backend itself speaks HTTP on port 5001 |
| **Frequency and volume** | On user action; volumes [TBC] (Q-015) |
| **Authentication** | None enforced. Account operations return Cognito tokens; only `GET /api/auth/user` reads a Bearer access token, to look the user up |

## 3. Sequence

Request path from the browser to the backend and the database.

```mermaid
sequenceDiagram
    participant FE as Universale Web Frontend
    participant ALB as Load balancer
    participant NG as Nginx on the frontend server
    participant BE as Universale Backend API
    participant DB as MongoDB Atlas
    FE->>ALB: HTTPS request to the site host, path /api/...
    ALB->>NG: HTTP 80
    NG->>BE: HTTP 5001 to the backend public address
    BE->>BE: Helmet, CORS, rate limit, JSON parser
    BE->>DB: Query
    DB-->>BE: Documents
    BE-->>FE: JSON response
```

Account requests take the other path, straight to the `api.` host on the load balancer, which forwards them to port 5001 (CSAUNI-001 INT-02).

## 4. Operations or Messages

### 4.1 Health and Documentation

| Operation | Method and path, or topic | Description |
|---|---|---|
| Health | `GET /health` | Returns `status: healthy` and a timestamp; does not check the database |
| API documentation | `GET /api-docs` | Swagger UI for the OpenAPI definition in `server.ts` |
| Local files | `GET /storage/...` | Asset files from local disk; only when the storage provider is local |

### 4.2 Accounts - `/api/auth`

| Operation | Method and path, or topic | Description |
|---|---|---|
| Service health | `GET /api/auth/health` | Reports whether the Cognito settings are present |
| Sign up | `POST /api/auth/signup` | Creates a Cognito user, then signs in; see section 5.1 |
| Confirm sign-up | `POST /api/auth/confirm-signup` | Confirms with the emailed code |
| Sign in | `POST /api/auth/signin` | User-password flow; returns tokens or a challenge |
| Answer a challenge | `POST /api/auth/respond-challenge` | E.g. a new password required |
| Forgot password | `POST /api/auth/forgot-password` | Sends a reset code |
| Reset password | `POST /api/auth/confirm-forgot-password` | Sets a new password with the code |
| Resend code | `POST /api/auth/resend-confirmation` | Resends the confirmation code |
| Current user | `GET /api/auth/user` | Bearer access token; Cognito `GetUser` |
| Verify token | `POST /api/auth/verify` | Token in the body; checked with Cognito `GetUser`, not by verifying the JWT |
| Get a user | `GET /api/auth/admin/user/{username}` | Administrator operation without any check |
| List users | `GET /api/auth/admin/users` | Administrator operation without any check; returns Cognito users |

### 4.3 Subscriptions - `/api/subscribe`

| Operation | Method and path, or topic | Description |
|---|---|---|
| Subscribe | `POST /api/subscribe` | Stores an alpha-test or newsletter sign-up; see section 5.2 |
| List subscribers | `GET /api/subscribe` | Returns every subscription with personal data, without any check (I-003) |

### 4.4 Catalogue - `/api/categories`, `/api/products`

| Operation | Method and path, or topic | Description |
|---|---|---|
| List categories | `GET /api/categories` | Filters `parentId`, `includeEmpty` |
| Get, create, update, delete a category | `GET`, `POST`, `PUT`, `DELETE /api/categories[/{id}]` | Slug generated from the label |
| List products | `GET /api/products` | Filters `status`, `categoryId`; `sort` `createdAt_asc`, `createdAt_desc`, `price_asc`, `price_desc`; `page`, `limit` (default 10) |
| Get, create, update, delete a product | `GET`, `POST`, `PUT`, `DELETE /api/products[/{id}]` | See section 5.3 |

### 4.5 Assets - `/api/assets`

| Operation | Method and path, or topic | Description |
|---|---|---|
| Upload a model | `POST /api/assets/models` | Field `model`, GLB or glTF; analyses meshes and creates mesh configurations and a model placement |
| List, get, replace, delete models | `GET`, `PUT` (field `file`), `DELETE /api/assets/models[/{id}]` | Delete removes the files only (AVUNI-004) |
| Create a material | `POST /api/assets/materials` | Up to 17 map fields: `diffuse`, `ao`, `light`, `emissiveMap`, `normal`, `bump`, `displacement`, `roughnessMap`, `metalnessMap`, `alpha`, `clearcoatNormal`, `clearcoatRoughnessMap`, `sheenColorMap`, `sheenRoughnessMap`, `iridescenceThickness`, `specularIntensityMap`, `specularColorMap` |
| List, get, update, delete materials | `GET`, `PUT` (field `file`), `DELETE /api/assets/materials[/{id}]` | Update also changes properties |
| Upload a texture | `POST /api/assets/textures` | Field `file`, PNG, JPEG or WebP; thumbnails of 1024 and 256 pixels |
| Import textures from links | `POST /api/assets/textures/import` | Body `links`: list of URLs or of `url` and `name`; the server downloads each (I-014) |
| List, get, update, delete textures | `GET`, `PUT`, `DELETE /api/assets/textures[/{id}]` | Asset lists take `page` and `limit` (default 10, at most 100) |

### 4.6 3D Setup - `/api/models`, `/api/placements`, `/api/mesh-configurations`

| Operation | Method and path, or topic | Description |
|---|---|---|
| Placement of a model | `GET`, `POST`, `PUT`, `PATCH`, `DELETE /api/models/{modelId}/placement` | Position, rotation and scale; see section 5.4 |
| List placements | `GET /api/placements` | Filter `modelId`; `page`, `limit` |
| List mesh configurations | `GET /api/mesh-configurations` | Filters `modelId`, `label`, `name`, `defaultMaterialId`; `page`, `limit` |
| Get, create, replace, change, delete a mesh configuration | `GET`, `POST`, `PUT`, `PATCH`, `DELETE /api/mesh-configurations[/{id}]` | Label and default material per mesh |

### 4.7 Product Setup - `/api/product-setup`

| Operation | Method and path, or topic | Description |
|---|---|---|
| Product setup | `GET /api/product-setup/{productId}` | Product, model link and placement, meshes with material, maps and print area; see section 5.5 |

### 4.8 AI Generation - `/api/apiframe`

| Operation | Method and path, or topic | Description |
|---|---|---|
| Submit a prompt | `POST /api/apiframe/imagine` | Passed on to APIFrame ([ISUNI-004](ISUNI-004%20-%20APIFrame%20Midjourney%20API.md)) |
| Task status | `POST /api/apiframe/fetch` | Passed on to APIFrame |

### 4.9 Printful - `/api/printful`

| Operation | Method and path, or topic | Description |
|---|---|---|
| Printful catalogue | `GET /api/printful/products` | Query passed on |
| Product variants | `GET /api/printful/products/{productId}/variants` | Reads the Printful store product |
| Create an order | `POST /api/printful/orders` | Body passed on unchanged to Printful ([ISUNI-003](ISUNI-003%20-%20Printful%20API.md)) |
| Get an order | `GET /api/printful/orders/{orderId}` | - |
| Upload a print file | `POST /api/printful/files` | Passed on to Printful |

### 4.10 Differences from the OpenAPI Definition

The OpenAPI definition in `server.ts` is a separate hand-written text. Differences found; a full comparison has not been made [TBC]:

| Operation | OpenAPI says | Implementation |
|---|---|---|
| `POST /api/auth/signup` | `firstName`, `lastName` | `given_name`, `family_name` |
| `POST /api/subscribe` | `name` | `firstName`, `lastName` |

The frontend also calls account operations that do not exist: `/api/auth/logout`, `/api/auth/refresh`, `GET` and `PUT /api/auth/profile`, `/api/auth/reset-password` (the backend has `confirm-forgot-password`), `/api/auth/confirm` (the backend has `confirm-signup`), and `PUT` and `DELETE /api/auth/admin/user/{email}` (I-005).

## 5. Data Structure

### 5.1 Sign-Up Request and Response

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `username` | string | Yes | Cognito user name | - |
| `password` | string | Yes | Password | Cognito password policy [TBC] (Q-003) |
| `email` | string | Yes | Email address | Cognito attribute `email` |
| `given_name`, `family_name` | string | No | First and last name | Cognito attributes |
| Response `user` | object | - | `id`, `email`, `firstName`, `lastName`, `role` always `user`, `isEmailVerified` always `true` | Set by the backend, not read from Cognito (I-005) |
| Response `tokens` | object | - | `accessToken`, `idToken`, `refreshToken`, `expiresIn` | From Cognito |

### 5.2 Subscription

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `email` | string | Yes | Email address | Format checked; stored in lower case; unique, else 409 |
| `firstName`, `lastName` | string | Yes | Name | Trimmed |
| `alphaTesting`, `newsletter` | boolean | No | What the visitor signs up for | Default `false` |

### 5.3 Product

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `name`, `description` | string | Name yes | Display text | Trimmed |
| `categoryId` | string | Yes | Category | Not checked against categories |
| `price` | number | Yes | Price | At least 0 |
| `currency` | string | Yes | Currency | Default `USD` |
| `modelId`, `thumbnailId` | string | Yes | Model asset and thumbnail | Not checked against storage |
| `status` | string | No | Lifecycle | `draft` (default), `active`, `archived` |

List responses have `data` and `pagination` with `total`, `page`, `limit`, `pages`.

### 5.4 Model Placement

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `placementId` | string | Yes | Placement key | Unique, 1 to 100 characters |
| `modelId` | string | Yes | Model asset | From the path |
| `position`, `rotation`, `scale` | object | Yes | `x`, `y`, `z` each | Numbers |

### 5.5 Product Setup Response

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `product` | object | Yes | `id`, `name`, `variantId` | `variantId` falls back to the text `PRINTFUL_VARIANT_ID` (I-016) |
| `model` | object | Yes | `url`, `position`, `rotation`, `scale` as three numbers | From storage and model placement |
| `meshes[]` | list | Yes | `name` (as in the GLB file), `label`, `material` with `id`, `name`, `maps`, `properties` | From mesh configurations and material metadata |
| `meshes[].printArea` | object | Yes | `widthPx` 4500, `heightPx` 6000, `dpi` 300 | Fixed in the code (I-016) |

## 6. Error Handling

| Code | Condition | Behaviour | Retry |
|---|---|---|---|
| 400 | Missing or invalid field, invalid JSON, wrong file type, upload limits exceeded | `error` or `message` text | No |
| 404 | Unknown ID | `error` text | No |
| 409 | Email or user already exists | `message` text | No |
| 429 | More than 100 requests in 15 minutes from one address - behind the proxies, from all visitors together (I-017) | Rate-limit message | After the window |
| 500 | Any other error, including database errors | `error` text; some routes add error details | Frontend editor client retries within 10 seconds |
| 503 | APIFrame not configured | `error` text | No |

Error bodies are not uniform: some routes return `error`, others `success: false` with `message`.

## 7. Non-Functional Requirements

No requirements are agreed; these are the limits in the code.

| Requirement | Approach |
|---|---|
| Request size | JSON and form bodies up to 50 MB; uploads up to 50 MB per file, 10 MB per field, 25 files |
| Rate | 100 requests per 15 minutes per address, all routes including `/health`. Express does not trust the proxy and Nginx sends no forwarded address, so behind Nginx and the load balancer the limit most likely counts all visitors together (I-017) |
| Origins | CORS for `FRONTEND_URL`, default `https://theuniversale.com` |
| Paging | `page` and `limit`, default 10; asset lists at most 100, paged in memory after reading all metadata (ISUNI-005); no maximum on the other lists |
| Availability | One instance; keeps running without the database (I-009) |
| Security | No authentication (I-002); Helmet protections mostly off; request bodies with personal data written to the log (I-003) |

## 8. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-backend/src/server.ts`, `routes/`, `controllers/`, `models/` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
