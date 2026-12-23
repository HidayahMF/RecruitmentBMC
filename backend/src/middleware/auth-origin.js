import { config } from "../config/env.js";

/**
 * State-changing applicant auth requests are same-origin by design. Browsers
 * normally send Origin for these requests; allowing absent Origin preserves
 * direct API clients and the node test suite without weakening browser CORS.
 */
export function requireAllowedAuthOrigin(request, _response, next) {
  const origin = request.headers.origin;
  if (!origin || config.allowedOrigins.includes(origin)) return next();
  const error = new Error("Origin autentikasi tidak diizinkan.");
  error.status = 403;
  error.code = "AUTH_ORIGIN_NOT_ALLOWED";
  return next(error);
}
