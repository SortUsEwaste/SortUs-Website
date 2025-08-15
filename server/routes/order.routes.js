import express from "express";
import { createOrder, deleteOrder, getSpecificOrder, getUserOrders, updateOrder } from "../controllers/order.controller.js";
const router = express.Router();


router.post("/", createOrder);
router.get("/user/:userId", getUserOrders);
router.get("/:id", getSpecificOrder);
router.put("/:id", updateOrder);
router.delete("/:id", deleteOrder);

export default router;
