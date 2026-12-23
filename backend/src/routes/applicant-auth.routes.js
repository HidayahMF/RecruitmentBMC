import { Router } from "express";
import { loginWithGoogleCredential, logout, me } from "../controllers/applicant-auth.controller.js";
import { authRateLimit } from "../middleware/auth-rate-limit.js";
import { config } from "../config/env.js";
import { requireAllowedAuthOrigin } from "../middleware/auth-origin.js";

const router = Router();
router.post("/google", requireAllowedAuthOrigin, authRateLimit("google", config.rateLimit.loginMax), loginWithGoogleCredential);
router.post("/logout", requireAllowedAuthOrigin, logout);
router.get("/me", me);

export default router;
