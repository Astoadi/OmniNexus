import { and, desc, eq, ilike, lt } from "drizzle-orm";
import { db } from "../../config/db.js";
import { products } from "../../db/schema.js";
import { baseProductInsertSchemaType } from "./product.validate.js";

//adding product
export const addProductService = async (
  productData: baseProductInsertSchemaType,
) => {
  const result = await db
    .insert(products)
    .values(productData)
    .onConflictDoNothing()
    .returning({
      name: products.name,
      imageUrl: products.imageUrl,
      description: products.description,
      price: products.price,
      qty: products.qty,
      category: products.category,
    });
  return result;
};

export const getProductByNameService = async (
  cursor: string | undefined,
  productName: string,
  limit: number,
) => {
  const res = await db
    .select()
    .from(products)
    .where(
      and(
        cursor ? lt(products.createdAt, new Date(cursor)) : undefined,
        ilike(products.name, `%${productName}%`),
      ),
    )
    .orderBy(desc(products.createdAt))
    .limit(limit + 1);
  return res;
};

//get all products by shop
export const getAllProductByShopService = async (
  shopId: baseProductInsertSchemaType["shopId"],
  cursor: string | undefined,
  limit: number,
) => {
  const res = await db
    .select()
    .from(products)
    .where(
      and(
        cursor ? lt(products.createdAt, new Date(cursor)) : undefined,
        eq(products.shopId, shopId),
      ),
    )
    .orderBy(desc(products.createdAt))
    .limit(limit + 1);
  return res;
};

//get all products
export const getAllProductsService = async (
  cursor: string | undefined,
  limit: number,
) => {
  const res = await db
    .select()
    .from(products)
    .where(and(cursor ? lt(products.createdAt, new Date(cursor)) : undefined))
    .orderBy(desc(products.createdAt))
    .limit(limit + 1);
  return res;
};

//update quantity
//product name update
//product description update
//product price update
