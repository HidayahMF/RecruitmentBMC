import { Router } from "express";
import { requireHCAdmin } from "../middleware/hc-authorization.js";
import { requireHCAuth } from "../middleware/hc-auth.js";

const router = Router();

// These routes deliberately return 501 until the HC user schema and persistence contract are approved.
router.use(requireHCAuth);
router.get("/users", (_request, response) => response.status(501).json({ message: "HC user directory endpoint belum tersedia." }));
router.post("/users", requireHCAdmin, (_request, response) => response.status(501).json({ message: "Pembuatan user HC belum tersedia." }));
router.patch("/users/:userId", requireHCAdmin, (_request, response) => response.status(501).json({ message: "Perubahan user HC belum tersedia." }));
router.delete("/users/:userId", requireHCAdmin, (_request, response) => response.status(501).json({ message: "Penghapusan user HC belum tersedia." }));

export default router;
