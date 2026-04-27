import { and, count, desc, eq, ilike, lt, sql } from "drizzle-orm";
import { db } from "../../config/db.js";
import { shopSchemaInsertType, shopSchemaSelectType } from "./shop.validate.js";
import { malls, shops } from "../../db/schema.js";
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
        cursor ? lt(shops.createdAt, new Date(cursor)) : undefined,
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
    .select()
    .from(shops)
    .where(ilike(shops.name, shopName))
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
