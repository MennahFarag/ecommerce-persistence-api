import prisma from "../config/prisma";

export const getAllUsers = async () => {
  return prisma.user.findMany();
};

export const getUserById = async (id: number) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export const createUser = async (
  name: string,
  email: string
) => {
  return prisma.user.create({
    data: { name, email },
  });
};

export const updateUser = async (
  id: number,
  name: string,
  email: string
) => {
  return prisma.user.update({
    where: { id },
    data: { name, email },
  });
};

export const deleteUser = async (id: number) => {
  return prisma.user.delete({
    where: { id },
  });
};