---
id: "RBUNI-001"
title: "Universale Platform"
type: runbook
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "AVUNI-005", "CODE-universale@68e6d73"]
related: ["ADRUNI-004"]
---

# RBUNI-001 - Universale Platform

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Operations Lead) | Initial draft from the deployment code [template pending] | AVUNI-005, CODE-universale@68e6d73 |

> [!WARNING]
> Built from Terraform, Ansible and the pipeline, not from a running environment. Check every step against the live environment before relying on it (A-002). No server addresses, instance IDs or secrets are given here.

## 1. System and Context

| Item | Value |
|---|---|
| System | Universale web frontend and backend API ([CSAUNI-001](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md)) |
| Hosting | AWS eu-west-3: load balancer, one frontend and one backend EC2 instance per environment ([AVUNI-005](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-005%20-%20Implementation%20and%20Deployment.md)) |
| Addresses | Production `https://theuniversale.com` and `https://api.theuniversale.com`; development under `dev.theuniversale.com` |
| Frontend server | Ubuntu 22.04; Nginx serves `/opt/universale/universale-frontend/build` and passes `/api/` to the backend on port 5001 |
| Backend server | Ubuntu 22.04; systemd service `universale-backend` runs `npm start` in `/opt/universale/universale-backend` as user `ubuntu`, port 5001; logs in the journal |
| External services | MongoDB Atlas, Cognito, S3 assets bucket, APIFrame, Printful |
| Access | SSH as `ubuntu` with the key pair `universale-key`; who holds the key is [TBC] |

## 2. Monitoring and Alerts

No monitoring or alerting is defined in the code (I-009).

| Signal | Where | Threshold | Alert |
|---|---|---|---|
| Frontend target health | Load balancer, health check `/` | [TBC] | None |
| Backend target health | Load balancer, health check `/health` every 30 seconds, threshold 2 | [TBC] | None |
| Deployment health check | Pipeline job `health-check`, `curl` on `/health` | Fails the job | GitHub notification only |
| Logs | `journalctl -u universale-backend`, Nginx logs on each server | - | None |

> [!NOTE]
> `/health` reports healthy even when the database is down; check the backend log for MongoDB connection errors.

## 3. Routine Checks

Proposed - no routine is defined yet; frequencies [TBC].

| Check | How |
|---|---|
| Site and API answer | Open the site; `GET https://api.theuniversale.com/health` |
| Disk space on both servers | `df -h` - builds run on the servers |
| Dependency and image scans | Results of the pipeline jobs `npm audit` and Trivy |
| Supplier accounts | APIFrame credit and Printful token valid [TBC] |

## 4. Incident Procedures

| Failure mode | Detect | Diagnose | Recover |
|---|---|---|---|
| Site does not load | Browser error; frontend target unhealthy | SSH to the frontend server; `systemctl status nginx`; `sudo nginx -t`; check that the `build` folder exists | `sudo systemctl restart nginx`; if the build is missing, rerun the deployment (section 5) |
| API errors 502 or 504 | Designer cannot load products; backend target unhealthy | SSH to the backend server; `systemctl status universale-backend`; `journalctl -u universale-backend -n 200` | `sudo systemctl restart universale-backend`; fix the cause in the log first if it fails again |
| Backend stops at start | Service restarts three times within a minute, then stays down | Log shows a missing setting, e.g. the S3 bucket for storage (R-005) | Add the setting to `.env` or the systemd unit, `sudo systemctl daemon-reload`, restart; fix the deployment templates |
| Database unreachable | Lists empty or 500 errors while `/health` is healthy | Log shows MongoDB connection errors; check the Atlas cluster and its network access [TBC] | Restore Atlas access, then restart the backend so it connects again |
| Every visitor gets 429 | "Too many requests" for all users | Shared rate limit (I-017) | Restarting the backend clears the counters; the fix is in I-017 |
| Sign-in fails for everyone | 401 or 500 on `/api/auth/signin` | `GET /api/auth/health`; Cognito settings in the systemd unit | Correct the Cognito settings, `daemon-reload`, restart |
| Images and models do not load | Broken textures, or errors after the page has been open for an hour | Pre-signed links expire after one hour; check S3 access and the storage settings | Reload the page; correct the storage settings |
| AI generation fails | Error in the material catalogue | `503` means APIFrame is not configured; other codes come from APIFrame | Configure APIFrame, or check the account and credit with the supplier |
| Deployment failed | Pipeline job red | Pipeline log; Ansible output | Fix and push again; a failed run may leave a server without an application, because `/opt/universale` is wiped first |

## 5. Restart and Recovery

| Task | Steps |
|---|---|
| Restart the backend | `sudo systemctl restart universale-backend` - not `reload`: the backend does not handle the reload signal, so it stops and systemd starts it again after 10 seconds |
| Restart the frontend | `sudo nginx -t`, then `sudo systemctl restart nginx` |
| Redeploy | Push to `main`; the pipeline applies Terraform, then deploys both tiers. Note that it always deploys `main` and applies infrastructure changes without review (I-007) |
| Roll back | No build artefacts are kept: revert the change on `main` and redeploy [TBC] |
| Rebuild a server | Terraform recreates it; the pipeline deploys it. Cognito and MongoDB Atlas are outside Terraform (R-004, DEP-002) |
| Restore data | No backups in the code: MongoDB Atlas backups [TBC] (Q-009); S3 versioning on the assets bucket |

## 6. Escalation

| Level | Who | Contact |
|---|---|---|
| 1 | [TBC] | [TBC] |
| 2 | Main developer (see Stakeholders) | [TBC] |
| Supplier | AWS, MongoDB Atlas, APIFrame, Printful | Support portals of the accounts [TBC] |
| Mailbox | Support and alerts | `support@theuniversale.com` |

## 7. Traceability

| Document | Title | Link |
|---|---|---|
| AVUNI-005 | Implementation and Deployment | [AVUNI-005](../../UNI%20-%2002%20Architecture/UNI%20-%2001%20Current%20State%20Architecture/AVUNI-005%20-%20Implementation%20and%20Deployment.md) |
| ADRUNI-004 | EC2 Hosting With Terraform and Ansible | [ADRUNI-004](../../UNI%20-%2002%20Architecture/UNI%20-%2004%20Solution%20Design/ADRUNI-004%20-%20EC2%20Hosting%20With%20Terraform%20and%20Ansible.md) |
| CODE-universale@68e6d73 | `ansible/templates/universale-backend.service.j2`, `ansible/playbooks/`, `.github/workflows/main.yml` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
