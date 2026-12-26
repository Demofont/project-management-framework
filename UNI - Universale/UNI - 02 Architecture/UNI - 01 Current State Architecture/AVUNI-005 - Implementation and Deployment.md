---
id: "AVUNI-005"
title: "Implementation and Deployment"
type: architecture-view
status: Draft
viewpoint: "Implementation and Deployment"
state: "Current"
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ADRUNI-004", "RBUNI-001"]
---

# AVUNI-005 - Implementation and Deployment

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from Terraform, Ansible and the pipeline | CSAUNI-001, CODE-universale@68e6d73 |

## 1. Purpose

| Item | Value |
|---|---|
| **Viewpoint** | Implementation and Deployment (ArchiMate 3.2) |
| **Question** | Where, and on what, does the Universale platform run, and how does it get there? |
| **Audience** | Infrastructure architects, operations, developers |
| **Scope** | One environment as declared in `terraform/`, `ansible/` and `.github/workflows/main.yml`; every environment has the same shape. Intended state from the code; the live state is not verified (AS-002, Q-001) |

## 2. Diagram

Implementation and Deployment view - one Universale environment.

```mermaid
flowchart TB
    subgraph application["Application"]
        frontend["Universale Web Frontend<br>(Application Component)"]
        backend["Universale Backend API<br>(Application Component)"]
    end
    subgraph technology["Technology"]
        subgraph aws["AWS eu-west-3 (Location)"]
            dns(["Route 53 Records for the Domain and api Host<br>(Technology Service)"])
            alb["Application Load Balancer, HTTPS 443<br>(Node)"]
            vpc["VPC with Public Subnets in Two Zones<br>(Communication Network)"]
            subgraph feNode["Frontend EC2 t2.small, Ubuntu 22.04 (Node)"]
                nginx["Nginx<br>(System Software)"]
                feBuild[("Frontend Build<br>(Artifact)")]
            end
            subgraph beNode["Backend EC2 t2.micro, Ubuntu 22.04 (Node)"]
                nodejs["Node.js 18 under systemd<br>(System Software)"]
                beBuild[("Backend Build and .env<br>(Artifact)")]
            end
            role(["Shared EC2 IAM Role<br>(Technology Service)"])
            s3(["S3 Assets Bucket<br>(Technology Service)"])
            tfstate[("Terraform State<br>(Artifact)")]
            cognito(["Cognito User Pool<br>(Technology Service)"])
        end
        subgraph outside["Outside AWS (Location)"]
            atlas["MongoDB Atlas Cluster<br>(Node)"]
            runner["GitHub Actions Runner<br>(Node)"]
        end
    end

    feBuild -.->|"realizes"| frontend
    beBuild -.->|"realizes"| backend
    nginx -->|"serves"| frontend
    nodejs -->|"serves"| backend
    dns ---|"alias to"| alb
    alb -.->|"flow: site requests on HTTP 80"| nginx
    alb -.->|"flow: api host requests on port 5001"| nodejs
    nginx -.->|"flow: /api/ to the backend public address, port 5001"| nodejs
    vpc ---|"connects"| feNode
    vpc ---|"connects"| beNode
    role -->|"serves"| feNode
    role -->|"serves"| beNode
    s3 -->|"serves"| nodejs
    cognito -->|"serves"| nodejs
    atlas -->|"serves"| nodejs
    s3 ---|"stores"| tfstate
    runner -.->|"flow: Terraform plan and apply"| aws
    runner -.->|"flow: Ansible over SSH, port 22"| feNode
    runner -.->|"flow: Ansible over SSH, port 22"| beNode
```

## 3. Elements

| Element | ArchiMate type | Layer | Description | Owner |
|---|---|---|---|---|
| Route 53 Records | Technology Service | Technology | Alias records for `theuniversale.com` (or `dev.` in development) and its `api.` host | TBD |
| Application Load Balancer | Node | Technology | ACM certificate for the domain and `api.` host; HTTP redirected to HTTPS; TLS policy `ELBSecurityPolicy-2016-08`; host rules to two target groups | TBD |
| VPC with Public Subnets | Communication Network | Technology | `10.0.0.0/16`, public subnets in `eu-west-3a` and `eu-west-3b`; private subnets exist without NAT and are unused | TBD |
| Frontend EC2 | Node | Technology | One instance in the first public subnet with a public address; security group opens 22, 80 and 443 to everyone | TBD |
| Nginx | System Software | Technology | Serves the React build; passes `/api/` on to the backend; sets the content security policy | TBD |
| Frontend Build | Artifact | Technology | Built on the server with `npm run build` from a shallow clone in `/opt/universale` | TBD |
| Backend EC2 | Node | Technology | One instance in the same subnet with a public address; security group opens 22, 80, 443 and 5001 to everyone | TBD |
| Node.js 18 under systemd | System Software | Technology | Service `universale-backend` running `npm start` (`node dist/server.js`) on port 5001; Nginx on port 80 passes `/api/` to it | TBD |
| Backend Build and .env | Artifact | Technology | Built on the server with `npm run build`; settings in `.env` from `ansible/templates/backend.env.j2` and in the systemd unit from `ansible/templates/universale-backend.service.j2`; neither sets the storage provider or bucket (R-005) | TBD |
| Shared EC2 IAM Role | Technology Service | Technology | One instance profile on both servers: Cognito user administration, SSM parameters under `/universale/cognito/`, CloudWatch Logs, read, write, delete and list on the assets bucket | TBD |
| S3 Assets Bucket | Technology Service | Technology | Versioned, AES-256 encrypted, public access blocked, CORS for the site; name per environment in `terraform.tfvars` | TBD |
| Terraform State | Artifact | Technology | `terraform-state/terraform.tfstate` in the production assets bucket (R-002) | TBD |
| Cognito User Pool | Technology Service | Technology | Created by hand; its IDs reach the backend through pipeline secrets (R-004) | TBD |
| MongoDB Atlas Cluster | Node | Technology | Connection string from pipeline secrets; region, tier and backups [TBC] (Q-009) | TBD |
| GitHub Actions Runner | Node | Technology | Runs `.github/workflows/main.yml` | TBD |

## 4. Relationships

| From | Relationship | To | Description | Data or protocol |
|---|---|---|---|---|
| Frontend Build, Backend Build | Realization | Web Frontend, Backend API | Deployed form of each application | Files |
| Nginx, Node.js 18 | Serving | Web Frontend, Backend API | Runtime of each application | - |
| Route 53 Records | Association (alias to) | Application Load Balancer | DNS alias | DNS |
| Application Load Balancer | Flow | Nginx | Site host; health check `/` | HTTP 80 |
| Application Load Balancer | Flow | Node.js 18 | `api.` host; health check `/health` every 30 seconds | HTTP 5001 |
| Nginx | Flow | Node.js 18 | `/api/` from the browser, sent to the backend's public address, not through the load balancer (I-008) | HTTP 5001 |
| S3, Cognito, MongoDB Atlas | Serving | Node.js 18 | Storage, identity and database | HTTPS, MongoDB protocol |
| GitHub Actions Runner | Flow | AWS, both servers | Infrastructure and deployment | Terraform, SSH |

## 5. Notes and Assumptions

- **Pipeline** - on a push to `main`: Terraform `init`, `plan` (errors ignored) and `apply -auto-approve`; lint, unit and integration tests, then the Ansible deployment of each tier; Playwright end-to-end tests; a health check with `curl` on the backend's address and port 5001; `npm audit` and Trivy scans. The pipeline also deletes the oldest access key of an IAM user and writes the servers' addresses to the assets bucket (I-007).
- **Branches** - the pipeline is meant to deploy `develop` to development, but the branch is named `development` (I-006). The backend playbook always clones `main`, so every environment gets the production code (I-007).
- **Unused declarations** - Terraform modules `cognito`, `mongodb` and `ec2`, and the playbooks `install-mongodb.yml` and `deploy-backend.yml` (SSM variant), are not used (I-012).
- **Resilience** - one instance per tier in one subnet and zone; no auto scaling, backups or alarms in the code, although an `alert_email` variable exists (I-009).
- **Live state** - instance IDs, addresses and the deployed commit are not documented here; see Q-001.

## 6. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `terraform/main/`, `terraform/modules/`, `ansible/playbooks/`, `.github/workflows/main.yml` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
