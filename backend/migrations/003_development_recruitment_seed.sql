/* Development/test seed only. Review and run manually after 002_applicant_applications.sql. */
/* This is not executed by the application and must not be run against production. */
IF NOT EXISTS (SELECT 1 FROM dbo.public_recruitments WHERE id = N'bmc-recruitment-2027')
BEGIN
  INSERT INTO dbo.public_recruitments
    (id, title, status, application_start_at, application_end_at)
  VALUES
    (N'bmc-recruitment-2027', N'BMC Recruitment 2027', N'active',
      CONVERT(DATETIME2(3), '2026-01-01T00:00:00.000'),
      CONVERT(DATETIME2(3), '2027-12-31T23:59:59.000'));
END;
GO
