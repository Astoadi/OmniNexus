import { and, count, desc, eq, ilike, lt, or, sql } from "drizzle-orm";
import { db } from "../../config/db.js";
import { shopSchemaInsertType, shopSchemaSelectType } from "./shop.validate.js";
import { cartItems, malls, products, shops } from "../../db/schema.js";
import { mallSchemaSelectionType } from "../mall/mall.validate.js";

export const doesShopExists = async (
  shopName: shopSchemaSelectType["name"],
  mallId: mallSchemaSelectionType["id"],
) => {
  const normalizedShopName = shopName
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/s$/, "");
  const res = await db
    .select({ val: count() })
    .from(shops)
    .where(
      and(
        eq(shops.mallId, mallId),
        sql`replace(lower(${shops.name}),' ','') ILIKE ${normalizedShopName + "%"}`,
      ),
    );
  return res[0].val > 0;
};

export const createShopService = async (shopDetail: shopSchemaInsertType) => {
  const res = await db
    .insert(shops)
    .values(shopDetail)
    .onConflictDoNothing()
    .returning({ shopName: shops.name });
  return res[0];
};

export const getMallShopsByStatusService = async (
  cursor: string | undefined,
  limit: number,
  status: shopSchemaSelectType["status"],
  mallId: string,
  ownerId: string,
) => {
  let whereClause = undefined;
  if (cursor) {
    // Split the cursor into the two parts we need
    const [cursorDate, cursorId] = cursor.split("_");

    whereClause = or(
      // Case 1: The date is strictly older (standard pagination)
      lt(shops.createdAt, new Date(cursorDate)),
      // Case 2: The date is the same, so we use the ID as a tie-breaker
      and(
        eq(shops.createdAt, new Date(cursorDate)),
        lt(shops.id, cursorId), // Use lt because we are ordering by desc
      ),
    );
  }

  const res = await db
    .select({
      shopId: shops.id,
      shopName: shops.name,
      shopAbout: shops.about,
      shopImage: shops.image_url,
      shopStatus: shops.status,
      createdAt: shops.createdAt,
      mallName: malls.name, // Included for context,
      mallId: malls.id,
    })
    .from(shops)
    .innerJoin(malls, eq(shops.mallId, malls.id))
    .where(
      and(
        eq(shops.mallId, mallId),
        eq(malls.ownerId, ownerId),
        eq(shops.status, status),
        whereClause,
      ),
    )
    .orderBy(desc(shops.createdAt))
    .limit(limit + 1);
  return res;
};

export const shopStatusUpdateService = async (
  mallId: mallSchemaSelectionType["id"],
  shopId: shopSchemaSelectType["id"],
  newShopStatus: shopSchemaSelectType["status"],
) => {
  const res = await db
    .update(shops)
    .set({ status: newShopStatus })
    .where(and(eq(shops.id, shopId), eq(shops.mallId, mallId)))
    .returning({
      shopName: shops.name,
      shopStatus: shops.status,
    });
  return res;
};

export const getShopByNameService = async (
  shopName: shopSchemaSelectType["name"],
) => {
  const res = await db
    .select({
      shopId: shops.id,
      shopName: shops.name,
      shopAbout: shops.about,
      shopImage: shops.image_url,
      shopStatus: shops.status,
      createdAt: shops.createdAt,
    })
    .from(shops)
    .where(
      and(ilike(shops.name, `%${shopName}%`), eq(shops.status, "approved")),
    )
    .limit(5);
  return res;
};

//shop image upload
export const UploadShopImageService = async (
  shopId: shopSchemaSelectType["id"],
  ownerId: shopSchemaSelectType["ownerId"],
  imageUrl: shopSchemaSelectType["image_url"],
  imagePublicKey: mallSchemaSelectionType["imagePublicId"],
) => {
  await db
    .update(shops)
    .set({
      image_url: imageUrl,
      imagePublicId: imagePublicKey,
    })
    .where(and(eq(shops.id, shopId), eq(shops.ownerId, ownerId)));
};

export const getUserShopsWithMallsService = async (
  cursor: string | undefined,
  limit: number,
  userId: string,
) => {
  let whereClause = undefined;
  if (cursor) {
    // Split the cursor into the two parts we need
    const [cursorDate, cursorId] = cursor.split("_");

    whereClause = or(
      // Case 1: The date is strictly older (standard pagination)
      lt(shops.createdAt, new Date(cursorDate)),
      // Case 2: The date is the same, so we use the ID as a tie-breaker
      and(
        eq(shops.createdAt, new Date(cursorDate)),
        lt(shops.id, cursorId), // Use lt because we are ordering by desc
      ),
    );
  }
  const result = await db
    .select({
      shopId: shops.id,
      shopName: shops.name,
      shopStatus: shops.status,
      shopImage: shops.image_url,
      mallName: malls.name,
      mallLocation: malls.location,
      createdAt: shops.createdAt,
    })
    .from(shops)
    .leftJoin(malls, eq(shops.mallId, malls.id))
    .where(and(eq(shops.ownerId, userId), whereClause));

  return result;
};

//get mall(id) shops
export const getMallShopsByMallIdService = async (
  cursor: string | undefined,
  limit: number,
  mallId: string,
) => {
  let whereClause = undefined;
  if (cursor) {
    // Split the cursor into the two parts we need
    const [cursorDate, cursorId] = cursor.split("_");

    whereClause = or(
      // Case 1: The date is strictly older (standard pagination)
      lt(shops.createdAt, new Date(cursorDate)),
      // Case 2: The date is the same, so we use the ID as a tie-breaker
      and(
        eq(shops.createdAt, new Date(cursorDate)),
        lt(shops.id, cursorId), // Use lt because we are ordering by desc
      ),
    );
  }

  const res = await db
    .select({
      shopId: shops.id,
      shopName: shops.name,
      shopAbout: shops.about,
      shopImage: shops.image_url,
      shopStatus: shops.status,
      createdAt: shops.createdAt,
      mallName: malls.name, // Included for context,
      mallId: malls.id,
    })
    .from(shops)
    .innerJoin(malls, eq(shops.mallId, malls.id))
    .where(
      and(eq(shops.mallId, mallId), whereClause, eq(shops.status, "approved")),
    )
    .orderBy(desc(shops.createdAt))
    .limit(limit + 1);
  return res;
};

export const getShopByIdService = async (shopId: string) => {
  const [res] = await db
    .select({
      shopId: shops.id,
      shopName: shops.name,
      shopAbout: shops.about,
      shopImage: shops.image_url,
    })
    .from(shops)
    .where(eq(shops.id, shopId))
    .limit(1);
  return res;
};

export const getOwnerInventoryAnalytics = async (ownerId: string) => {
  return await db
    .select({
      shopId: shops.id,
      shopName: shops.name,
      category: products.category,
      totalStock: sql<number>`sum(${products.qty})`.mapWith(Number),
      productCount: sql<number>`count(${products.id})`.mapWith(Number),
    })
    .from(shops)
    .leftJoin(products, eq(shops.id, products.shopId))
    .where(eq(shops.ownerId, ownerId))
    .groupBy(shops.id, shops.name, products.category)
    .orderBy(shops.name);
};

export const getOwnerPurchaseIntent = async (ownerId: string) => {
  return await db
    .select({
      shopName: shops.name,
      productName: products.name,
      stockQty: products.qty,
      // Sum the quantity from all users' carts for this specific product
      inCartQty: sql<number>`COALESCE(sum(${cartItems.quantity}), 0)`.mapWith(
        Number,
      ),
    })
    .from(shops)
    .innerJoin(products, eq(shops.id, products.shopId))
    .leftJoin(cartItems, eq(products.id, cartItems.productId))
    .where(eq(shops.ownerId, ownerId))
    .groupBy(shops.id, products.id, shops.name, products.name, products.qty)
    // Show products with high cart activity first
    .orderBy(sql`sum(${cartItems.quantity}) DESC`)
    .limit(10);
};
