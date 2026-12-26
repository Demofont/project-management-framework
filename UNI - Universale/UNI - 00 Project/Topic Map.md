---
id: "TOP-UNI"
title: "Topic Map"
type: topic-map
status: Draft
version: "0.3"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CODE-universale@68e6d73", "BAUNI-001", "BRUNI-001"]
related: ["PRF-UNI", "CSAUNI-001"]
---

# TOP-UNI - Topic Map

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Created from the capabilities found in the codebase | CODE-universale@68e6d73 |
| 0.2 | 2026-11-29 | AI (Senior Business Analyst) | Linked as-is business analyses BAUNI-001 to BAUNI-007 | BAUNI-001..007 |
| 0.3 | 2026-11-29 | AI (Senior Business Analyst) | Linked business requirements BRUNI-001 to BRUNI-007 | BRUNI-001..007 |

## 1. Topics

One topic per capability found in the code ([Project Context](Project%20Context.md) section 5). As-is analyses and Draft requirements exist. All analyses are G2 Not ready; all requirements are G3 Not ready (user accepted writing BRs with open items).

| Topic | Business analysis | Business requirements | Keywords | Not this topic |
|---|---|---|---|---|
| Alpha-Test Subscription | [BAUNI-001](../UNI%20-%2001%20Business/UNI%20-%2002%20Business%20Analysis/BAUNI-001%20-%20Alpha-Test%20Subscription.md) | [BRUNI-001](../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-001%20-%20Alpha-Test%20Subscription.md) | alpha testing, newsletter, subscriber, sign-up form, landing page | Account registration |
| Account and Authentication | [BAUNI-002](../UNI%20-%2001%20Business/UNI%20-%2002%20Business%20Analysis/BAUNI-002%20-%20Account%20and%20Authentication.md) | [BRUNI-002](../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-002%20-%20Account%20and%20Authentication.md) | register, sign in, Cognito, email confirmation, password reset, token, profile, administrator | Subscriber sign-up |
| 3D Garment Designer | [BAUNI-003](../UNI%20-%2001%20Business/UNI%20-%2002%20Business%20Analysis/BAUNI-003%20-%203D%20Garment%20Designer.md) | [BRUNI-003](../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-003%20-%203D%20Garment%20Designer.md) | designer, 3D editor, model, mesh, material, texture, lighting, preview | AI generation of textures; product setup |
| AI Texture Generation | [BAUNI-004](../UNI%20-%2001%20Business/UNI%20-%2002%20Business%20Analysis/BAUNI-004%20-%20AI%20Texture%20Generation.md) | [BRUNI-004](../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-004%20-%20AI%20Texture%20Generation.md) | APIFrame, Midjourney, prompt, imagine, tile, generated texture | Uploading textures |
| Product Catalogue and Setup | [BAUNI-005](../UNI%20-%2001%20Business/UNI%20-%2002%20Business%20Analysis/BAUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | [BRUNI-005](../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-005%20-%20Product%20Catalogue%20and%20Setup.md) | product, category, price, mesh configuration, default material, model placement, asset upload | Printful products |
| Order Fulfilment | [BAUNI-006](../UNI%20-%2001%20Business/UNI%20-%2002%20Business%20Analysis/BAUNI-006%20-%20Order%20Fulfilment.md) | [BRUNI-006](../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-006%20-%20Order%20Fulfilment.md) | Printful, order, variant, print file, cart, checkout, payment | Product catalogue |
| Platform Operations | [BAUNI-007](../UNI%20-%2001%20Business/UNI%20-%2002%20Business%20Analysis/BAUNI-007%20-%20Platform%20Operations.md) | [BRUNI-007](../UNI%20-%2001%20Business/UNI%20-%2003%20Business%20Requirements/BRUNI-007%20-%20Platform%20Operations.md) | AWS, EC2, load balancer, Terraform, Ansible, GitHub Actions, deployment, health check, secrets, monitoring | Product features |
