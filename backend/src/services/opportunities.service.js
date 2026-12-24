import sql from "mssql";
import { getDatabasePool } from "../config/database.js";
import { isDatabaseConfigured } from "../config/env.js";

function serviceError(message, status, code, cause) {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  if (cause) error.cause = cause;
  return error;
}

function serializeDate(value) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export async function listOpportunities() {
  if (!isDatabaseConfigured()) {
    throw serviceError("Data recruitment belum tersedia karena database belum dikonfigurasi.", 503, "OPPORTUNITIES_NOT_CONFIGURED");
  }

  let pool;
  try {
    pool = await getDatabasePool();
  } catch (error) {
    throw serviceError("Data recruitment belum dapat dimuat.", 503, "OPPORTUNITIES_DATABASE_UNAVAILABLE", error);
  }

  const now = new Date();
  let result;
  try {
    result = await pool.request()
      .input("now", sql.DateTime2, now)
      .input("activeStatus", sql.NVarChar(30), "active")
      .input("closedStatus", sql.NVarChar(30), "closed")
      .query(`
        SELECT
          id,
          title,
          CASE
            WHEN status = N'closed' THEN N'closed'
            WHEN application_start_at > @now THEN N'upcoming'
            WHEN application_end_at <= @now THEN N'closed'
            ELSE N'active'
          END AS status,
          application_start_at,
          application_end_at
        FROM [public_recruitments]
        WHERE (status = @activeStatus AND application_start_at IS NOT NULL AND application_end_at IS NOT NULL)
           OR status = @closedStatus
        ORDER BY
          CASE WHEN status = @activeStatus AND application_start_at <= @now AND application_end_at > @now THEN 0 ELSE 1 END,
          application_start_at ASC,
          created_at DESC
      `);
  } catch (error) {
    throw serviceError("Data recruitment belum dapat dimuat.", 503, "OPPORTUNITIES_QUERY_FAILED", error);
  }

  const items = (result.recordset || []).map((row) => ({
      id: row.id,
      title: row.title,
      status: row.status,
      application_start_at: serializeDate(row.application_start_at),
      application_end_at: serializeDate(row.application_end_at),
    }));

  return {
    items,
    ...(items.length === 0 ? { message: "Belum ada recruitment aktif." } : {}),
  };
}
