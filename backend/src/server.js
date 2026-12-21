import { createServer } from "node:http";
import { createApp } from "./app.js";
import { closeDatabasePool } from "./config/database.js";
import { config, isDatabaseConfigured } from "./config/env.js";

const app = createApp();
const server = createServer(app);

server.requestTimeout = 15000;
server.headersTimeout = 5000;
server.keepAliveTimeout = 60000;

server.listen(config.port, () => {
  console.log(`public API listening on :${config.port} (${config.environment})`);
  if (config.environment === "production" && !isDatabaseConfigured()) {
    console.warn("DB credentials are incomplete; database features are not enabled");
  }
});

let shuttingDown = false;
function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`${signal} received, shutting down`);
  server.close(async (error) => {
    await closeDatabasePool();
    if (error) {
      console.error("server shutdown error", error);
      process.exitCode = 1;
    }
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
