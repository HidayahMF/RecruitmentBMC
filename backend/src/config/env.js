import "dotenv/config";

function booleanFromEnv(value, fallback) {
  if (value === undefined || value === "") return fallback;
  return value.toLowerCase() === "true";
}

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export const config = Object.freeze({
  port: Number.parseInt(process.env.API_PORT || "8080", 10),
  environment: process.env.APP_ENV || "development",
  allowedOrigins,
  database: Object.freeze({
    server: process.env.DB_HOST || "",
    port: Number.parseInt(process.env.DB_PORT || "1433", 10),
    database: process.env.DB_NAME || "",
    user: process.env.DB_USER || "",
    password: process.env.DB_PASSWORD || "",
    encrypt: booleanFromEnv(process.env.DB_ENCRYPT, true),
    trustServerCertificate: booleanFromEnv(process.env.DB_TRUST_SERVER_CERTIFICATE, false),
  }),
});

export function isDatabaseConfigured() {
  const { server, database, user, password } = config.database;
  return Boolean(server && database && user && password);
}
