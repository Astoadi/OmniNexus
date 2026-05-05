import { desc, eq, sql } from "drizzle-orm";
import { db } from "../../config/db.js";
import {
  cartItems,
  carts,
  orderItems,
  orders,
  products,
} from "../../db/schema.js";

export const checkoutCartService = async (
  userId: string,
  type: "normal" | "prebook",
) => {
  return await db.transaction(async (tx) => {
    // 1. Manual Join to get cart items
    const cartData = await tx
      .select({
        productId: cartItems.productId,
        quantity: cartItems.quantity,
        shopId: products.shopId,
        price: products.price,
        cartId: cartItems.cartId,
      })
      .from(cartItems)
      .innerJoin(carts, eq(cartItems.cartId, carts.id))
      .innerJoin(products, eq(cartItems.productId, products.id))
      .where(eq(carts.userId, userId));

    if (cartData.length === 0) throw new Error("Cart is empty");

    const totalAmount = cartData.reduce(
      (sum, i) => sum + Number(i.price) * i.quantity,
      0,
    );

    // 2. Create Order
    const [newOrder] = await tx
      .insert(orders)
      .values({
        userId,
        totalAmount: totalAmount.toString(),
        status: "pending",
        type: type || "normal",
      })
      .returning();

    // 3. Create Items
    await tx.insert(orderItems).values(
      cartData.map((i) => ({
        orderId: newOrder.id,
        productId: i.productId,
        shopId: i.shopId,
        quantity: i.quantity.toString(),
        price: i.price.toString(),
      })),
    );

    // 4. Clear Cart
    await tx.delete(cartItems).where(eq(cartItems.cartId, cartData[0].cartId));

    return newOrder;
  });
};

export const getMyOrdersService = async (userId: string) => {
  const rows = await db
    .select({
      // Order Fields
      id: orders.id,
      totalAmount: orders.totalAmount,
      status: orders.status,
      type: orders.type,
      createdAt: orders.createdAt,
      // Item Fields
      itemId: orderItems.id,
      quantity: orderItems.quantity,
      price: orderItems.price,
      // Product Fields
      productName: products.name,
      productImage: products.imageUrl,
    })
    .from(orders)
    .leftJoin(orderItems, eq(orders.id, orderItems.orderId))
    .leftJoin(products, eq(orderItems.productId, products.id))
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt));

  // Manually aggregate the flat rows into a nested structure
  const result = rows.reduce((acc, row) => {
    const order = acc.find((o) => o.id === row.id);

    const item = row.itemId
      ? {
          id: row.itemId,
          quantity: row.quantity,
          price: row.price,
          product: {
            name: row.productName,
            image: row.productImage,
          },
        }
      : null;

    if (order) {
      if (item) order.orderItems.push(item);
    } else {
      acc.push({
        id: row.id,
        totalAmount: row.totalAmount,
        status: row.status,
        type: row.type,
        createdAt: row.createdAt,
        orderItems: item ? [item] : [],
      });
    }
    return acc;
  }, [] as any[]);

  return result;
};
