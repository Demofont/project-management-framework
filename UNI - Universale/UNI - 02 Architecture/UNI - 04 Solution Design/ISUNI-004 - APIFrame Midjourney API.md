---
id: "ISUNI-004"
title: "APIFrame Midjourney API"
type: interface-specification
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ISUNI-001", "ISUNI-005", "ADRUNI-006"]
---

# ISUNI-004 - APIFrame Midjourney API

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the APIFrame client and the image generation hook | CSAUNI-001, CODE-universale@68e6d73 |

## 1. Purpose

How the platform generates seamless textures with Midjourney through APIFrame: the designer sends a prompt, polls the task and imports the resulting images as textures ([ADRUNI-006](ADRUNI-006%20-%20APIFrame%20for%20AI%20Texture%20Generation.md)). The backend passes requests on and keeps the API key on the server.

## 2. Interface Overview

| Item | Value |
|---|---|
| **Provider** | APIFrame, `APIFRAME_BASE_URL` (default `https://api.apiframe.pro`) |
| **Consumer** | Universale Backend API, `universale-backend/src/services/apiframe.service.ts`, on behalf of the designer (`useImageGeneration.ts`) |
| **Pattern** | Asynchronous task over a synchronous API: submit, then poll |
| **Protocol** | REST with JSON over HTTPS |
| **Frequency and volume** | One task per prompt; one status call every 5 seconds per open task; volumes and credit budget [TBC] (Q-015) |
| **Authentication** | Header `Authorization` with `APIFRAME_API_KEY` (no `Bearer` prefix). The Universale routes in front of it have none (I-002) |

## 3. Sequence

Generate textures - the full flow with the import is in CSAUNI-001 section 5.2.

```mermaid
sequenceDiagram
    participant FE as Universale Web Frontend
    participant BE as Universale Backend API
    participant AF as APIFrame
    FE->>BE: POST /api/apiframe/imagine with the prompt and the tile suffix
    BE->>AF: POST /imagine
    AF-->>BE: task_id
    BE-->>FE: task_id
    loop Every 5 seconds
        FE->>BE: POST /api/apiframe/fetch with task_id
        BE->>AF: POST /fetch
        AF-->>BE: Status, image_urls when finished
        BE-->>FE: Same body
    end
```

## 4. Operations or Messages

| Operation | Method and path, or topic | Description |
|---|---|---|
| Imagine | `POST /imagine` | Starts a Midjourney task; returns `task_id` |
| Fetch | `POST /fetch` | Returns the task's status and, when finished, `image_urls` |

## 5. Data Structure

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `prompt` | string | Yes | Text prompt; the designer appends `--tile` so that images repeat seamlessly | Must be a string; no content filter (R-001) |
| `aspect_ratio`, `parent_task_id` | string | No | Passed on | None |
| `webhook_url`, `webhook_secret` | string | No | Passed on; a caller can make APIFrame call any address | None; the designer does not use them |
| `task_id` | string | Yes for fetch | Task to poll | Must be a string |
| `status`, `image_urls[]`, `original_image_url` | various | - | Fetch result; the designer imports `image_urls` as textures named after the prompt | Several response shapes are tolerated |

## 6. Error Handling

| Code | Condition | Behaviour | Retry |
|---|---|---|---|
| 400 | `prompt` or `task_id` missing or not a string | Error text | After correction |
| 503 | `APIFRAME_BASE_URL` or `APIFRAME_API_KEY` not set | "Not configured" | No |
| APIFrame's code, else 500 | APIFrame error or timeout | Status passed on with an error text | The designer stops polling on a failed status |

## 7. Non-Functional Requirements

| Requirement | Approach |
|---|---|
| Timeout | 60 seconds per call to APIFrame |
| Polling | Every 5 seconds from the browser (`IMAGE_GENERATION_POLL_INTERVAL_MS`) until the task finishes or fails; no overall time limit in the code |
| Cost control | None: no sign-in, quota or per-user limit beyond the shared rate limit (I-002, I-017) |
| Content | No prompt filter; generated images can show real people, brands or protected works (R-001, Q-014) |

## 8. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-backend/src/services/apiframe.service.ts`, `controllers/apiframe.controller.ts`, `universale-frontend/src/features/3d-editor/hooks/useImageGeneration.ts` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
