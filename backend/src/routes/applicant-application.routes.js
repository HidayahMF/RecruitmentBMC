import { Router } from "express";
import { getApplication, getApplications, saveDraft, submitApplication } from "../controllers/applicant-application.controller.js";
import { requireAllowedAuthOrigin } from "../middleware/auth-origin.js";
import { requireApplicantAuth } from "../middleware/applicant-auth.js";

const router = Router();
router.use(requireApplicantAuth);
router.get("/", getApplications);
router.get("/:recruitmentId", getApplication);
router.put("/:recruitmentId/draft", requireAllowedAuthOrigin, saveDraft);
router.post("/:recruitmentId/submit", requireAllowedAuthOrigin, submitApplication);
export default router;
