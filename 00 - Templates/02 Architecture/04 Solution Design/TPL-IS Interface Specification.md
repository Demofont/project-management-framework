---
id: "IS{{ID_CODE}}-{{NNN}}"
title: "{{Interface name}}"
type: interface-specification
status: Draft                   # Draft | In Review | Approved | Superseded
version: "0.1"
owner: "{{Name}}"
last_updated: "{{YYYY-MM-DD}}"
sources: ["SD{{ID_CODE}}-{{NNN}}", "BR{{ID_CODE}}-{{NNN}}"]
related: ["TS{{ID_CODE}}-{{NNN}}"]
---

# IS{{ID_CODE}}-{{NNN}} - {{Interface name}}

## Document Control

| Version | Date | Author | Change | Sources |
|---|---|---|---|---|
| 0.1 | {{YYYY-MM-DD}} | {{Name}} | Initial draft | SD{{ID_CODE}}-{{NNN}} |

## 1. Purpose

<!-- What this interface exchanges, between whom, and why. -->

{{Purpose}}

## 2. Interface Overview

| Item | Value |
|---|---|
| **Provider** | {{System}} |
| **Consumer** | {{System}} |
| **Pattern** | {{Synchronous API, asynchronous message, file or batch}} |
| **Protocol** | {{REST over HTTPS, AMQP, SFTP...}} |
| **Frequency and volume** | {{e.g. real-time, about 2,000 calls per day}} |
| **Authentication** | {{OAuth2 client credentials, mTLS...}} |

## 3. Sequence

Main exchange between {{Consumer}} and {{Provider}}.

```mermaid
sequenceDiagram
    participant consumer as {{Consumer}}
    participant provider as {{Provider}}

    consumer->>provider: {{Request}}
    provider-->>consumer: {{Response}}
```

## 4. Operations or Messages

| Operation | Method and path, or topic | Description |
|---|---|---|
| {{Operation}} | {{POST /resource}} | {{Description}} |

## 5. Data Structure

| Field | Type | Required | Description | Validation or mapping |
|---|---|---|---|---|
| {{field}} | {{string}} | {{Yes}} | {{Description}} | {{Rule or source field}} |

## 6. Error Handling

| Code | Condition | Behaviour | Retry |
|---|---|---|---|
| {{400}} | {{Condition}} | {{Behaviour}} | {{No}} |

## 7. Non-Functional Requirements

| Requirement | Approach |
|---|---|
| {{NFR-05}} | {{Timeouts, throughput, availability}} |

## 8. Traceability

<!-- Every document this specification was generated from, with a relative link to it. -->

| Document | Title | Link |
|---|---|---|
| SD{{ID_CODE}}-{{NNN}} | {{Solution}} | {{Relative link}} |
