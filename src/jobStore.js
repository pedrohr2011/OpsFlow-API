import { randomUUID } from "node:crypto";

export function createJobStore(options = {}) {
  const maxAttempts = options.maxAttempts ?? 3;
  const jobs = new Map();
  const idempotencyIndex = new Map();

  function ingest(event) {
    if (idempotencyIndex.has(event.idempotencyKey)) {
      return jobs.get(idempotencyIndex.get(event.idempotencyKey));
    }
    const job = {
      id: randomUUID(),
      idempotencyKey: event.idempotencyKey,
      type: event.type,
      payload: event.payload ?? {},
      state: "queued",
      attempts: 0,
      maxAttempts,
      logs: [{ level: "info", message: "job queued" }],
      result: null,
    };
    jobs.set(job.id, job);
    idempotencyIndex.set(event.idempotencyKey, job.id);
    return job;
  }

  function get(id) {
    return jobs.get(id);
  }

  function save(job) {
    jobs.set(job.id, job);
    return job;
  }

  function all() {
    return Array.from(jobs.values());
  }

  return { ingest, get, save, all };
}
