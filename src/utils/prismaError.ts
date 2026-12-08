import { Response } from "express";
import { Prisma } from "../generated/prisma/client";

export const handlePrismaError = (
  error: unknown,
  res: Response
) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        return res.status(409).json({
          message: "Record already exists",
        });

      case "P2003":
        return res.status(409).json({
          message: "Related record constraint violation",
        });

      case "P2025":
        return res.status(404).json({
          message: "Record not found",
        });
    }
  }

  console.error(error);

  return res.status(500).json({
    message: "Internal server error",
  });
};