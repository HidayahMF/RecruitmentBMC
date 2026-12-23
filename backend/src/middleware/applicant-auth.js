import crypto from "node:crypto";
import sql from "mssql";
import { config, isApplicantAuthConfigured } from "../config/env.js";
import { getDatabasePool } from "../config/database.js";

const cookieName = "bmc_applicant_session";

function unauthorized(message = "Autentikasi pelamar diperlukan.") {
  const error = new Error(message);
  error.status = 401;
  error.code = "APPLICANT_UNAUTHORIZED";
  return error;
}

function parseCookies(header = "") {
  return header.split(";").reduce((cookies, part) => {
    const separator = part.indexOf("=");
    if (separator < 0) return cookies;
    const key = part.slice(0, separator).trim();
    try {
      cookies[key] = decodeURIComponent(part.slice(separator + 1).trim());
    } catch {
      // Malformed cookies fail closed.
    }
    return cookies;
  }, {});
}

export function hashSessionToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function createSessionToken() {
  return crypto.randomBytes(32).toString("hex");
}

export function hashOneTimeToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function createOneTimeToken() {
  return crypto.randomBytes(32).toString("base64url");
}

export function setApplicantSession(response, token) {
  const secure = config.applicant.cookieSecure ? "; Secure" : "";
  response.setHeader("Set-Cookie", `${cookieName}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${config.applicant.sessionTtlSeconds}${secure}`);
}

export function clearApplicantSession(response) {
  const secure = config.applicant.cookieSecure ? "; Secure" : "";
  response.setHeader("Set-Cookie", `${cookieName}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0${secure}`);
}

export function readApplicantSessionToken(request) {
  return parseCookies(request.headers.cookie)[cookieName] || null;
}

export async function readApplicantSession(request) {
  if (!isApplicantAuthConfigured()) return null;
  const token = readApplicantSessionToken(request);
  if (!token) return null;
  const result = await (await getDatabasePool()).request()
    .input("tokenHash", sql.Char(64), hashSessionToken(token))
    .query(`
      SELECT TOP (1) s.id, a.id AS applicant_id, a.name, a.email
      FROM [applicant_sessions] s
      INNER JOIN [applicant_accounts] a ON a.id = s.applicant_id
      WHERE s.token_hash = @tokenHash
        AND s.revoked_at IS NULL
        AND s.expires_at > SYSUTCDATETIME()
        AND a.email_verified_at IS NOT NULL
    `);
  const session = result.recordset[0];
  return session ? { sessionId: session.id, id: session.applicant_id, name: session.name, email: session.email } : null;
}

export async function requireApplicantAuth(request, _response, next) {
  try {
    if (!isApplicantAuthConfigured()) {
       const error = new Error("Autentikasi pelamar belum dikonfigurasi. Isi database dan GOOGLE_CLIENT_ID.");
      error.status = 503;
      error.code = "APPLICANT_AUTH_NOT_CONFIGURED";
      return next(error);
    }
    const session = await readApplicantSession(request);
    if (!session) return next(unauthorized());
    request.applicant = session;
    return next();
  } catch (error) {
    return next(error);
  }
}
