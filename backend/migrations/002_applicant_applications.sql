/* Review with HC/IT and apply only to development/test. Not auto-executed. */
/* Biodata columns are intentionally not invented: draft is provisional JSON grouped by UI steps. */
IF OBJECT_ID(N'dbo.public_recruitments', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.public_recruitments (
    id NVARCHAR(150) NOT NULL CONSTRAINT PK_public_recruitments PRIMARY KEY,
    title NVARCHAR(250) NOT NULL,
    status NVARCHAR(30) NOT NULL,
    application_start_at DATETIME2(3) NULL,
    application_end_at DATETIME2(3) NULL,
    created_at DATETIME2(3) NOT NULL CONSTRAINT DF_public_recruitments_created_at DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2(3) NOT NULL CONSTRAINT DF_public_recruitments_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_public_recruitments_status CHECK (status IN (N'draft', N'active', N'closed')),
    CONSTRAINT CK_public_recruitments_period CHECK (application_end_at IS NULL OR application_start_at IS NULL OR application_end_at > application_start_at)
  );
END;
GO
IF OBJECT_ID(N'dbo.applicant_applications', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.applicant_applications (
    id UNIQUEIDENTIFIER NOT NULL CONSTRAINT PK_applicant_applications PRIMARY KEY,
    applicant_id UNIQUEIDENTIFIER NOT NULL,
    recruitment_id NVARCHAR(150) NOT NULL,
    status NVARCHAR(30) NOT NULL CONSTRAINT DF_applicant_applications_status DEFAULT N'draft',
    biodata_json NVARCHAR(MAX) NOT NULL CONSTRAINT DF_applicant_applications_biodata DEFAULT N'{"sections":{"dataDiri":"","alamatKontak":"","pendidikan":"","pengalamanKerja":""},"truthDeclaration":false}',
    submitted_at DATETIME2(3) NULL,
    created_at DATETIME2(3) NOT NULL CONSTRAINT DF_applicant_applications_created_at DEFAULT SYSUTCDATETIME(),
    updated_at DATETIME2(3) NOT NULL CONSTRAINT DF_applicant_applications_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_applicant_applications_applicant FOREIGN KEY (applicant_id) REFERENCES dbo.applicant_accounts(id),
    CONSTRAINT FK_applicant_applications_recruitment FOREIGN KEY (recruitment_id) REFERENCES dbo.public_recruitments(id),
    CONSTRAINT CK_applicant_applications_status CHECK (status IN (N'draft', N'submitted')),
    CONSTRAINT CK_applicant_applications_json CHECK (ISJSON(biodata_json) = 1)
  );
END;
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'UX_applicant_applications_owner_recruitment' AND object_id = OBJECT_ID(N'dbo.applicant_applications'))
  CREATE UNIQUE INDEX UX_applicant_applications_owner_recruitment ON dbo.applicant_applications(applicant_id, recruitment_id);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_applicant_applications_recruitment_status' AND object_id = OBJECT_ID(N'dbo.applicant_applications'))
  CREATE INDEX IX_applicant_applications_recruitment_status ON dbo.applicant_applications(recruitment_id, status, updated_at);
GO
