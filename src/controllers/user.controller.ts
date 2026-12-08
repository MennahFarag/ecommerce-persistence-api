import { handlePrismaError } from "../utils/prismaError";
import { Request, Response } from "express";
import * as userService from "../services/user.service";

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  }  catch (error) {
  handlePrismaError(error, res);
}
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const user = await userService.getUserById(id);

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
  handlePrismaError(error, res);
}
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      !name.trim() ||
      !email.trim()
    ) {
      res.status(400).json({ message: "Name and email are required" });
      return;
    }

    const user = await userService.createUser(name, email);
    res.status(201).json(user);
  } catch (error) {
  handlePrismaError(error, res);
}
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { name, email } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      !name.trim() ||
      !email.trim()
    ) {
      res.status(400).json({ message: "Name and email are required" });
      return;
    }

    const user = await userService.updateUser(id, name, email);
    res.status(200).json(user);
  } catch (error) {
    handlePrismaError(error, res);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    await userService.deleteUser(id);

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
  handlePrismaError(error, res);
}
};