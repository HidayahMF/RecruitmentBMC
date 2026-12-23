import type { HCBatchSummary, HCDashboardStats, HCAuthUser, HCLoginInput, HCUser } from "@/hc/types";

const HC_API_ROOT = "/api/v1/hc";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${HC_API_ROOT}${path}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  const body: unknown = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof body === "object" && body !== null && "message" in body && typeof body.message === "string"
      ? body.message
      : "Permintaan HC gagal.";
    throw new Error(message);
  }
  return body as T;
}

/** All HC requests are centralized here so components do not handle API details directly. */
export const hcApi = {
  login(input: HCLoginInput) {
    return request<{ user: HCAuthUser }>("/auth/login", { method: "POST", body: JSON.stringify(input) });
  },
  getSession() {
    return request<{ authenticated: boolean; user?: HCAuthUser }>("/auth/me");
  },
  logout() {
    return request<void>("/auth/logout", { method: "POST" });
  },
  getOverview() {
    return request<{ stats: HCDashboardStats; batches: HCBatchSummary[] }>("/overview");
  },
  getUsers() {
    return request<HCUser[]>("/users");
  },
};
