import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct
} from "../controllers/product.controller.js";
import { auth, requireRole } from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(getProducts));
router.get("/:id", asyncHandler(getProductById));
router.post("/", auth, requireRole("admin"), asyncHandler(createProduct));
router.put("/:id", auth, requireRole("admin"), asyncHandler(updateProduct));
router.delete("/:id", auth, requireRole("admin"), asyncHandler(deleteProduct));

export default router;
