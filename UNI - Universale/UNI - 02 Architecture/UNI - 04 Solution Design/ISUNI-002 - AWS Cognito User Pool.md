---
id: "ISUNI-002"
title: "AWS Cognito User Pool"
type: interface-specification
status: Draft
version: "0.1"
owner: "TBD"
last_updated: "2026-11-29"
sources: ["CSAUNI-001", "CODE-universale@68e6d73"]
related: ["ISUNI-001", "ADRUNI-002"]
---

# ISUNI-002 - AWS Cognito User Pool

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | 2026-11-29 | AI (Senior System Architect) | Initial draft, reverse engineered from the Cognito service and Terraform | CSAUNI-001, CODE-universale@68e6d73 |

## 1. Purpose

How the Universale Backend API uses an AWS Cognito user pool for registration, sign-in, password reset and user lists. The browser never talks to Cognito; the backend calls it on the browser's behalf ([ADRUNI-002](ADRUNI-002%20-%20AWS%20Cognito%20Behind%20a%20Backend%20Auth%20Proxy.md)).

## 2. Interface Overview

| Item | Value |
|---|---|
| **Provider** | AWS Cognito user pool, region `AWS_REGION` (default `eu-west-3`); created by hand, not by Terraform (R-004) |
| **Consumer** | Universale Backend API, `universale-backend/src/services/cognito.service.ts` |
| **Pattern** | Synchronous API |
| **Protocol** | AWS SDK for JavaScript 3, Cognito Identity Provider client, over HTTPS |
| **Frequency and volume** | One or two calls per account action; volumes [TBC] (Q-015) |
| **Authentication** | App client ID with client secret: each user call carries a secret hash computed from the user name, client ID and secret. Administrator calls are signed with the server's AWS credentials, by default the shared EC2 IAM role (AVUNI-005) |

Configuration comes from `COGNITO_USER_POOL_ID`, `COGNITO_CLIENT_ID`, `COGNITO_CLIENT_SECRET` and `AWS_REGION`, set from pipeline secrets in the backend's `.env` and in the environment of the systemd unit `universale-backend.service`; the client secret only in the unit.

## 3. Sequence

Sign-in through the backend.

```mermaid
sequenceDiagram
    participant FE as Universale Web Frontend
    participant BE as Universale Backend API
    participant CG as AWS Cognito
    FE->>BE: POST /api/auth/signin with user name and password
    BE->>BE: Compute the secret hash
    BE->>CG: InitiateAuth, flow USER_PASSWORD_AUTH
    alt Password accepted
        CG-->>BE: Access, ID and refresh token
        BE-->>FE: Tokens and user details
    else Challenge, e.g. new password required
        CG-->>BE: Challenge name and session
        BE-->>FE: Challenge
        FE->>BE: POST /api/auth/respond-challenge
        BE->>CG: AdminRespondToAuthChallenge
        CG-->>BE: Tokens
        BE-->>FE: Tokens
    else Wrong password or unconfirmed user
        CG-->>BE: NotAuthorizedException or UserNotConfirmedException
        BE-->>FE: 401
    end
```

## 4. Operations or Messages

| Operation | Method and path, or topic | Description |
|---|---|---|
| Register | `SignUp` | Attributes `email`, `given_name`, `family_name` |
| Confirm registration | `ConfirmSignUp` | Code from the email |
| Resend code | `ResendConfirmationCode` | - |
| Sign in | `InitiateAuth` with `USER_PASSWORD_AUTH` | Also called straight after `SignUp` |
| Answer a challenge | `AdminRespondToAuthChallenge` | Administrator API, signed with AWS credentials |
| Current user, verify token | `GetUser` | Access token from the caller; used instead of verifying the JWT |
| Get a user | `AdminGetUser` | Administrator API |
| List users | `ListUsers` | All users, or filtered by email |
| Forgot password | `ForgotPassword` | Sends a code |
| Reset password | `ConfirmForgotPassword` | Code and new password |

The service also wraps `AdminInitiateAuth`, `AdminCreateUser`, `AdminSetUserPassword`, `AdminDeleteUser`, `AdminConfirmSignUp`, `AdminDisableUser`, `AdminEnableUser` and `AdminUpdateUserAttributes`; no route calls them (I-012).

## 5. Data Structure

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| `email` | string | Yes | Email address | Cognito attribute; whether it is the user name is [TBC] (Q-003) |
| `given_name`, `family_name` | string | [TBC] | First and last name | Cognito attributes |
| `custom:role` | string | [TBC] | `user` or `admin`, read by the unused authorisation middleware and shown in the frontend menu | Whether the pool defines it, and who sets it, is [TBC] (Q-003, Q-004) |
| Tokens | JWT | - | Access, ID and refresh token, `ExpiresIn` | Returned to the browser and kept in `localStorage` (I-015) |

### 5.1 Pool Settings in Code

The unused Terraform module `terraform/modules/cognito` shows what was intended. It cannot be the live pool, because it creates an app client without a secret while the backend needs one.

| Setting | Module value |
|---|---|
| User name | Email, auto-verified, confirmation by code |
| Password | At least 8 characters, no other rules |
| Required attributes | `email`, `given_name`, `family_name`; no `custom:role` |
| Auth flows | User password, refresh token, SRP |
| Token validity | Access and ID token 1, refresh token 30, in Cognito's default units (hours, days) |

## 6. Error Handling

| Code | Condition | Behaviour | Retry |
|---|---|---|---|
| 409 | `UsernameExistsException` | Registration refused | No |
| 400 | `InvalidPasswordException`, `CodeMismatchException`, `ExpiredCodeException`, missing fields | Message to the user | After correction |
| 401 | `NotAuthorizedException`, `UserNotConfirmedException`, `InvalidTokenException` | Message to the user | After correction |
| 404 | `UserNotFoundException` | Message to the user; at sign-in this tells a caller whether an account exists, and the user name is written to the log | No |
| 500 | Missing configuration or other Cognito error | Generic error | No |

## 7. Non-Functional Requirements

| Requirement | Approach |
|---|---|
| Secret handling | Client secret in the systemd unit, with a hard-coded fallback value in the deployment playbook (I-001); the generated secret hash and the secret's length are written to the log (I-004) |
| Least privilege | The shared IAM role allows Cognito administration on both servers, including the frontend server (I-008) |
| Reproducibility | Pool created by hand; settings and environments [TBC] (R-004, Q-003) |
| Token checks | No signature check of tokens in the backend; every check is a `GetUser` call |

## 8. Traceability

| Document | Title | Link |
|---|---|---|
| CSAUNI-001 | Universale Platform | [CSAUNI-001](../UNI%20-%2001%20Current%20State%20Architecture/CSAUNI-001%20-%20Universale%20Platform.md) |
| CODE-universale@68e6d73 | `universale-backend/src/services/cognito.service.ts`, `controllers/auth.controller.ts`, `terraform/modules/cognito/`, `terraform/modules/iam/` | [Project Context](../../UNI%20-%2000%20Project/Project%20Context.md) section 3 |
