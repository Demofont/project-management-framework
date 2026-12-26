---
id: "ISUNI-003"
title: "Printful API"
type: interface-specification
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ISUNI-001", "ADRUNI-005"]
---

# ISUNI-003 - Printful API

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the Printful client | CSAUNI-001, CODE-universale@68e6d73 |

> [!WARNING]
> No screen uses this interface and ordering does not work end to end: there is no cart, checkout or payment, and Universale products are not mapped to Printful variants (I-016). Because the API is public, anyone can create orders on the Printful store account through `POST /api/printful/orders` (I-002).

## 1. Purpose

How the Universale Backend API reads Printful's catalogue and the store's products, creates and reads print-on-demand orders and uploads print files ([ADRUNI-005](ADRUNI-005%20-%20Printful%20for%20Print-on-Demand%20Fulfilment.md)). The backend passes requests through to Printful with little or no change.

## 2. Interface Overview

| Item | Value |
|---|---|
| **Provider** | Printful, `https://api.printful.com` (fixed in the code) |
| **Consumer** | Universale Backend API, `universale-backend/src/services/printful.ts` |
| **Pattern** | Synchronous API |
| **Protocol** | REST with JSON over HTTPS; `multipart/form-data` for files |
| **Frequency and volume** | On request; no screen calls it today |
| **Authentication** | Catalogue: none. Store, orders and files: Bearer token `PRINTFUL_API_KEY` from the backend `.env` |

## 3. Sequence

Create an order - as the code allows it today.

```mermaid
sequenceDiagram
    participant C as Any caller
    participant BE as Universale Backend API
    participant PF as Printful
    C->>BE: POST /api/printful/orders with recipient and items
    BE->>PF: POST /orders with the same body and the store token
    PF-->>BE: Order
    BE-->>C: 201 with the Printful order
```

## 4. Operations or Messages

| Operation | Method and path, or topic | Description |
|---|---|---|
| Catalogue | `GET /products` | Printful catalogue; query passed on; without token |
| Store product | `GET /store/products/{id}` | Behind `GET /api/printful/products/{productId}/variants` |
| Create order | `POST /orders` | Body passed on unchanged |
| Get order | `GET /orders/{id}` | - |
| Upload file | `POST /files` | File from `POST /api/printful/files` (field `file`), returns the file URL |

## 5. Data Structure

Order body as typed in the client; Printful defines the full structure.

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `external_id` | string | Yes | Caller's order reference | None |
| `recipient` | object | Yes | `name`, `email`, `phone`, `address1`, `city`, `state_code`, `country_code`, `zip` | None; personal data passes through the backend |
| `items[]` | list | Yes | `variant_id`, `quantity`, `files[]` with `url` and `type` | None; no link to Universale products or designs |

## 6. Error Handling

| Code | Condition | Behaviour | Retry |
|---|---|---|---|
| 400 | `POST /api/printful/files` without a file | Error text | No |
| 500 | Any Printful error, including invalid orders and expired tokens | Generic error text; Printful's reason is only in the log | No |

## 7. Non-Functional Requirements

| Requirement | Approach |
|---|---|
| Timeouts | None set on the HTTP client [TBC] |
| Upload size | Print files held in memory without a size limit on this route |
| Security | Store token on the server only; no authentication in front of the routes (I-002) |
| Data protection | Recipient data is not stored by Universale; the unused `PrintfulOrder` model has fields for it (I-012) |

## 8. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-backend/src/services/printful.ts`, `controllers/printful.ts`, `routes/printful.ts` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
