import { clearApplicantSession, readApplicantSession, setApplicantSession } from "../middleware/applicant-auth.js";
import { loginWithGoogle, logoutApplicant } from "../services/applicant-auth.service.js";

export async function loginWithGoogleCredential(request, response, next) {
  try {
    const result = await loginWithGoogle(request.body?.credential);
    setApplicantSession(response, result.token);
    response.status(200).json({ user: result.user });
  } catch (error) { next(error); }
}

export async function logout(request, response, next) {
  try {
    const session = await readApplicantSession(request);
    if (session) await logoutApplicant(session.sessionId);
    clearApplicantSession(response);
    response.status(204).end();
  } catch (error) { next(error); }
}

export async function me(request, response, next) {
  try {
    const session = await readApplicantSession(request);
    response.status(200).json({ authenticated: Boolean(session), user: session ? { id: session.id, name: session.name, email: session.email } : undefined });
  } catch (error) { next(error); }
}
