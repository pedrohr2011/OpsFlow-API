import http from "node:http";
import { createJobStore } from "./jobStore.js";

export function createServer(store = createJobStore()) {
  return http.createServer(async (request, response) => {
    if (request.method === "GET" && request.url === "/health") {
      return sendJson(response, 200, { status: "ok" });
    }
    if (request.method === "GET" && request.url === "/jobs") {
      return sendJson(response, 200, { jobs: store.all() });
    }
    if (request.method === "POST" && request.url === "/webhooks") {
      const body = await readJson(request);
      const job = store.ingest(body);
      return sendJson(response, 202, job);
    }
    return sendJson(response, 404, { error: "not_found" });
  });
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "content-type": "application/json" });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf-8") || "{}");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, () => {
    console.log(`OpsFlow API listening on ${port}`);
  });
}
