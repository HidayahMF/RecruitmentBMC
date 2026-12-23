import { Router } from "express";
import { getHCSession, hcAuthConfig, loginHC, logoutHC } from "../controllers/hc-auth.controller.js";

const router = Router();

router.post("/login", loginHC);
router.get("/me", getHCSession);
router.post("/logout", logoutHC);
router.get("/config", hcAuthConfig);

export default router;
