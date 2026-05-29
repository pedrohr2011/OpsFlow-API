export function nextRetryDelay(attempt) {
  return 1000 * 2 ** Math.max(0, attempt - 1);
}

export function shouldDeadLetter(job, maxAttempts = job.maxAttempts ?? 3) {
  return job.attempts >= maxAttempts;
}
