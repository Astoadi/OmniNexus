import { NextFunction, Request, Response } from "express";
import status from "http-status";
import { db } from "../config/db.js";
import { and, count, eq } from "drizzle-orm";
import { shops } from "../db/schema.js";

export const isShopOwner = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(status.UNAUTHORIZED).json({
        message: "unauthorized",
      });
    }
    const shopId = req.params.shopId as string;
    if (!shopId) {
      return res.status(status.BAD_REQUEST).json({
        message: "shop id is missing",
      });
    }

    // console.log("DEBUG -> UserID from Request:", userId);
    // console.log("DEBUG -> ShopID from Params:", shopId);
    const result = await db
      .select({ value: count() })
      .from(shops)
      .where(and(eq(shops.id, shopId), eq(shops.ownerId, userId)));
    //   console.log("DEBUG -> Query Result Count:", result[0].value);
    if (result[0].value === 0) {
      return res.status(status.NOT_FOUND).json({
        message: "shop does not exist",
      });
    }
    next();
  } catch (error) {
    return res.status(status.INTERNAL_SERVER_ERROR).json({
      message: "wrong request format/unexpected error",
    });
  }
};
