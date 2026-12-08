import prisma from "../config/prisma";

interface ProductData {
  name: string;
  description?: string;
  price: number;
  stock: number;
}

export const getAllProducts = async (
  page: number = 1,
  limit: number = 10
) => {
  const skip = (page - 1) * limit;

  return prisma.product.findMany({
    skip: skip,
    take: limit,
    orderBy: {
      id: "asc",
    },
  });
};

export const getProductById = async (id: number) => {
  return prisma.product.findUnique({
    where: { id },
  });
};

export const createProduct = async (data: ProductData) => {
  return prisma.product.create({
    data,
  });
};

export const updateProduct = async (
  id: number,
  data: ProductData
) => {
  return prisma.product.update({
    where: { id },
    data,
  });
};

export const deleteProduct = async (id: number) => {
  return prisma.product.delete({
    where: { id },
  });
};