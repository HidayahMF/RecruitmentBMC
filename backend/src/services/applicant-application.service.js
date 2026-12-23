import crypto from "node:crypto";
import sql from "mssql";
import { getDatabasePool } from "../config/database.js";

const recruitmentIdPattern = /^[A-Za-z0-9][A-Za-z0-9_-]{0,149}$/;
const sectionNames = ["dataDiri", "alamatKontak", "pendidikan", "pengalamanKerja"];
const maxDraftBytes = 128 * 1024;

function serviceError(message, status, code) {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  return error;
}

function assertRecruitmentId(recruitmentId) {
  if (typeof recruitmentId !== "string" || !recruitmentIdPattern.test(recruitmentId)) {
    throw serviceError("ID recruitment tidak valid.", 400, "INVALID_RECRUITMENT_ID");
  }
}

function normalizeDraft(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw serviceError("Format draft biodata tidak valid.", 400, "INVALID_APPLICATION_DRAFT");
  }
  const source = input.sections && typeof input.sections === "object" && !Array.isArray(input.sections)
    ? input.sections
    : input;
  const sections = Object.fromEntries(sectionNames.map((name) => {
    const value = source[name];
    return [name, typeof value === "string" ? value.trim().slice(0, 20000) : ""];
  }));
  const draft = { sections, truthDeclaration: input.truthDeclaration === true };
  if (Buffer.byteLength(JSON.stringify(draft), "utf8") > maxDraftBytes) {
    throw serviceError("Draft biodata terlalu besar.", 413, "APPLICATION_DRAFT_TOO_LARGE");
  }
  return draft;
}

async function findRecruitment(pool, recruitmentId) {
  const result = await pool.request()
    .input("recruitmentId", sql.NVarChar(150), recruitmentId)
    .query(`SELECT TOP (1) id, title, status, application_start_at, application_end_at
      FROM [public_recruitments]
      WHERE id = @recruitmentId`);
  return result.recordset[0] || null;
}

function isOpenRecruitment(recruitment) {
  return recruitment?.status === "active"
    && recruitment.application_start_at
    && recruitment.application_end_at
    && new Date(recruitment.application_start_at) <= new Date()
    && new Date(recruitment.application_end_at) > new Date();
}

function mapApplication(row) {
  if (!row) return null;
  let draft = {};
  try { draft = JSON.parse(row.biodata_json); } catch { draft = {}; }
  return { id: row.id, recruitmentId: row.recruitment_id, status: row.status, draft, submittedAt: row.submitted_at };
}

function serializeDate(value) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function mapApplicationSummary(row) {
  return {
    id: row.id,
    recruitmentId: row.recruitment_id,
    recruitment: {
      title: row.recruitment_title,
      // The current reviewed recruitment schema has no position column.
      position: null,
    },
    status: row.status,
    createdAt: serializeDate(row.created_at),
    updatedAt: serializeDate(row.updated_at),
    submittedAt: serializeDate(row.submitted_at),
  };
}

async function findApplication(pool, applicantId, recruitmentId) {
  const result = await pool.request()
    .input("applicantId", sql.UniqueIdentifier, applicantId)
    .input("recruitmentId", sql.NVarChar(150), recruitmentId)
    .query("SELECT TOP (1) id, recruitment_id, status, biodata_json, submitted_at FROM [applicant_applications] WHERE applicant_id = @applicantId AND recruitment_id = @recruitmentId");
  return mapApplication(result.recordset[0]);
}

export async function listApplicantApplications(applicantId, requestedLimit) {
  const parsedLimit = Number.parseInt(requestedLimit, 10);
  const limit = Number.isInteger(parsedLimit) ? Math.min(Math.max(parsedLimit, 1), 50) : 50;
  const pool = await getDatabasePool();
  const result = await pool.request()
    .input("applicantId", sql.UniqueIdentifier, applicantId)
    .input("limit", sql.Int, limit + 1)
    .query(`SELECT TOP (@limit)
        a.id, a.recruitment_id, a.status, a.submitted_at, a.created_at, a.updated_at,
        r.title AS recruitment_title
      FROM [applicant_applications] a
      INNER JOIN [public_recruitments] r ON r.id = a.recruitment_id
      WHERE a.applicant_id = @applicantId
      ORDER BY a.updated_at DESC, a.created_at DESC`);
  const rows = result.recordset || [];
  return {
    items: rows.slice(0, limit).map(mapApplicationSummary),
    hasMore: rows.length > limit,
    limit,
  };
}

async function saveApplication({ applicantId, recruitmentId, draft, submit }) {
  const pool = await getDatabasePool();
  const transaction = new sql.Transaction(pool);
  await transaction.begin(sql.ISOLATION_LEVEL.SERIALIZABLE);
  try {
    const existingResult = await new sql.Request(transaction)
      .input("applicantId", sql.UniqueIdentifier, applicantId)
      .input("recruitmentId", sql.NVarChar(150), recruitmentId)
      .query("SELECT TOP (1) id, status FROM [applicant_applications] WITH (UPDLOCK, HOLDLOCK) WHERE applicant_id = @applicantId AND recruitment_id = @recruitmentId");
    const existing = existingResult.recordset[0];
    if (submit && existing?.status === "submitted") {
      await transaction.commit();
      return { application: await findApplication(pool, applicantId, recruitmentId), alreadySubmitted: true };
    }
    if (!submit && existing?.status === "submitted") {
      await transaction.commit();
      return { application: await findApplication(pool, applicantId, recruitmentId), alreadySubmitted: true };
    }
    const serialized = JSON.stringify(draft);
    const status = submit ? "submitted" : "draft";
    if (existing) {
      await new sql.Request(transaction).input("id", sql.UniqueIdentifier, existing.id).input("status", sql.NVarChar(30), status).input("biodataJson", sql.NVarChar(sql.MAX), serialized)
        .query("UPDATE [applicant_applications] SET status = @status, biodata_json = @biodataJson, submitted_at = CASE WHEN @status = N'submitted' THEN COALESCE(submitted_at, SYSUTCDATETIME()) ELSE submitted_at END, updated_at = SYSUTCDATETIME() WHERE id = @id");
    } else {
      await new sql.Request(transaction).input("id", sql.UniqueIdentifier, crypto.randomUUID()).input("applicantId", sql.UniqueIdentifier, applicantId).input("recruitmentId", sql.NVarChar(150), recruitmentId).input("status", sql.NVarChar(30), status).input("biodataJson", sql.NVarChar(sql.MAX), serialized)
        .query("INSERT INTO [applicant_applications] (id, applicant_id, recruitment_id, status, biodata_json, submitted_at) VALUES (@id, @applicantId, @recruitmentId, @status, @biodataJson, CASE WHEN @status = N'submitted' THEN SYSUTCDATETIME() ELSE NULL END)");
    }
    await transaction.commit();
    return { application: await findApplication(pool, applicantId, recruitmentId), alreadySubmitted: false };
  } catch (error) { await transaction.rollback().catch(() => undefined); throw error; }
}

export async function getApplicantApplication(applicantId, recruitmentId) {
  assertRecruitmentId(recruitmentId);
  const pool = await getDatabasePool();
  const recruitment = await findRecruitment(pool, recruitmentId);
  if (!recruitment) throw serviceError("Recruitment tidak ditemukan.", 404, "RECRUITMENT_NOT_FOUND");
  return { recruitment, application: await findApplication(pool, applicantId, recruitmentId) };
}

export async function saveApplicantDraft(applicantId, recruitmentId, input) {
  assertRecruitmentId(recruitmentId);
  const draft = normalizeDraft(input);
  const pool = await getDatabasePool();
  const recruitment = await findRecruitment(pool, recruitmentId);
  if (!isOpenRecruitment(recruitment)) throw serviceError("Recruitment belum tersedia untuk dilamar.", 404, "RECRUITMENT_NOT_ACTIVE");
  return saveApplication({ applicantId, recruitmentId, draft, submit: false });
}

export async function submitApplicantApplication(applicantId, recruitmentId, input) {
  assertRecruitmentId(recruitmentId);
  const draft = normalizeDraft(input);
  if (!draft.truthDeclaration) throw serviceError("Pernyataan kebenaran data harus disetujui sebelum submit.", 400, "TRUTH_DECLARATION_REQUIRED");
  const pool = await getDatabasePool();
  const recruitment = await findRecruitment(pool, recruitmentId);
  if (!isOpenRecruitment(recruitment)) throw serviceError("Recruitment belum tersedia untuk dilamar.", 404, "RECRUITMENT_NOT_ACTIVE");
  return saveApplication({ applicantId, recruitmentId, draft, submit: true });
}
