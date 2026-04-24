import { Router } from "express";
import { allOrders, createOrder, myOrders, updateOrderStatus } from "../controllers/order.controller.js";
import { auth, requireRole } from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();

router.post("/", auth, asyncHandler(createOrder));
router.get("/mine", auth, asyncHandler(myOrders));
router.get("/", auth, requireRole("admin"), asyncHandler(allOrders));
router.patch("/:id/status", auth, requireRole("admin"), asyncHandler(updateOrderStatus));

export default router;
