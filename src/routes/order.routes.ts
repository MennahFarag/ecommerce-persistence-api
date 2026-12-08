import { Router } from "express";
import * as orderController from "../controllers/order.controllers";

const router = Router();

router.get("/", orderController.getAllOrders);
router.get("/:id", orderController.getOrderById);
router.post("/", orderController.createOrder);

export default router;