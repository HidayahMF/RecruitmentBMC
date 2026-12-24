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

test("opportunities endpoint reports missing database configuration safely", async () => {
  const response = await fetch(`${baseUrl}/api/v1/opportunities`);
  const body = await response.json();
  if (response.status === 503) {
    assert.deepEqual(body, { message: "Data recruitment belum tersedia karena database belum dikonfigurasi." });
  } else {
    assert.equal(response.status, 200);
    assert.ok(Array.isArray(body.items));
  }
});

test("applicant session endpoint is separate from HC and is anonymous by default", async () => {
  const response = await fetch(`${baseUrl}/api/v1/auth/me`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { authenticated: false });
});

test("Google applicant login rejects empty or frontend-supplied identity values", async () => {
  const response = await fetch(`${baseUrl}/api/v1/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential: "frontend-supplied-email@example.com" }),
  });
  assert.ok(response.status >= 400 && response.status < 500);
  assert.match((await response.json()).message, /credential google/i);
});

test("Google applicant login rejects a malformed JWT before token verification", async () => {
  const response = await fetch(`${baseUrl}/api/v1/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential: "header.payload" }),
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).message, /credential google/i);
});

test("application resources require the separate applicant session", async () => {
  const listResponse = await fetch(`${baseUrl}/api/v1/applications`);
  assert.equal(listResponse.status, 401);
  const response = await fetch(`${baseUrl}/api/v1/applications/bmc-recruitment-2027`);
  assert.equal(response.status, 401);
});
