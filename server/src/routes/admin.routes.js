import { Router } from "express";
import { dashboardStats, loginAdmin } from "../controllers/admin.controller.js";
import { auth, requireRole } from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();

router.post("/login", asyncHandler(loginAdmin));
router.get("/stats", auth, requireRole("admin"), asyncHandler(dashboardStats));

export default router;
