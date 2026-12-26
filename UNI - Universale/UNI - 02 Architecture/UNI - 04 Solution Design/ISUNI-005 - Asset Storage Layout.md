---
id: "ISUNI-005"
title: "Asset Storage Layout"
type: interface-specification
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ISUNI-001", "ADRUNI-003"]
---

# ISUNI-005 - Asset Storage Layout

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the storage service | CSAUNI-001, CODE-universale@68e6d73 |

## 1. Purpose

The file layout in which the backend keeps 3D models, materials, textures and images, and through which the browser loads them. The backend writes and lists the files; the browser reads them through links the backend hands out. The layout is the same on local disk and in Amazon S3 ([ADRUNI-003](ADRUNI-003%20-%20File-Based%20Asset%20Storage%20With%20JSON%20Metadata.md)).

## 2. Interface Overview

| Item | Value |
|---|---|
| **Provider** | Amazon S3 assets bucket, or a local folder |
| **Consumer** | Universale Backend API (read and write); Universale Web Frontend (read files through links) |
| **Pattern** | File storage |
| **Protocol** | AWS SDK for S3 or the file system; HTTPS GET for the browser |
| **Frequency and volume** | On upload, list and load; local development holds 2 models, 6 materials and 30 textures; production volumes [TBC] |
| **Authentication** | Backend: AWS credentials, by default the shared EC2 IAM role. Browser: pre-signed links valid for one hour, or public links when a CDN address is set |

Provider selection, in `universale-backend/src/services/storage.service.ts`:

| Setting | Effect |
|---|---|
| `STORAGE_PROVIDER` | `local` or `s3`; when not set, `s3` if `NODE_ENV` is `production`, otherwise `local` |
| `STORAGE_BASE_PATH`, `STORAGE_PUBLIC_BASE_URL` | Local folder (default `storage/`) and its address (default `http://localhost:5001/storage`) |
| `ASSETS_S3_BUCKET`, `S3_BUCKET` or `ASSETS_BUCKET`; `AWS_REGION` | Bucket and region; required for S3 - in production the backend stops at start without them |
| `STORAGE_CDN_BASE_URL` or `S3_PUBLIC_BASE_URL`; `S3_PRESIGN_URLS` | Public address instead of pre-signed links |

> [!WARNING]
> Neither the deployment template `ansible/templates/backend.env.j2` nor the systemd unit template sets `STORAGE_PROVIDER` or a bucket. With `NODE_ENV=production` the backend of the baseline would stop at start (R-005). On `main`, which production deploys, the storage service is a placeholder that stores nothing (I-010).

## 3. Sequence

Upload and load a texture.

```mermaid
sequenceDiagram
    participant FE as Universale Web Frontend
    participant BE as Universale Backend API
    participant ST as Asset storage
    FE->>BE: POST /api/assets/textures with the file
    BE->>BE: New UUID, make 1024 and 256 pixel thumbnails
    BE->>ST: Write original, thumbnails and metadata.json
    BE-->>FE: Metadata with links
    FE->>BE: GET /api/assets/textures
    BE->>ST: List texture folders, read every metadata.json
    BE-->>FE: One page of metadata with links
    FE->>ST: GET the image through its link
```

## 4. Operations or Messages

| Operation | Method and path, or topic | Description |
|---|---|---|
| Store an asset | `<type>/<id>/original.<ext>` and `<type>/<id>/metadata.json` | `type` is `model`, `material`, `texture` or `image`; `id` a UUID |
| Store a material map | `material/<id>/maps/<map>.<ext>` | One file per map, e.g. `maps/normal.png` |
| Store texture thumbnails | `texture/<id>/thumb_1024.<ext>`, `thumb_256.<ext>` | Made with sharp |
| List assets | Folder listing or S3 `ListObjectsV2` under `<type>/` | Reads every `metadata.json`, then pages in memory: `page`, `limit` up to 100 |
| Get a link | Pre-signed S3 GET (one hour), CDN address or local address | Returned in metadata and product setup |
| Delete an asset | Every file under `<type>/<id>/` | MongoDB records that refer to it stay (AVUNI-004) |

## 5. Data Structure

`metadata.json`, as typed in `universale-backend/src/types/storage.types.ts`:

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `id` | string | Yes | UUID | Generated unless a valid UUID is given |
| `type` | string | Yes | `model`, `material`, `texture`, `image` | - |
| `name`, `url`, `size`, `mimeType` | various | Yes | Name, link to the original, bytes, media type | - |
| `createdAt`, `updatedAt` | date | Yes | Timestamps | - |
| `thumbnails` | object | No | Links under `256` and `1024` | Textures |
| `metadata.dimensions`, `format`, `version`, `tags` | various | No | Model size and descriptive data | From the model analyser |
| `metadata.maps` | object | No | Map name to file | Materials |
| `metadata.sourceUrl` | string | No | Link a texture was imported from | Texture import |

## 6. Error Handling

| Code | Condition | Behaviour | Retry |
|---|---|---|---|
| Start-up error | S3 selected in production without bucket or region | Backend does not start | After configuration |
| 404 | `metadata.json` missing | "Asset not found" | No |
| 500 | Storage error | Generic error | Frontend editor client retries within 10 seconds |

## 7. Non-Functional Requirements

| Requirement | Approach |
|---|---|
| Scalability | Every list request reads all metadata files of the type; cost grows with the number of assets |
| Consistency | No transaction across MongoDB and storage; IDs are not checked between them |
| Map file types | Product setup always builds `maps/<map>.png`, while uploads keep their own extension; maps in other formats are not found [TBC] |
| Protection | Bucket versioned, AES-256 encrypted, public access blocked; the bucket also holds the Terraform state and the servers' addresses (R-002) |
| Retention | None set [TBC] |

## 8. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-backend/src/services/storage.service.ts`, `controllers/base.asset.controller.ts`, `controllers/texture.controller.ts`, `terraform/modules/s3/` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
