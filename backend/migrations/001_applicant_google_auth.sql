/*
  Google-authenticated applicant schema for SQL Server.
  Review with HC/IT before applying. This file is intentionally not executed by
  the application or test suite and must only be run against a development/test
  database that has been explicitly configured.

  This migration replaces the previous email/password + SMTP design. It does
  not create password, email-verification, or password-reset token columns.
*/

IF OBJECT_ID(N'dbo.applicant_accounts', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.applicant_accounts (
    id UNIQUEIDENTIFIER NOT NULL CONSTRAINT PK_applicant_accounts PRIMARY KEY,
    name NVARCHAR(150) NOT NULL,
    email NVARCHAR(254) NOT NULL,
    /* Legacy compatibility marker only; Google accounts never write a password. */
    password_hash NVARCHAR(255) NULL,
    google_subject NVARCHAR(255) NOT NULL,
    email_verified_at DATETIME2(3) NOT NULL,
    deactivated_at DATETIME2(3) NULL,
    created_at DATETIME2(3) NOT NULL CONSTRAINT DF_applicant_accounts_created_at DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2(3) NOT NULL CONSTRAINT DF_applicant_accounts_updated_at DEFAULT SYSUTCDATETIME()
  );
END;
GO

IF COL_LENGTH(N'dbo.applicant_accounts', N'google_subject') IS NULL
  ALTER TABLE dbo.applicant_accounts ADD google_subject NVARCHAR(255) NULL;
GO

IF COL_LENGTH(N'dbo.applicant_accounts', N'email_verified_at') IS NULL
  ALTER TABLE dbo.applicant_accounts ADD email_verified_at DATETIME2(3) NULL;
GO

IF COL_LENGTH(N'dbo.applicant_accounts', N'password_hash') IS NOT NULL
  ALTER TABLE dbo.applicant_accounts ALTER COLUMN password_hash NVARCHAR(255) NULL;
GO

/* Existing rows must be reviewed and linked by a controlled operation before
   making google_subject NOT NULL. Do not guess a provider identity for them. */
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'UX_applicant_accounts_email' AND object_id = OBJECT_ID(N'dbo.applicant_accounts'))
  CREATE UNIQUE INDEX UX_applicant_accounts_email ON dbo.applicant_accounts(email);
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'UX_applicant_accounts_google_subject' AND object_id = OBJECT_ID(N'dbo.applicant_accounts'))
  CREATE UNIQUE INDEX UX_applicant_accounts_google_subject ON dbo.applicant_accounts(google_subject) WHERE google_subject IS NOT NULL;
GO

IF OBJECT_ID(N'dbo.applicant_sessions', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.applicant_sessions (
    id BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_applicant_sessions PRIMARY KEY,
    applicant_id UNIQUEIDENTIFIER NOT NULL,
    token_hash CHAR(64) NOT NULL,
    expires_at DATETIME2(3) NOT NULL,
    revoked_at DATETIME2(3) NULL,
    created_at DATETIME2(3) NOT NULL CONSTRAINT DF_applicant_sessions_created_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_applicant_sessions_account FOREIGN KEY (applicant_id) REFERENCES dbo.applicant_accounts(id)
  );
END;
GO

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'UX_applicant_sessions_token_hash' AND object_id = OBJECT_ID(N'dbo.applicant_sessions'))
  CREATE UNIQUE INDEX UX_applicant_sessions_token_hash ON dbo.applicant_sessions(token_hash);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_applicant_sessions_account_active' AND object_id = OBJECT_ID(N'dbo.applicant_sessions'))
  CREATE INDEX IX_applicant_sessions_account_active ON dbo.applicant_sessions(applicant_id, revoked_at, expires_at);
GO

/* Legacy password/token tables are intentionally not dropped automatically.
   Existing accounts with password_hash require an explicit, reviewed linking
   operation before they can be associated with a Google subject. Do not link
   them by email alone. Remove legacy tables in a separately approved
   development migration after confirming no code references remain. */
