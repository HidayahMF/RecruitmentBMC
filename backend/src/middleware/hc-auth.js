import crypto from "node:crypto";
import { config, isHCAuthConfigured } from "../config/env.js";

const cookieName = "bmc_hc_session";

function unauthorized(message = "Autentikasi HC diperlukan.") {
  const error = new Error(message);
  error.status = 401;
  error.code = "HC_UNAUTHORIZED";
  return error;
}

function sessionPayload(user) {
  return Buffer.from(JSON.stringify({
    nip: user.nip,
    name: user.name,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + config.hc.sessionTtlSeconds,
  })).toString("base64url");
}

function signature(payload) {
  return crypto.createHmac("sha256", config.hc.sessionSecret).update(payload).digest("base64url");
}

function parseCookies(header = "") {
  return header.split(";").reduce((cookies, part) => {
    const separator = part.indexOf("=");
    if (separator < 0) return cookies;
    const key = part.slice(0, separator).trim();
    try {
      cookies[key] = decodeURIComponent(part.slice(separator + 1).trim());
    } catch {
      // Ignore malformed cookie values and let authentication fail closed.
    }
    return cookies;
  }, {});
}

export function setHCSignedSession(response, user) {
  const payload = sessionPayload(user);
  const value = `${payload}.${signature(payload)}`;
  const secure = config.hc.cookieSecure ? "; Secure" : "";
  response.setHeader("Set-Cookie", `${cookieName}=${encodeURIComponent(value)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${config.hc.sessionTtlSeconds}${secure}`);
}

export function clearHCSignedSession(response) {
  const secure = config.hc.cookieSecure ? "; Secure" : "";
  response.setHeader("Set-Cookie", `${cookieName}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0${secure}`);
}

export function readHCSignedSession(request) {
  if (!isHCAuthConfigured()) return null;
  const value = parseCookies(request.headers.cookie)[cookieName];
  if (!value) return null;
  const separator = value.lastIndexOf(".");
  if (separator <= 0) return null;
  const payload = value.slice(0, separator);
  const receivedSignature = value.slice(separator + 1);
  const expectedSignature = signature(payload);
  const receivedBuffer = Buffer.from(receivedSignature);
  const expectedBuffer = Buffer.from(expectedSignature);
  if (receivedBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(receivedBuffer, expectedBuffer)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!session.exp || session.exp <= Math.floor(Date.now() / 1000) || !session.nip) return null;
    return session;
  } catch {
    return null;
  }
}

export function requireHCAuth(request, _response, next) {
  if (!isHCAuthConfigured()) {
    const error = new Error("Autentikasi HC belum dikonfigurasi. Isi DB credentials, HRIS_BIRTH_DATE_COLUMN, dan HC_SESSION_SECRET.");
    error.status = 503;
    error.code = "HC_AUTH_NOT_CONFIGURED";
    return next(error);
  }
  const session = readHCSignedSession(request);
  if (!session) return next(unauthorized());
  request.hcUser = session;
  return next();
}
