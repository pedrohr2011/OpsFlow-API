# OpsFlow API

OpsFlow API is a reliable webhook and job orchestration service for business automations.

## Problem

Automation workflows fail when external APIs are slow, duplicated webhooks arrive, or retries are not tracked. OpsFlow models the core backend behavior behind resilient operations: idempotency, job states, retry scheduling, logs, and dead-letter handling.

## Demo Flow

```bash
npm test
node src/server.js
```

Then post a webhook event:

```bash
curl -X POST http://localhost:3000/webhooks -H "content-type: application/json" -d "{\"idempotencyKey\":\"evt-1\",\"type\":\"crm.lead.created\",\"payload\":{\"leadId\":\"L1\"}}"
```

## Architecture

- `jobStore.js` stores jobs and enforces idempotency.
- `retryPolicy.js` calculates retry delays and dead-letter rules.
- `handlers.js` processes jobs and records state transitions.
- `server.js` exposes minimal HTTP endpoints for health, ingestion, and job listing.

## Tech Stack

Node.js 24, ES modules, built-in HTTP server, built-in `node:test`, and an architecture that can be extended to PostgreSQL, queues, and external providers.

## Local Setup

```bash
cd OpsFlow-API
npm test
```

## What This Demonstrates

- Backend API design
- Idempotent webhook ingestion
- Retry and dead-letter thinking
- Structured operational logs
- Automation infrastructure for external integrations

## Roadmap

- Add PostgreSQL persistence.
- Add OpenAPI document generation.
- Add worker process separation.
- Add authentication for webhook sources.

See also: [Portuguese README](README.pt-BR.md).
