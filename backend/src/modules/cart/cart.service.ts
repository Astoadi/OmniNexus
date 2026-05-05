import { and, eq, sql } from "drizzle-orm";
import { db } from "../../config/db.js";
import { cartItems, carts, products } from "../../db/schema.js";
import { cartItemInsertSchemaType } from "./cart.validate.js";

export const addToCartService = async (cartItem: cartItemInsertSchemaType) => {
  const [res] = await db
    .insert(cartItems)
    .values(cartItem)
    .onConflictDoUpdate({
      // 1. Target the unique columns we defined in the schema
      target: [cartItems.cartId, cartItems.productId],
      // 2. Use a SQL expression to add the new quantity to the existing one
      set: {
        quantity: sql`${cartItems.quantity} + ${cartItem.quantity}`,
      },
    })
    .returning();

  return res;
};

//getting cart via user id
// export const getCartIdByUserId = async (userId: string) => {
//   const [cart] = await db
//     .select()
//     .from(carts)
//     .where(eq(carts.userId, userId))
//     .limit(1);
//   return cart;
// };

//getting all cart products;
export const getMyCartService = async (userId: string) => {
  const result = await db
    .select({
      cartItemId: cartItems.id,
      quantity: cartItems.quantity,
      product: {
        id: products.id,
        name: products.name,
        price: products.price,
        imageUrl: products.imageUrl,
        category: products.category,
      },
    })
    .from(carts)
    .innerJoin(cartItems, eq(carts.id, cartItems.cartId))
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(carts.userId, userId));

  return result;
};

//removing products from the cart
export const deleteCartItem = async (cartItemId: string) => {
  return await db
    .delete(cartItems)
    .where(eq(cartItems.id, cartItemId))
    .returning();
};

export const updateQtyById = async (cartItemId: string, newQty: number) => {
  if (newQty <= 0) return deleteCartItem(cartItemId);

  return await db
    .update(cartItems)
    .set({ quantity: newQty })
    .where(eq(cartItems.id, cartItemId))
    .returning();
};
