import { and, desc, eq, ilike, lt, or } from "drizzle-orm";
import { db } from "../../config/db.js";
import { malls, products, shops } from "../../db/schema.js";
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
  let whereClause = undefined;
  if (cursor) {
    const [cursorDate, cursorId] = cursor.split("_");

    whereClause = or(
      lt(products.createdAt, new Date(cursorDate)),
      and(
        eq(products.createdAt, new Date(cursorDate)),
        lt(products.id, cursorId),
      ),
    );
  }
  const res = await db
    .select()
    .from(products)
    .where(and(whereClause, ilike(products.name, `%${productName}%`)))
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
  let whereClause = undefined;
  if (cursor) {
    // Split the cursor into the two parts we need
    const [cursorDate, cursorId] = cursor.split("_");

    whereClause = or(
      // Case 1: The date is strictly older (standard pagination)
      lt(products.createdAt, new Date(cursorDate)),
      // Case 2: The date is the same, so we use the ID as a tie-breaker
      and(
        eq(products.createdAt, new Date(cursorDate)),
        lt(products.id, cursorId), // Use lt because we are ordering by desc
      ),
    );
  }
  const res = await db
    .select()
    .from(products)
    .where(and(whereClause, eq(products.shopId, shopId)))
    .orderBy(desc(products.createdAt))
    .limit(limit + 1);
  return res;
};

//get all products
export const getAllProductsService = async (
  cursor: string | undefined,
  limit: number,
) => {
  let whereClause = undefined;
  if (cursor) {
    // Split the cursor into the two parts we need
    const [cursorDate, cursorId] = cursor.split("_");

    whereClause = or(
      // Case 1: The date is strictly older (standard pagination)
      lt(products.createdAt, new Date(cursorDate)),
      // Case 2: The date is the same, so we use the ID as a tie-breaker
      and(
        eq(products.createdAt, new Date(cursorDate)),
        lt(products.id, cursorId), // Use lt because we are ordering by desc
      ),
    );
  }
  const res = await db
    .select()
    .from(products)
    .where(whereClause)
    .orderBy(desc(products.createdAt), desc(products.id))
    .limit(limit + 1);
  return res;
};

//update quantity

export const updateProductQuantityService = async (
  productId: string,
  shopId: string,
  newQty: number,
) => {
  const [res] = await db
    .update(products)
    .set({ qty: newQty })
    .where(and(eq(products.id, productId), eq(products.shopId, shopId)))
    .returning();
  return res;
};
//get product details

export const getProductWithDetails = async (productId: string) => {
  const rows = await db
    .select({
      product: products,
      shop: shops,
      mall: malls,
    })
    .from(products)
    .leftJoin(shops, eq(products.shopId, shops.id))
    .leftJoin(malls, eq(shops.mallId, malls.id))
    .where(eq(products.id, productId));

  // Since it's a join on a primary key, we expect only one row
  const result = rows[0];

  if (!result) return null;

  // Formatting to match the nested structure for your frontend
  return {
    ...result.product,
    shop: result.shop
      ? {
          ...result.shop,
          mall: result.mall || null,
        }
      : null,
  };
};
//product name update
//product description update
//product price update
