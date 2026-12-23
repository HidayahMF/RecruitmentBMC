import { config } from "../config/env.js";

const buckets = new Map();

function clientKey(request, scope) {
  const forwarded = request.headers["x-forwarded-for"];
  const address = typeof forwarded === "string" ? forwarded.split(",")[0].trim() : request.ip || request.socket.remoteAddress || "unknown";
  return `${scope}:${address}`;
}

export function authRateLimit(scope, max) {
  return (request, response, next) => {
    const key = clientKey(request, scope);
    const now = Date.now();
    const windowMs = config.rateLimit.windowSeconds * 1000;
    const current = buckets.get(key);
    if (!current || now >= current.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (current.count >= max) {
      response.setHeader("Retry-After", Math.ceil((current.resetAt - now) / 1000));
      return response.status(429).json({ message: "Terlalu banyak percobaan. Silakan coba lagi nanti." });
    }
    current.count += 1;
    return next();
  };
}
