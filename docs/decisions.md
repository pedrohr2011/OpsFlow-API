# Engineering Decisions

## In-memory first release

The first release uses an in-memory store so reviewers can run tests immediately. The store interface keeps persistence replaceable by PostgreSQL or Redis later.

## Idempotency as a core behavior

Webhook duplication is common in real integrations. Idempotency is tested as a first-class behavior, not treated as an implementation detail.
