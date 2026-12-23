import sql from "mssql";
import { config, isHCAuthConfigured } from "../config/env.js";
import { getDatabasePool } from "../config/database.js";

const identifierPattern = /^[A-Za-z_][A-Za-z0-9_]*$/;

function identifier(value, label) {
  if (!identifierPattern.test(value)) throw new Error(`${label} harus berupa nama kolom SQL yang valid.`);
  return `[${value}]`;
}

export function normalizedDatePassword(value) {
  const compactValue = String(value || "").trim().replace(/\s+/g, "");
  const normalizedValue = /^\d{6}$/.test(compactValue)
    ? `${compactValue.slice(0, 2)}/${compactValue.slice(2, 4)}/${compactValue.slice(4, 6)}`
    : compactValue;
  if (!/^\d{2}\/\d{2}\/\d{2}$/.test(normalizedValue)) return null;
  const [day, month, year] = normalizedValue.split("/").map(Number);
  const date = new Date(2000 + year, month - 1, day);
  if (date.getFullYear() !== 2000 + year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${String(year).padStart(2, "0")}`;
}

export async function authenticateHCEmployee({ nip, password }) {
  if (!isHCAuthConfigured()) {
    const error = new Error("Autentikasi HC belum dikonfigurasi. Isi HRIS_BIRTH_DATE_COLUMN dan HC_SESSION_SECRET terlebih dahulu.");
    error.status = 503;
    error.code = "HC_AUTH_NOT_CONFIGURED";
    throw error;
  }
  const normalizedNip = String(nip || "").trim();
  const normalizedPassword = normalizedDatePassword(String(password || "").trim());
  if (!normalizedNip || !normalizedPassword) {
    const error = new Error("NIP dan password dengan format DDMMYY atau DD/MM/YY wajib diisi.");
    error.status = 400;
    error.code = "HC_INVALID_CREDENTIAL_FORMAT";
    throw error;
  }

  const nipColumn = identifier(config.hc.nipColumn, "HRIS_NIP_COLUMN");
  const birthDateColumn = identifier(config.hc.birthDateColumn, "HRIS_BIRTH_DATE_COLUMN");
  const nameExpression = config.hc.nameColumn
    ? `${identifier(config.hc.nameColumn, "HRIS_NAME_COLUMN")} AS [display_name]`
    : `${nipColumn} AS [display_name]`;
  const request = (await getDatabasePool()).request()
    .input("nip", sql.NVarChar(100), normalizedNip)
    .input("departmentId", sql.NVarChar(50), config.hc.departmentId)
    .input("birthDate", sql.Char(8), normalizedPassword);
  const result = await request.query(`
    SELECT TOP (1)
      ${nipColumn} AS [nip],
      ${nameExpression}
    FROM [hris_employee]
    WHERE LTRIM(RTRIM(CONVERT(nvarchar(50), [depart_id]))) = @departmentId
      AND LTRIM(RTRIM(CONVERT(nvarchar(100), ${nipColumn}))) = @nip
      AND CONVERT(char(8), TRY_CONVERT(date, ${birthDateColumn}), 3) = @birthDate
  `);
  const employee = result.recordset[0];
  if (!employee) {
    const error = new Error("NIP atau password tidak valid.");
    error.status = 401;
    error.code = "HC_INVALID_CREDENTIALS";
    throw error;
  }
  const employeeNip = String(employee.nip).trim();
  return {
    nip: employeeNip,
    name: String(employee.display_name || employeeNip).trim(),
    role: config.hc.adminNips.includes(employeeNip) ? "admin" : "viewer",
  };
}
