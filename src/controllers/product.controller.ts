import { handlePrismaError } from "../utils/prismaError";
import { Request, Response } from "express";
import * as productService from "../services/product.services";

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page <= 0 ||
      limit <= 0 ||
      limit > 100 ||
      (page - 1) * limit > 2147483647
    ) {
      res.status(400).json({
        message: "Invalid pagination parameters",
      });
      return;
    }

    const products = await productService.getAllProducts(page, limit);

    res.status(200).json(products);
  } catch (error) {
    handlePrismaError(error, res);
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const product = await productService.getProductById(id);

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.status(200).json(product);
  } catch (error) {
    handlePrismaError(error, res);
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      (description !== undefined && typeof description !== "string") ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price <= 0 ||
      price > 99999999.99 ||
      !Number.isInteger(stock) ||
      stock < 0 ||
      stock > 2147483647
    ) {
      res.status(400).json({ message: "Invalid product data" });
      return;
    }

    const product = await productService.createProduct({
      name,
      description,
      price,
      stock,
    });

    res.status(201).json(product);
  } catch (error) {
    handlePrismaError(error, res);
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { name, description, price, stock } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      (description !== undefined && typeof description !== "string") ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price <= 0 ||
      price > 99999999.99 ||
      !Number.isInteger(stock) ||
      stock < 0 ||
      stock > 2147483647
    ) {
      res.status(400).json({ message: "Invalid product data" });
      return;
    }

    const product = await productService.updateProduct(id, {
      name,
      description,
      price,
      stock,
    });

    res.status(200).json(product);
  } catch (error) {
    handlePrismaError(error, res);
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    await productService.deleteProduct(id);

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    handlePrismaError(error, res);
  }
};