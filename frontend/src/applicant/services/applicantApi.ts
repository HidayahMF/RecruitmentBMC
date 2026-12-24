export interface ApplicantUser {
  id: string;
  name: string;
  email: string;
}

const API_ROOT = "/api/v1/auth";
const APPLICATION_API_ROOT = "/api/v1/applications";
const OPPORTUNITY_API_ROOT = "/api/v1/opportunities";

export type ApplicantRecruitment = {
  id: string;
  title: string;
  status: "active" | "upcoming" | "closed" | string;
  application_start_at: string | null;
  application_end_at: string | null;
  position?: string | null;
  location?: string | null;
};

export type ApplicantApplicationSummary = {
  id: string;
  recruitmentId: string;
  recruitment: { title: string; position: string | null };
  status: "draft" | "submitted";
  createdAt: string | null;
  updatedAt: string | null;
  submittedAt: string | null;
};

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_ROOT}${path}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  const body: unknown = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof body === "object" && body !== null && "message" in body && typeof body.message === "string"
      ? body.message
      : "Permintaan akun gagal.";
    throw new Error(message);
  }
  return body as T;
}

async function applicationRequest<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${APPLICATION_API_ROOT}${path}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  const body: unknown = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof body === "object" && body !== null && "message" in body && typeof body.message === "string" ? body.message : "Permintaan lamaran gagal.";
    const error = new Error(message);
    (error as Error & { status?: number }).status = response.status;
    throw error;
  }
  return body as T;
}

async function opportunityRequest<T>(path = "", options?: RequestInit): Promise<T> {
  const response = await fetch(`${OPPORTUNITY_API_ROOT}${path}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  const body: unknown = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof body === "object" && body !== null && "message" in body && typeof body.message === "string"
      ? body.message
      : "Daftar recruitment belum dapat dimuat.";
    const error = new Error(message);
    (error as Error & { status?: number }).status = response.status;
    throw error;
  }
  return body as T;
}

export const applicantApi = {
  loginWithGoogle(credential: string) {
    return request<{ user: ApplicantUser }>("/google", { method: "POST", body: JSON.stringify({ credential }) });
  },
  logout() {
    return request<void>("/logout", { method: "POST" });
  },
  me() {
    return request<{ authenticated: boolean; user?: ApplicantUser }>("/me");
  },
  listRecruitments() {
    return opportunityRequest<{ items: ApplicantRecruitment[]; message?: string }>();
  },
  listApplications(limit = 50) {
    return applicationRequest<{ items: ApplicantApplicationSummary[]; hasMore: boolean; limit: number }>(`/?limit=${limit}`);
  },
  getApplication(recruitmentId: string) {
    return applicationRequest<{ recruitment: ApplicantRecruitment; application: ApplicantApplication | null }>(`/${encodeURIComponent(recruitmentId)}`);
  },
  saveDraft(recruitmentId: string, draft: ApplicantDraft) {
    return applicationRequest<{ application: ApplicantApplication | null }>(`/${encodeURIComponent(recruitmentId)}/draft`, { method: "PUT", body: JSON.stringify(draft) });
  },
  submitApplication(recruitmentId: string, draft: ApplicantDraft) {
    return applicationRequest<{ application: ApplicantApplication | null; alreadySubmitted: boolean }>(`/${encodeURIComponent(recruitmentId)}/submit`, { method: "POST", body: JSON.stringify(draft) });
  },
};

export type ApplicantDraft = {
  sections: Record<"dataDiri" | "alamatKontak" | "pendidikan" | "pengalamanKerja", string>;
  truthDeclaration: boolean;
};

export type ApplicantApplication = {
  id: string;
  recruitmentId: string;
  status: "draft" | "submitted";
  draft: ApplicantDraft;
  submittedAt?: string;
};
