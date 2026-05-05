import { and, count, desc, eq, ilike, lt, or, sql } from "drizzle-orm";
import { db } from "../../config/db.js";
import { cartItems, malls, products, shops } from "../../db/schema.js";
import {
  mallSchemaInsertType,
  mallSchemaSelectionType,
} from "./mall.validate.js";
import { v2 as cloudinary } from "cloudinary";

export const mallCreation = async (mallDetails: mallSchemaInsertType) => {
  //creation of mall
  const res = await db
    .insert(malls)
    .values(mallDetails)
    .onConflictDoNothing()
    .returning({
      name: malls.name,
      location: malls.location,
      about: malls.about,
    });
  return res[0];
};
export const doesMallExists = async (
  mallName: mallSchemaSelectionType["name"],
) => {
  const res = await db
    .select({ val: count() })
    .from(malls)
    .where(ilike(malls.name, mallName));
  return res[0].val > 0;
};

export const checkIfMallExistsById = async (
  mallId: mallSchemaSelectionType["id"],
) => {
  const res = await db
    .select({ val: count() })
    .from(malls)
    .where(eq(malls.id, mallId));
  return res[0].val > 0;
};

//getting all usersmalls
export const getAllUserMallsService = async (
  cursor: string | undefined,
  limit: number,
  userId: mallSchemaSelectionType["id"],
): Promise<Array<mallSchemaSelectionType>> => {
  let whereClause = undefined;
  if (cursor) {
    // Split the cursor into the two parts we need
    const [cursorDate, cursorId] = cursor.split("_");

    whereClause = or(
      // Case 1: The date is strictly older (standard pagination)
      lt(malls.createdAt, new Date(cursorDate)),
      // Case 2: The date is the same, so we use the ID as a tie-breaker
      and(
        eq(malls.createdAt, new Date(cursorDate)),
        lt(malls.id, cursorId), // Use lt because we are ordering by desc
      ),
    );
  }
  const res = await db
    .select()
    .from(malls)
    .where(and(whereClause, eq(malls.ownerId, userId)))
    .orderBy(desc(malls.createdAt))
    .limit(limit + 1);
  return res;
};

export const getAllMallsService = async (
  cursor: string | undefined,
  limit: number,
): Promise<Array<mallSchemaSelectionType>> => {
  let whereClause = undefined;
  if (cursor) {
    // Split the cursor into the two parts we need
    const [cursorDate, cursorId] = cursor.split("_");

    whereClause = or(
      // Case 1: The date is strictly older (standard pagination)
      lt(malls.createdAt, new Date(cursorDate)),
      // Case 2: The date is the same, so we use the ID as a tie-breaker
      and(
        eq(malls.createdAt, new Date(cursorDate)),
        lt(malls.id, cursorId), // Use lt because we are ordering by desc
      ),
    );
  }
  const res = await db
    .select()
    .from(malls)
    .where(whereClause)
    .orderBy(desc(malls.createdAt))
    .limit(limit + 1);
  return res;
};

export const updateMallNameService = async (
  ownerId: mallSchemaSelectionType["ownerId"],
  mallId: mallSchemaSelectionType["id"],
  newMallName: mallSchemaSelectionType["name"],
) => {
  const res = await db
    .update(malls)
    .set({
      name: newMallName,
    })
    .where(and(eq(malls.id, mallId), eq(malls.ownerId, ownerId)))
    .returning({
      newMallName: malls.name,
    });
  return res;
};

export const getMallByNameService = async (
  mallName: mallSchemaSelectionType["name"],
) => {
  const res = await db
    .select()
    .from(malls)
    .where(ilike(malls.name, `%${mallName}%`))
    .limit(5);
  return res;
};

//uploading the mall image
export const UploadMallImageService = async (
  mallId: mallSchemaSelectionType["id"],
  ownerId: mallSchemaSelectionType["ownerId"],
  imageUrl: mallSchemaSelectionType["imageUrl"],
  imagePublicKey: mallSchemaSelectionType["imagePublicId"],
) => {
  await db
    .update(malls)
    .set({
      imageUrl: imageUrl,
      imagePublicId: imagePublicKey,
    })
    .where(and(eq(malls.id, mallId), eq(malls.ownerId, ownerId)));
};

//deleting the mall image from the cloud
export const deleteFromCloudinary = async (publicId: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(publicId, (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
  });
};

export const getMallByIdService = async (mallId: string) => {
  return await db
    .select({
      id: malls.id,
      name: malls.name,
      location: malls.location,
      about: malls.about,
      imageUrl: malls.imageUrl,
      createdAt: malls.createdAt,
    })
    .from(malls)
    .where(eq(malls.id, mallId))
    .limit(1);
};

export const getMallOwnerAnalytics = async (ownerId: string) => {
  // 1. Revenue by Shop (Potential Sales)
  const revenueStats = await db
    .select({
      mallName: malls.name,
      shopName: shops.name,
      potentialRevenue:
        sql<number>`sum(${cartItems.quantity} * ${products.price})`.mapWith(
          Number,
        ),
    })
    .from(malls)
    .innerJoin(shops, eq(malls.id, shops.mallId))
    .innerJoin(products, eq(shops.id, products.shopId))
    .innerJoin(cartItems, eq(products.id, cartItems.productId))
    .where(eq(malls.ownerId, ownerId))
    .groupBy(malls.id, shops.id, malls.name, shops.name);

  // 2. Shop Mix (Diversity)
  const shopMix = await db
    .select({
      mallName: malls.name,
      category: shops.status, // Or any category field you have for shops
      count: sql<number>`count(${shops.id})`.mapWith(Number),
    })
    .from(malls)
    .innerJoin(shops, eq(malls.id, shops.mallId))
    .where(eq(malls.ownerId, ownerId))
    .groupBy(malls.name, shops.status);

  return { revenueStats, shopMix };
};
