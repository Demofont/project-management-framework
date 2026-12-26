---
id: "AVUNI-004"
title: "Information Structure"
type: architecture-view
status: Draft
viewpoint: "Information Structure"
state: "Current"
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ISUNI-001", "ISUNI-005"]
---

# AVUNI-004 - Information Structure

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the codebase | CSAUNI-001, CODE-universale@68e6d73 |

## 1. Purpose

| Item | Value |
|---|---|
| **Viewpoint** | Information Structure (ArchiMate 3.2) |
| **Question** | Which information does the platform hold, where, and how are the items related? |
| **Audience** | Architects, developers, data protection |
| **Scope** | Mongoose models, asset metadata, Cognito attributes and browser storage at `development` `68e6d73`; current state |

## 2. Diagram

Information Structure view - Universale platform.

```mermaid
flowchart TB
    subgraph business["Business"]
        productBo[("Product<br>(Business Object)")]
        designBo[("Garment Design<br>(Business Object)")]
        signupBo[("Alpha-Test Sign-Up<br>(Business Object)")]
        accountBo[("Customer Account<br>(Business Object)")]
    end
    subgraph application["Application"]
        category[("Category<br>(Data Object)")]
        product[("Product Record<br>(Data Object)")]
        model[("Model Asset<br>(Data Object)")]
        mesh[("Mesh Configuration<br>(Data Object)")]
        placement[("Model Placement<br>(Data Object)")]
        material[("Material Asset<br>(Data Object)")]
        texture[("Texture Asset<br>(Data Object)")]
        editorState[("Editor State<br>(Data Object)")]
        subscription[("Subscription<br>(Data Object)")]
        user[("Cognito User<br>(Data Object)")]
    end

    product -.->|"realizes"| productBo
    editorState -.->|"realizes"| designBo
    subscription -.->|"realizes"| signupBo
    user -.->|"realizes"| accountBo
    category -->|"aggregates"| product
    product ---|"uses model"| model
    model -->|"composed of"| mesh
    model -->|"composed of"| placement
    mesh ---|"default material"| material
    editorState ---|"refers to"| product
    editorState ---|"refers to"| material
    editorState ---|"refers to"| texture
```

### 2.1 Detailed Data Model

Data model - MongoDB documents and asset metadata. All references are string IDs without enforced integrity.

```mermaid
erDiagram
    CATEGORY |o--o{ CATEGORY : "parent of"
    CATEGORY ||--o{ PRODUCT : "groups"
    PRODUCT }o--|| MODEL_ASSET : "uses"
    MODEL_ASSET ||--o{ MESH_CONFIGURATION : "has"
    MODEL_ASSET ||--o| MODEL_PLACEMENT : "placed by"
    MESH_CONFIGURATION }o--o| MATERIAL_ASSET : "default material"
    CATEGORY {
        string slug UK
        string label
        string icon
        number order
        string parentId FK
    }
    PRODUCT {
        string name
        string description
        string categoryId FK
        number price
        string currency
        string modelId FK
        string thumbnailId
        string status
    }
    MESH_CONFIGURATION {
        string modelId FK
        string label
        string name
        string defaultMaterialId FK
    }
    MODEL_PLACEMENT {
        string placementId UK
        string modelId FK
        object position
        object rotation
        object scale
    }
    MODEL_ASSET {
        string id PK
        string name
        string mimeType
        number size
        object dimensions
    }
    MATERIAL_ASSET {
        string id PK
        string name
        object properties
        object maps
    }
    TEXTURE_ASSET {
        string id PK
        string name
        object thumbnails
        string sourceUrl
    }
    SUBSCRIPTION {
        string email UK
        string firstName
        string lastName
        boolean alphaTesting
        boolean newsletter
    }
```

## 3. Elements

| Element | ArchiMate type | Layer | Description | Owner |
|---|---|---|---|---|
| Product | Business Object | Business | A garment offered in the designer | TBD |
| Garment Design | Business Object | Business | A customer's customised product | TBD |
| Alpha-Test Sign-Up | Business Object | Business | Interest in alpha testing or the newsletter | TBD |
| Customer Account | Business Object | Business | A registered person | TBD |
| Category | Data Object | Application | MongoDB; unique slug, optional parent; three more are built into the frontend | TBD |
| Product Record | Data Object | Application | MongoDB; price at least 0, currency default `USD`, status `draft`, `active` or `archived`; three more are built into the frontend | TBD |
| Model Asset | Data Object | Application | GLB or glTF file with `metadata.json` in storage ([ISUNI-005](../UNI%20-%2004%20Solution%20Design/ISUNI-005%20-%20Asset%20Storage%20Layout.md)) | TBD |
| Mesh Configuration | Data Object | Application | MongoDB; one per mesh of a model, created on upload | TBD |
| Model Placement | Data Object | Application | MongoDB; position, rotation and scale of a model, created on upload | TBD |
| Material Asset | Data Object | Application | `metadata.json` with properties and up to 17 map images in storage | TBD |
| Texture Asset | Data Object | Application | Image with 1024 and 256 pixel thumbnails; `sourceUrl` when imported from a link | TBD |
| Editor State | Data Object | Application | Browser `localStorage` key `editor3d_state`: selected category, product and model, material per mesh, lights | - |
| Subscription | Data Object | Application | MongoDB; personal data: email, first and last name (I-003, Q-006) | TBD |
| Cognito User | Data Object | Application | Cognito user pool; email, given and family name; role attribute `custom:role` [TBC] (Q-003) | TBD |

## 4. Relationships

| From | Relationship | To | Description | Data or protocol |
|---|---|---|---|---|
| Product Record, Editor State, Subscription, Cognito User | Realization | Product, Garment Design, Alpha-Test Sign-Up, Customer Account | Business object each data object represents | - |
| Category | Aggregation | Product Record | `Product.categoryId` | String ID |
| Product Record | Association (uses model) | Model Asset | `Product.modelId` | String ID |
| Model Asset | Composition | Mesh Configuration, Model Placement | `modelId` on both | String ID |
| Mesh Configuration | Association (default material) | Material Asset | `defaultMaterialId` | String ID |
| Editor State | Association (refers to) | Product Record, Material Asset, Texture Asset | IDs held in the browser | String ID |

## 5. Notes and Assumptions

- Assets are not in MongoDB; listings read the storage folders or bucket prefixes. MongoDB documents point to assets by ID only, and deleting a model removes its files but leaves its mesh configurations, placement and products in place.
- A customer's design exists only in one browser; there is no server-side design or order record. Whether designs must be saved is open (Q-005).
- What `Product.thumbnailId` points to is not shown in the code [TBC].
- The unused models `Asset`, `PrintfulOrder` (with recipient address fields) and `PrintfulProduct` are not shown (I-012).
- Personal data: Subscription and Cognito User. Retention, consent and access are open (Q-006); the subscriber list is readable without sign-in (I-003).

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-backend/src/models/`, `universale-backend/src/types/storage.types.ts`, `universale-frontend/src/store/slices/editor3dSlice.ts` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
