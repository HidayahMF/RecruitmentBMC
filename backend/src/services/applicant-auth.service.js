import crypto from "node:crypto";
import { OAuth2Client } from "google-auth-library";
import sql from "mssql";
import { config, isApplicantAuthConfigured } from "../config/env.js";
import { getDatabasePool } from "../config/database.js";
import { createSessionToken, hashSessionToken } from "../middleware/applicant-auth.js";

const googleClient = new OAuth2Client(config.applicant.googleClientId || undefined);

function serviceError(message, status, code) {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  return error;
}

function validGoogleId(value) {
  return typeof value === "string" && value.length > 0 && value.length <= 255;
}

function displayNameFromGoogle(payload) {
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const givenName = typeof payload.given_name === "string" ? payload.given_name.trim() : "";
  return (name || givenName || payload.email.split("@")[0]).slice(0, 150);
}

async function verifyGoogleCredential(credential) {
  if (!isApplicantAuthConfigured()) throw serviceError("Google Sign-In pelamar belum dikonfigurasi.", 503, "APPLICANT_AUTH_NOT_CONFIGURED");
  if (typeof credential !== "string" || credential.length < 32 || credential.length > 8192 || credential.split(".").length !== 3) {
    throw serviceError("Credential Google tidak valid.", 400, "INVALID_GOOGLE_CREDENTIAL");
  }
  let ticket;
  try {
    ticket = await googleClient.verifyIdToken({ idToken: credential, audience: config.applicant.googleClientId });
  } catch {
    throw serviceError("Credential Google tidak valid atau sudah kedaluwarsa.", 401, "INVALID_GOOGLE_CREDENTIAL");
  }
  const payload = ticket.getPayload();
  if (!payload || payload.iss !== "https://accounts.google.com" && payload.iss !== "accounts.google.com") throw serviceError("Issuer Google tidak valid.", 401, "INVALID_GOOGLE_ISSUER");
  if (payload.aud !== config.applicant.googleClientId || !payload.sub || !validGoogleId(payload.sub)) throw serviceError("Audience atau subject Google tidak valid.", 401, "INVALID_GOOGLE_AUDIENCE");
  if (payload.exp === undefined || payload.exp <= Math.floor(Date.now() / 1000)) throw serviceError("Credential Google sudah kedaluwarsa.", 401, "EXPIRED_GOOGLE_CREDENTIAL");
  if (payload.email_verified !== true || typeof payload.email !== "string") throw serviceError("Email Google belum terverifikasi.", 403, "GOOGLE_EMAIL_NOT_VERIFIED");
  const email = payload.email.trim().toLowerCase();
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw serviceError("Email Google tidak valid.", 401, "INVALID_GOOGLE_EMAIL");
  return { googleSubject: payload.sub, email, name: displayNameFromGoogle({ ...payload, email }) };
}

export async function loginWithGoogle(credential) {
  const identity = await verifyGoogleCredential(credential);
  let pool;
  try {
    pool = await getDatabasePool();
  } catch (error) {
    const wrapped = serviceError("Layanan akun pelamar sedang mengalami kendala. Silakan coba lagi.", 500, "APPLICANT_DATABASE_UNAVAILABLE");
    wrapped.cause = error;
    throw wrapped;
  }
  const byGoogle = await pool.request()
    .input("googleSubject", sql.NVarChar(255), identity.googleSubject)
    .query("SELECT TOP (1) id, name, email, google_subject, password_hash, email_verified_at FROM [applicant_accounts] WHERE deactivated_at IS NULL AND google_subject = @googleSubject");
  const byEmail = byGoogle.recordset[0] ? { recordset: [] } : await pool.request()
    .input("email", sql.NVarChar(254), identity.email)
    .query("SELECT TOP (1) id, name, email, google_subject, password_hash, email_verified_at FROM [applicant_accounts] WHERE deactivated_at IS NULL AND email = @email");
  const account = byGoogle.recordset[0] || byEmail.recordset[0];
  let applicantId;
  if (!account) {
    applicantId = crypto.randomUUID();
    await pool.request()
      .input("id", sql.UniqueIdentifier, applicantId)
      .input("name", sql.NVarChar(150), identity.name)
      .input("email", sql.NVarChar(254), identity.email)
      .input("googleSubject", sql.NVarChar(255), identity.googleSubject)
      .query("INSERT INTO [applicant_accounts] (id, name, email, google_subject, email_verified_at) VALUES (@id, @name, @email, @googleSubject, SYSUTCDATETIME())");
  } else {
    if (account.google_subject && account.google_subject !== identity.googleSubject) throw serviceError("Akun Google ini tidak dapat dikaitkan dengan akun pelamar tersebut.", 409, "GOOGLE_ACCOUNT_CONFLICT");
    if (!account.google_subject && account.password_hash) throw serviceError("Akun dengan email ini memerlukan proses linking yang disetujui administrator.", 409, "GOOGLE_ACCOUNT_LINK_REQUIRES_REVIEW");
    applicantId = account.id;
    await pool.request()
      .input("id", sql.UniqueIdentifier, applicantId)
      .input("googleSubject", sql.NVarChar(255), identity.googleSubject)
      .input("name", sql.NVarChar(150), identity.name)
      .query("UPDATE [applicant_accounts] SET google_subject = @googleSubject, email_verified_at = COALESCE(email_verified_at, SYSUTCDATETIME()), name = CASE WHEN name = '' THEN @name ELSE name END, updated_at = SYSUTCDATETIME() WHERE id = @id");
  }
  const token = createSessionToken();
  await pool.request()
    .input("applicantId", sql.UniqueIdentifier, applicantId)
    .input("tokenHash", sql.Char(64), hashSessionToken(token))
    .input("expiresAt", sql.DateTime2, new Date(Date.now() + config.applicant.sessionTtlSeconds * 1000))
    .query("INSERT INTO [applicant_sessions] (applicant_id, token_hash, expires_at) VALUES (@applicantId, @tokenHash, @expiresAt)");
  return { token, user: { id: applicantId, name: account?.name || identity.name, email: account?.email || identity.email } };
}

export async function logoutApplicant(sessionId) {
  if (!sessionId) return;
  await (await getDatabasePool()).request().input("id", sql.BigInt, sessionId).query("UPDATE [applicant_sessions] SET revoked_at = SYSUTCDATETIME() WHERE id = @id AND revoked_at IS NULL");
}
