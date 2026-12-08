import prisma from "../config/prisma";

export const getAllOrders = async (
  userId?: number,
  productId?: number
) => {
  return prisma.order.findMany({
    where: {
      userId: userId,
      items: productId !== undefined
        ? {
            some: {
              productId: productId,
            },
          }
        : undefined,
    },
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
    orderBy: {
      id: "asc",
    },
  });
};

export const getOrderById = async (id: number) => {
  return prisma.order.findUnique({
    where: { id },
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
    },
  });
};

interface OrderItemData {
  productId: number;
  quantity: number;
}

export const createOrder = async (
  userId: number,
  items: OrderItemData[]
) => {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    if (items.length === 0) {
      throw new Error("Order must contain products");
    }

    const orderItems = [];
    const productIds = new Set<number>();

    for (const item of items) {
      if (
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0 ||
        item.quantity > 2147483647 ||
        !Number.isInteger(item.productId) ||
        item.productId <= 0 ||
        item.productId > 2147483647
      ) {
        throw new Error("Invalid order item");
      }

      if (productIds.has(item.productId)) {
        throw new Error("Duplicate product");
      }

      productIds.add(item.productId);

      const result = await tx.product.updateMany({
        where: {
          id: item.productId,
          stock: { gte: item.quantity },
        },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });

      if (result.count === 0) {
        throw new Error("Product unavailable or insufficient stock");
      }

      const product = await tx.product.findUniqueOrThrow({
        where: { id: item.productId },
      });

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    return tx.order.create({
      data: {
        userId,
        items: {
          create: orderItems,
        },
      },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  });
};