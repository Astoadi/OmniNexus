import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { productCategoryEnum, products } from "../../db/schema.js";
import z from "zod";

export const baseProductSelectSchema = createSelectSchema(products);
export const baseProductInsertSchema = createInsertSchema(products, {
  name: z.string("please mention name of the product").min(2).max(99),
  description: z
    .string("please mention product description")
    .min(2, "description too short")
    .max(199, "description too long"),
  price: z.coerce
    .number("please provide product price")
    .min(1, "price too low"),
  qty: z.coerce
    .number("please provide quantity")
    .min(0, "qty cannot be a negative value"),
  category: z.enum(
    productCategoryEnum.enumValues,
    "missing or invalid product category",
  ),
  shopId: z.string("shop id is missing").min(2),
});

//product creation schema
export const productCreationSchema = z.object({
  params: baseProductInsertSchema.pick({
    shopId: true,
  }),
  body: baseProductInsertSchema.pick({
    name: true,
    description: true,
    price: true,
    qty: true,
    category: true,
  }),
});

export const getProductByNameSchema = z.object({
  query: z.object({
    name: z.string("productName is missing").min(1),
    cursor: z.string("cursor not provided").optional(),
  }),
});

//get all product by shop
export const getAllProductByShopSchema = z.object({
  params: baseProductInsertSchema.pick({
    shopId: true,
  }),
});

//update quantity
export const updateProductQuantitySchema = z.object({
  params: z.object({
    shopId: z.string("shop id missing").min(4),
    productId: z.string("product id missing").min(4),
  }),
  body: z.object({
    newQty: z.coerce
      .number("please provide quantity")
      .min(0, "qty cannot be a negative value"),
  }),
});
//product name update
//product description update
//product price update

export type updateProductQuantitySchemaType = z.infer<
  typeof updateProductQuantitySchema
>;

export type getAllProductByShopSchemaType = z.infer<
  typeof getAllProductByShopSchema
>;

export type getProductByNameSchemaType = z.infer<typeof getProductByNameSchema>;
export type productCreationSchemaType = z.infer<typeof productCreationSchema>;

export type baseProductSelectSchemaType = z.infer<
  typeof baseProductSelectSchema
>;
export type baseProductInsertSchemaType = z.infer<
  typeof baseProductInsertSchema
>;
