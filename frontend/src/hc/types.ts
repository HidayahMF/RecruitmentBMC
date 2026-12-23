export type HCSection = "overview" | "recruitment" | "batches" | "candidates" | "links" | "users" | "audit";

export type HCUserRole = "admin" | "viewer";

export interface HCUser {
  id: string;
  name: string;
  email: string;
  role: HCUserRole;
  status: "active" | "inactive";
}

export interface HCApiErrorShape {
  message: string;
  code?: string;
}

export interface HCLoginInput {
  nip: string;
  password: string;
}

export interface HCAuthUser {
  nip: string;
  name: string;
  role: HCUserRole;
  exp?: number;
}

export interface HCDashboardStats {
  activeRecruitments: number;
  totalCandidates: number;
  submittedBiodata: number;
  draftBiodata: number;
  notStarted: number;
}

export interface HCBatchSummary {
  id: string;
  name: string;
  recruitmentName: string;
  candidateCount: number;
  completedCount: number;
  status: "draft" | "active" | "archived";
}
