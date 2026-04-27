import { and, count, desc, eq, ilike, lt } from "drizzle-orm";
import { db } from "../../config/db.js";
import { malls } from "../../db/schema.js";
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
  const res = await db
    .select()
    .from(malls)
    .where(
      and(
        cursor ? lt(malls.createdAt, new Date(cursor)) : undefined,
        eq(malls.ownerId, userId),
      ),
    )
    .orderBy(desc(malls.createdAt))
    .limit(limit + 1);
  return res;
};

export const getAllMallsService = async (
  cursor: string | undefined,
  limit: number,
): Promise<Array<mallSchemaSelectionType>> => {
  const res = await db
    .select()
    .from(malls)
    .where(cursor ? lt(malls.createdAt, new Date(cursor)) : undefined)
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
    .where(ilike(malls.name, mallName))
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
