---
id: "BAUNI-004"
title: "AI Texture Generation"
type: business-analysis
status: Draft
version: "0.3"
owner: "TBD"
increment: "[TBC]"
last_updated: "2026-11-29"
sources: ["MTG-2026.02.03-Architect-Auth", "MTG-2026.02.07-Backend-Auth", "MTG-2026.02.07-Front-End-AI", "MTG-2026.11.29-Documentation-AI", "CODE-universale@68e6d73", "CSAUNI-001", "ISUNI-004"]
related: ["ADRUNI-006", "D-006", "Q-014", "BRUNI-004"]
---

# BAUNI-004 - AI Texture Generation

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior Business Analyst) | Initial as-is draft from reverse-engineered architecture and code at `68e6d73` | CODE-universale@68e6d73, CSAUNI-001, ISUNI-004 |
| 0.2 | 2026-11-29 | AI (Senior Business Analyst) | Trimmed to TPL-BA sections 1–6 | CODE-universale@68e6d73, CSAUNI-001, ISUNI-004 |
| 0.3 | 2026-11-29 | AI (Senior Business Analyst) | Incorporated four meeting summaries; added Q-075 to Q-077 and A-009; refreshed Summary, Context, Traceability and G2 | MTG-2026.02.03-Architect-Auth, MTG-2026.02.07-Backend-Auth, MTG-2026.02.07-Front-End-AI, MTG-2026.11.29-Documentation-AI |

## 1. Summary

Visitors in the 3D designer generate seamless textures from a text prompt: the frontend appends `--tile`, the backend relays Midjourney through APIFrame imagine/fetch, then imports the resulting image links as shared texture assets. February 2026 sessions restate the product vision (Midjourney for patterns), direct the APIFrame and import-from-links path, and record a Direction only that 1024px is a thumbnail size rather than a print-quality cap — none of that is an agreed decision. Gate G2 remains blocked by open content and licence rules, unconfirmed authorisation intent, missing volumes, scenario gaps, D-006 still Proposed, and print-quality / supplier confirmation questions from the new evidence.

> [!IMPORTANT]
> **Readiness for requirements (G2):** Not ready - increment and process owner `[TBC]` (Q-010); D-006 is Proposed only (Q-076, A-009); Q-014 open on content and commercial print terms; who may use AI generation is unconfirmed (Q-004, Q-039); volumes `[TBC]` (Q-015); scenario gaps Q-036 to Q-041; print/upscale quality after the 1024px thumbnail Direction is open (Q-075); import-versus-upload scope needs confirmation (Q-077); feature absent from `main` while production deploys `main` (I-010, Q-001).

## 2. Context and Problem Statement

The landing page promises customisation with Generative AI ([Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 1). At `CODE-universale@68e6d73` the designer material catalogue hosts an image-generation panel that creates tiled textures via APIFrame Midjourney and stores them as file-based texture assets ([CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) section 5.2; [ISUNI-004](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md)). A Front End session stated the product vision as Hero Forge–like 3D customisable garments with Printful for manufacture and Midjourney for patterns ([MTG-2026.02.07-Front-End-AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20AI%20Catalogue%20Orders.md) `[msg 125]`–`[msg 128]` `[msg 130]`); that vision is not recorded as an agreed decision.

Why it matters for the business:

| Concern | Evidence |
|---|---|
| Effort and cost | Every imagine/fetch uses the shared APIFrame account and credit; routes have no sign-in or per-user quota (I-002, DEP-004) |
| Client impact | Generated images become catalogue textures named after the prompt and can be applied to garment meshes for print-on-demand later |
| Risk | Prompts are not filtered; a local sample named a real person (R-001); import accepts any `http`/`https` link from inside the AWS network (I-014) |
| Compliance | Whether APIFrame and Midjourney terms allow commercial printing is unanswered (Q-014) |
| Print quality | Architect Direction only: 1024px is a thumbnail size, not a print-quality cap; required print or upscale quality is `[TBC]` ([MTG-2026.02.03-Architect-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md); Q-075) |

As-is behaviour (sources: CSAUNI-001 section 5.2; `useImageGeneration.ts`; `apiframe.controller.ts`; `texture.controller.ts` `importFromLinks`; [MTG-2026.02.07-Backend-Auth](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Backend%20-%20Auth%20AI%20and%20Catalogue.md) `[msg 123]`–`[msg 125]` `[msg 131]`–`[msg 133]`; [MTG-2026.02.07-Front-End-AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20AI%20Catalogue%20Orders.md)): the visitor enters a prompt in the material catalogue when a mesh is selected and chooses Generate. The frontend refuses an empty prompt, appends ` --tile` when missing, posts `/api/apiframe/imagine`, polls `/api/apiframe/fetch` every 5 seconds across four progress slots, then posts `/api/assets/textures/import` with the prompt as the texture name and refreshes the catalogue. The backend returns 503 when APIFrame is not configured, relays imagine and fetch to APIFrame (env-configured base URL and API key), downloads each image URL (50 MB / 30 s per URL; PNG, JPEG or WebP only), and writes texture files, thumbnails (1024 and 256) and metadata including optional `sourceUrl`. Apply-to-mesh remains a separate catalogue click. No sign-in gates the AI or import routes; Cognito roles exist but do not enforce them. Content and IP controls are not implemented. The Backend session also directed texture upload alongside import-from-links; the [Topic Map](../../UNI%20-%2000%20Project/Topic%20Map.md) assigns file upload of textures to Product Catalogue and Setup, not this topic (Q-077).

Scope boundaries: in scope are prompt entry, `--tile`, APIFrame imagine/fetch via the backend, import of generated links as texture assets, and client errors for empty prompt, missing configuration, failed task or failed import. Out of scope (Topic Map; pending Q-077): file upload of textures, Midjourney or APIFrame internals, applying textures beyond listing and selection after import, cart/checkout/Printful ordering, and any agreed content policy or licence interpretation (pending Q-014). Increment allocation and business process owner remain `[TBC]` (Q-010). [MTG-2026.11.29-Documentation-AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20AI%20Catalogue%20Orders.md) records that reverse-engineering produced this as-is analysis and a Draft BR for the topic, both G2/G3 Not ready — consistent with the verdict below; it adds no new process rules.

Unresolved conflicts: AI texture generation exists on `development` @ `68e6d73` but not on `main`, which the pipeline deploys to production (Project Context section 3; I-010; Q-001); the landing page promises Generative AI while that branch may not expose it; README and older docs describe a different stack and are claims only (I-011; Q-008); D-006 / ADRUNI-006 record the APIFrame choice as implemented while status remains Proposed, despite product-vision and Backend direction to use Midjourney via APIFrame (Q-076; A-009); open AI routes conflict with the security response calling for auth once Q-004 is answered (I-002; A-003); Architect Direction that 1024px is thumbnail-only (not a print cap) is not an agreed decision and print/upscale outcome is open (Q-075); Backend directed import-from-links plus upload together while Topic Map excludes upload from this topic (Q-077). Expected AI volumes, credit budget and retention of generated textures are `[TBC]` (Q-015, Q-041, DEP-004).

## 3. Decisions

Mirrored from the [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md); the register wins if they differ.

| ID | Decision | Status | Date | Source |
|---|---|---|---|---|
| D-006 | Use Midjourney through APIFrame for AI textures - retrospective | Proposed | 2026-11-29 | [ADRUNI-006](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-006%20-%20APIFrame%20for%20AI%20Texture%20Generation.md) |

> [!NOTE]
> D-006 records what the code implements; drivers and deciders are `[TBC]`. Product vision and Backend/Front End direction support Midjourney via APIFrame but do not change status to Agreed (Q-076; A-009). The Architect note that 1024px is thumbnail not print cap is Direction only — not logged as a decision.

## 4. Open Questions

Topic questions and analysis gaps. Project-level questions without a topic remain in the [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md); Q-014, Q-036 to Q-041 and Q-075 to Q-077 live in this analysis.

| ID | Question | Directed to | Priority | Status | Answer or notes |
|---|---|---|---|---|---|
| Q-014 | Which content rules apply to AI prompts and images, and do the APIFrame and Midjourney terms allow commercial printing? | Project owner | Blocking for G2 | Open | Mirrored; source R-001 |
| Q-036 | Who owns a generated texture, and is the texture catalogue shared across all visitors? | TBD | Blocking | Open | Scenario gap; as-built import writes to shared asset storage with no owner field |
| Q-037 | What should happen if the visitor leaves or refreshes during polling? | TBD | Blocking | Open | Scenario gap; code stops the poll timer on unmount but leaves the APIFrame task running |
| Q-038 | What client message and retry rules apply when APIFrame credit is exhausted or the supplier rejects the task? | TBD | Blocking | Open | Scenario gap; frontend shows the supplier or proxy error text only |
| Q-039 | Should generation be limited by sign-in, role or quota, contrary to the as-built open routes? | TBD | Blocking | Open | Scenario gap; depends on Q-004 and A-003 (Account and Authentication) |
| Q-040 | After import, must a texture be applied to the selected mesh automatically, or only listed for manual selection? | TBD | Non-blocking | Open | As-built lists and refreshes; apply is a separate click in the catalogue |
| Q-041 | What retention, deletion and moderation rules apply to AI-generated textures stored in asset storage? | TBD | Blocking | Open | Scenario gap; linked to Q-014 and R-001 |
| Q-075 | What print resolution or upscale quality is required for AI-generated textures used in manufacture, given the Direction that 1024px is a thumbnail size and not a print-quality cap? | Project owner | Blocking | Open | Direction only in MTG-2026.02.03-Architect-Auth; as-built writes 1024 and 256 thumbnails |
| Q-076 | Should D-006 (Midjourney through APIFrame for AI textures) be confirmed as Agreed, given the stated product vision that Midjourney supplies patterns? | Project owner | Blocking | Open | Vision in MTG-2026.02.07-Front-End-AI; Backend directed APIFrame imagine/fetch in MTG-2026.02.07-Backend-Auth; D-006 remains Proposed |
| Q-077 | Does texture file upload remain out of scope for this topic (Product Catalogue owns upload), while import-from-links after AI generation stays in scope? | Project owner | Blocking | Open | Backend directed import-from-links plus upload (MTG-2026.02.07-Backend-Auth); Topic Map excludes uploading textures from AI Texture Generation |

Related open questions outside this topic's register rows, needed for readiness: Q-004 (who may use AI operations), Q-015 (volumes including AI requests), Q-001 / I-010 (whether production runs code that includes APIFrame).

## 5. Action Points

Cross-topic A-003 (Account and Authentication) proposes verifying tokens on AI routes once Q-004 is answered; it is not duplicated here.

| ID | Action | Owner | Due | Status |
|---|---|---|---|---|
| A-009 | Confirm or reject D-006 as Agreed (Midjourney via APIFrame for patterns) and confirm whether 1024px remains thumbnail-only (not a print resolution cap) for AI-generated textures | Project owner | TBD | Open |

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| MTG-2026.02.03-Architect-Auth | Architect - Auth Designer and AI | [2026.02.03 - Architect - Auth Designer and AI](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.03%20-%20Architect%20-%20Auth%20Designer%20and%20AI.md) |
| MTG-2026.02.07-Backend-Auth | Backend - Auth AI and Catalogue | [2026.02.07 - Backend - Auth AI and Catalogue](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Backend%20-%20Auth%20AI%20and%20Catalogue.md) |
| MTG-2026.02.07-Front-End-AI | Front End - AI Catalogue Orders | [2026.02.07 - Front End - AI Catalogue Orders](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.02.07%20-%20Front%20End%20-%20AI%20Catalogue%20Orders.md) |
| MTG-2026.11.29-Documentation-AI | Documentation - AI Catalogue Orders | [2026.11.29 - Documentation - AI Catalogue Orders](../UNI%20-%2001%20Meeting%20Notes/UNI%20-%20Summaries/2026.11.29%20-%20Documentation%20-%20AI%20Catalogue%20Orders.md) |
| CODE-universale@68e6d73 | Universale codebase baseline | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
| CSAUNI-001 | Universale Platform (current-state architecture) | [CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| ISUNI-004 | APIFrame Midjourney API | [ISUNI-004](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ISUNI-004%20-%20APIFrame%20Midjourney%20API.md) |
| ADRUNI-006 | APIFrame for AI Texture Generation | [ADRUNI-006](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-006%20-%20APIFrame%20for%20AI%20Texture%20Generation.md) |
| D-006 | Decision Register | [Decision Register](../UNI%20-%2000%20Registers/Decision%20Register.md) |
| Q-014 | Open Questions Register | [Open Questions Register](../UNI%20-%2000%20Registers/Open%20Questions%20Register.md) |
| I-014, R-001, R-003, DEP-004 | RAID Log | [RAID Log](../UNI%20-%2000%20Registers/RAID%20Log.md) |

Primary code paths (read-only evidence): `universale-frontend/src/features/3d-editor/hooks/useImageGeneration.ts`, `components/molecules/ImageGenerationSection/ImageGenerationSection.tsx`, `components/organisms/MaterialCatalogPanel/MaterialCatalogPanel.tsx`, `config/api.config.ts`, `services/api/apiframeApi.ts`, `services/api/textureApi.ts`; `universale-backend/src/routes/apiframe.routes.ts`, `controllers/apiframe.controller.ts`, `services/apiframe.service.ts`, `controllers/texture.controller.ts`.
