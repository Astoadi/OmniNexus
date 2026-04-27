import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import z from "zod";
import { cartItems } from "../../db/schema.js";

export const cartItemSelectSchema = createSelectSchema(cartItems);
export const cartItemInsertSchema = createInsertSchema(cartItems, {
  cartId: z.string("cart id missing"),
  productId: z.string("product id is missing"),
  quantity: z.coerce.number("quantity should be a number").min(1),
});

export const addCartSchema = z.object({
  body: cartItemInsertSchema.pick({
    productId: true,
    quantity: true,
  }),
});

export const removeCartItemSchema = z.object({
  params: z.object({
    cartItemId: z.string("cart item id required"),
  }),
});

export const changeCartProductQtySchema = z.object({
  params: z.object({
    cartItemId: z.string("cart item id required"),
  }),
  body: z.object({
    newQty: z.number().min(1),
  }),
});
export type addCartSchemaType = z.infer<typeof addCartSchema>;

export type changeCartProductQtySchemaType = z.infer<
  typeof changeCartProductQtySchema
>;

export type removeCartItemSchemaType = z.infer<typeof removeCartItemSchema>;

export type cartItemInsertSchemaType = z.infer<typeof cartItemInsertSchema>;
export type cartItemSelectSchemaType = z.infer<typeof cartItemSelectSchema>;
