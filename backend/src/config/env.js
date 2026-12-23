import "dotenv/config";

function booleanFromEnv(value, fallback) {
  if (value === undefined || value === "") return fallback;
  return value.toLowerCase() === "true";
}

function integerFromEnv(value, fallback) {
  const parsed = Number.parseInt(value || "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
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
  hc: Object.freeze({
    departmentId: process.env.HRIS_HC_DEPARTMENT_ID || "0300",
    nipColumn: process.env.HRIS_NIP_COLUMN || "nip",
    birthDateColumn: process.env.HRIS_BIRTH_DATE_COLUMN || "",
    nameColumn: process.env.HRIS_NAME_COLUMN || "",
    sessionSecret: process.env.HC_SESSION_SECRET || "",
    sessionTtlSeconds: integerFromEnv(process.env.HC_SESSION_TTL_SECONDS, 28800),
    cookieSecure: booleanFromEnv(process.env.HC_COOKIE_SECURE, process.env.APP_ENV === "production"),
    adminNips: (process.env.HC_ADMIN_NIPS || "").split(",").map((nip) => nip.trim()).filter(Boolean),
  }),
  applicant: Object.freeze({
    sessionTtlSeconds: integerFromEnv(process.env.APPLICANT_SESSION_TTL_SECONDS, 28800),
    cookieSecure: booleanFromEnv(process.env.APPLICANT_COOKIE_SECURE, process.env.APP_ENV === "production"),
    googleClientId: process.env.GOOGLE_CLIENT_ID || "",
  }),
  rateLimit: Object.freeze({
    windowSeconds: integerFromEnv(process.env.AUTH_RATE_LIMIT_WINDOW_SECONDS, 900),
    loginMax: integerFromEnv(process.env.AUTH_LOGIN_RATE_LIMIT_MAX, 10),
  }),
});

export function isDatabaseConfigured() {
  const { server, database, user, password } = config.database;
  return Boolean(server && database && user && password);
}

export function isHCAuthConfigured() {
  return isDatabaseConfigured() && Boolean(config.hc.birthDateColumn && config.hc.sessionSecret);
}

export function isApplicantAuthConfigured() {
  return isDatabaseConfigured() && Boolean(config.applicant.googleClientId);
}
