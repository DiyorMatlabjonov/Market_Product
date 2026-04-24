import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory
} from "../controllers/category.controller.js";
import { auth, requireRole } from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(getCategories));
router.post("/", auth, requireRole("admin"), asyncHandler(createCategory));
router.put("/:id", auth, requireRole("admin"), asyncHandler(updateCategory));
router.delete("/:id", auth, requireRole("admin"), asyncHandler(deleteCategory));

export default router;
