import express from "express";
import {
  createOrder,
  getOrders,
  getOrder,
  updateStatus
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/:orderId", getOrder);
router.put("/:orderId/status", updateStatus);

export default router;
