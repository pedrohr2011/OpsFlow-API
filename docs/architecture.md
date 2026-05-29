# Architecture

OpsFlow API is split into an ingestion layer, a job store, retry rules, and a processor.

1. `/webhooks` receives an event with an idempotency key.
2. `jobStore` returns an existing job for duplicate keys or creates a queued job.
3. `processJob` moves a job through running, succeeded, failed, or dead-letter states.
4. `retryPolicy` centralizes retry timing and exhaustion rules.

## Boundaries

- The server handles HTTP only.
- The store owns job state.
- The handler owns transitions and logs.
- The retry policy owns timing decisions.

## Failure Handling

Failures are recorded in job logs. A job that reaches its maximum attempts moves to `dead_letter` so operators can inspect it instead of losing the event.
