import { handlePrismaError } from "../utils/prismaError";
import { Request, Response } from "express";
import * as orderService from "../services/order.service";

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId !== undefined
      ? Number(req.query.userId)
      : undefined;

    const productId = req.query.productId !== undefined
      ? Number(req.query.productId)
      : undefined;

    if (
      (userId !== undefined &&
        (!Number.isInteger(userId) ||
          userId <= 0 ||
          userId > 2147483647)) ||
      (productId !== undefined &&
        (!Number.isInteger(productId) ||
          productId <= 0 ||
          productId > 2147483647))
    ) {
      res.status(400).json({
        message: "Invalid filtering parameters",
      });
      return;
    }

    const orders = await orderService.getAllOrders(userId, productId);

    res.status(200).json(orders);
  } catch (error) {
    handlePrismaError(error, res);
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
      res.status(400).json({ message: "Invalid order ID" });
      return;
    }

    const order = await orderService.getOrderById(id);

    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }

    res.status(200).json(order);
  } catch (error) {
    handlePrismaError(error, res);
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { userId, items } = req.body ?? {};

    if (
      !Number.isInteger(userId) ||
      userId <= 0 ||
      userId > 2147483647 ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      res.status(400).json({ message: "Invalid order data" });
      return;
    }

    if (items.some(item => !item || typeof item !== "object")) {
      res.status(400).json({ message: "Invalid order item" });
      return;
    }

    const order = await orderService.createOrder(userId, items);

    res.status(201).json(order);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "User not found") {
        res.status(404).json({ message: error.message });
        return;
      }

      if (
        error.message === "Invalid order item" ||
        error.message === "Duplicate product" ||
        error.message === "Order must contain products"
      ) {
        res.status(400).json({ message: error.message });
        return;
      }

      if (
        error.message === "Product unavailable or insufficient stock"
      ) {
        res.status(409).json({ message: error.message });
        return;
      }
    }

    handlePrismaError(error, res);
  }
};