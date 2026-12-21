import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createServer } from "node:http";
import { createApp } from "../src/app.js";

let server;
let baseUrl;

before(async () => {
  server = createServer(createApp());
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

test("health endpoint preserves the Go response", async () => {
  const response = await fetch(`${baseUrl}/healthz`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    service: "bmc-recruitment-public-api",
  });
});

test("readiness endpoint preserves the Go response", async () => {
  const response = await fetch(`${baseUrl}/readyz`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ready" });
});

test("opportunities endpoint preserves the Go response", async () => {
  const response = await fetch(`${baseUrl}/api/v1/opportunities`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    items: [],
    message: "opportunities endpoint is ready",
  });
});
