import assert from "node:assert/strict";
import test from "node:test";

import { createJobStore } from "../src/jobStore.js";
import { nextRetryDelay, shouldDeadLetter } from "../src/retryPolicy.js";
import { processJob } from "../src/handlers.js";

test("ingests webhook events idempotently", () => {
  const store = createJobStore();

  const first = store.ingest({ idempotencyKey: "evt-1", type: "crm.lead.created", payload: { leadId: "L1" } });
  const second = store.ingest({ idempotencyKey: "evt-1", type: "crm.lead.created", payload: { leadId: "L1" } });

  assert.equal(first.id, second.id);
  assert.equal(store.all().length, 1);
  assert.equal(first.state, "queued");
});

test("moves successful jobs through running and succeeded states", async () => {
  const store = createJobStore();
  const job = store.ingest({ idempotencyKey: "evt-2", type: "email.send", payload: { to: "ana@example.com" } });

  const result = await processJob(store, job.id, async () => ({ providerId: "msg-1" }));

  assert.equal(result.state, "succeeded");
  assert.equal(result.logs.at(-1).message, "job succeeded");
});

test("records failures and moves exhausted jobs to dead letter", async () => {
  const store = createJobStore({ maxAttempts: 2 });
  const job = store.ingest({ idempotencyKey: "evt-3", type: "crm.sync", payload: {} });

  await processJob(store, job.id, async () => {
    throw new Error("crm unavailable");
  });
  const failed = await processJob(store, job.id, async () => {
    throw new Error("crm unavailable");
  });

  assert.equal(failed.state, "dead_letter");
  assert.equal(failed.attempts, 2);
  assert.equal(shouldDeadLetter(failed, 2), true);
});

test("uses exponential retry delays", () => {
  assert.equal(nextRetryDelay(1), 1000);
  assert.equal(nextRetryDelay(3), 4000);
});
