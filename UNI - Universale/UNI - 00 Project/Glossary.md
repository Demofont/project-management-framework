---
id: "GLO-UNI"
title: "Glossary"
type: glossary
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73"]
related: ["PRF-UNI"]
---

# GLO-UNI - Glossary

## Document Control

| Version | Date       | Author                       | Change                                                            | Sources                 |
| ------- | ---------- | ---------------------------- | ----------------------------------------------------------------- | ----------------------- |
| 0.1     | 2026-11-29 | AI (Senior System Architect) | Created from models, API routes and screen labels in the codebase | CODE-universale@68e6d73 |

## 1. Terms

Terms as the code uses them; the business meaning is [TBC] where the code does not show it.

| Term | Meaning | Evidence |
|---|---|---|
| Alpha testing | Early-access programme visitors can sign up for on the landing page, together with or without the newsletter | `Subscription` model, `SignupForm` |
| Asset | A file-based item in storage: model, material, texture or image, each with its own `metadata.json` | `universale-backend/src/services/storage.service.ts` |
| Category | Group of products for the designer, with a slug, label, icon, order and optional parent category | `Category` model |
| Designer | The 3D editor page where a visitor picks a product, selects meshes and applies materials and textures | `universale-frontend/src/pages/designer` |
| Imagine task | An image-generation request sent to APIFrame; returns a task ID that is polled until the images are ready | `apiframe.service.ts`, `useImageGeneration.ts` |
| Map | One image of a material, e.g. diffuse, normal, roughness; a material can have up to 17 maps | `asset.routes.ts` |
| Material | Physically based surface definition with properties and maps, applied to a mesh | Material controller |
| Mesh | A named part of a 3D model that can receive its own material | `model-analyzer.service.ts` |
| Mesh configuration | Per-mesh setup of a model: display label and default material | `MeshConfiguration` model |
| Model | A 3D garment file in GLB or glTF format, analysed on upload for its meshes and bounding box | Model controller |
| Model placement | Position, rotation and scale of a model in the 3D scene | `ModelPlacement` model |
| Print area | Area of a product sent to print; fixed at 300 dpi in the code | `product-setup.controller.ts` |
| Product | A sellable item with a price, currency, status (`draft`, `active`, `archived`), category, 3D model and thumbnail | `Product` model |
| Product setup | The combined data the designer loads for one product: product, model, placement, mesh configurations and materials | `GET /api/product-setup/{productId}` |
| Storage provider | Where assets are kept: local disk in development, Amazon S3 in production | `storage.service.ts` |
| Subscriber | A person who signed up for alpha testing or the newsletter | `Subscription` model |
| Texture | An image used in materials; uploaded, imported from links or generated with AI, with 1024 and 256 pixel thumbnails | Texture controller |
| Tile | Suffix `--tile` added to every AI prompt so that generated images repeat seamlessly | `api.config.ts` |
| Variant | A Printful product variant, e.g. a size and colour; not yet mapped to Universale products | `printful.ts`, `product-setup.controller.ts` |

## 2. Abbreviations

| Abbreviation | Meaning |
|---|---|
| ACM | AWS Certificate Manager |
| ALB | Application Load Balancer (AWS) |
| AMI | Amazon Machine Image |
| AZ | Availability zone |
| CI/CD | Continuous integration and continuous delivery |
| CSP | Content Security Policy |
| EC2 | Amazon Elastic Compute Cloud |
| GLB, glTF | Binary and text formats of the GL Transmission Format for 3D models |
| IAM | AWS Identity and Access Management |
| IaC | Infrastructure as code |
| PAT | Personal access token (GitHub) |
| PBR | Physically based rendering |
| S3 | Amazon Simple Storage Service |
| SPA | Single-page application |
| SSM | AWS Systems Manager |
| SSRF | Server-side request forgery |
| VPC | Virtual private cloud |

## 3. Naming Variants

| Variant | Where | Use |
|---|---|---|
| Universale | Product name in the code, the domain `theuniversale.com` and the GitHub organisation | Preferred |
| UniverSale | Some files in the repository | Read as Universale |
| Unifersale | Earlier name of the project folder, now `UNI - Universale` | Do not use (Q-013) |
