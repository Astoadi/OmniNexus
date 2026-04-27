import { and, count, eq } from "drizzle-orm";
import { NextFunction, Request, Response } from "express";
import status from "http-status";
import { db } from "../config/db.js";
import { malls } from "../db/schema.js";
import { shopStatusUpdateType } from "../modules/shop/shop.validate.js";

export const isMallOwner = async (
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
    const { mallId } = req.params as shopStatusUpdateType["params"];
    const result = await db
      .select({ value: count() })
      .from(malls)
      .where(and(eq(malls.id, mallId), eq(malls.ownerId, userId)));
    if (result[0].value === 0) {
      return res.status(status.NOT_FOUND).json({
        message: "mall does not exist",
      });
    }
    next();
  } catch (error) {
    return res.status(status.INTERNAL_SERVER_ERROR).json({
      message: "wrong request format/unexpected error",
    });
  }
};
