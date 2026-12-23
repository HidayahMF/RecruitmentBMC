import { config, isHCAuthConfigured } from "../config/env.js";
import { authenticateHCEmployee } from "../services/hc-auth.service.js";
import { clearHCSignedSession, readHCSignedSession, setHCSignedSession } from "../middleware/hc-auth.js";

export async function loginHC(request, response, next) {
  try {
    const user = await authenticateHCEmployee(request.body || {});
    setHCSignedSession(response, user);
    response.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}

export function getHCSession(request, response) {
  if (!isHCAuthConfigured()) return response.status(503).json({ message: "Autentikasi HC belum dikonfigurasi.", code: "HC_AUTH_NOT_CONFIGURED" });
  const user = readHCSignedSession(request);
  if (!user) return response.status(200).json({ authenticated: false });
  return response.status(200).json({ authenticated: true, user });
}

export function logoutHC(_request, response) {
  clearHCSignedSession(response);
  return response.status(204).end();
}

export function hcAuthConfig(_request, response) {
  return response.status(200).json({ configured: isHCAuthConfigured(), departmentId: config.hc.departmentId });
}
