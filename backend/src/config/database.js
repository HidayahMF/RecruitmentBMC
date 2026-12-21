import sql from "mssql";
import { config, isDatabaseConfigured } from "./env.js";

let poolPromise;

function databaseOptions() {
  const { server, port, database, user, password, encrypt, trustServerCertificate } = config.database;
  return {
    server,
    port,
    database,
    user,
    password,
    options: { encrypt, trustServerCertificate },
    pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
    connectionTimeout: 5000,
    requestTimeout: 15000,
  };
}

export function getDatabasePool() {
  if (!isDatabaseConfigured()) {
    throw new Error("Database is not configured. Set DB_HOST, DB_NAME, DB_USER, and DB_PASSWORD.");
  }
  poolPromise ??= sql.connect(databaseOptions()).catch((error) => {
    poolPromise = undefined;
    throw error;
  });
  return poolPromise;
}

export async function closeDatabasePool() {
  if (!poolPromise) return;
  const pool = await poolPromise.catch(() => undefined);
  poolPromise = undefined;
  if (pool) await pool.close();
}
