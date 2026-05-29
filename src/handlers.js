import { nextRetryDelay, shouldDeadLetter } from "./retryPolicy.js";

export async function processJob(store, jobId, handler) {
  const job = store.get(jobId);
  if (!job) {
    throw new Error(`job ${jobId} was not found`);
  }

  job.state = "running";
  job.attempts += 1;
  job.logs.push({ level: "info", message: "job running" });

  try {
    job.result = await handler(job);
    job.state = "succeeded";
    job.logs.push({ level: "info", message: "job succeeded" });
  } catch (error) {
    if (shouldDeadLetter(job)) {
      job.state = "dead_letter";
      job.logs.push({ level: "error", message: error.message });
      job.logs.push({ level: "error", message: "job moved to dead letter" });
    } else {
      job.state = "failed";
      job.nextRetryInMs = nextRetryDelay(job.attempts);
      job.logs.push({ level: "warn", message: error.message });
      job.logs.push({ level: "info", message: `retry scheduled in ${job.nextRetryInMs}ms` });
    }
  }

  return store.save(job);
}
