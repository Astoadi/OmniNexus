import { NextFunction, Request, Response } from "express";
import status from "http-status";
import { db } from "../config/db.js";
import { carts } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { cartInterface } from "../types/cart.interface.js";

export const ensureUserCart = async (
  req: cartInterface,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(status.UNAUTHORIZED).json({
        message: "unauthorized,please login in",
      });
    }
    //check if the cart of the user id exists or not
    let [existingCart] = await db
      .select()
      .from(carts)
      .where(eq(carts.userId, userId))
      .limit(1);
    if (!existingCart) {
      let [newCart] = await db
        .insert(carts)
        .values({
          userId,
        })
        .returning();
      existingCart = newCart;
    }
    req.cartId = existingCart.id;
    next();
  } catch (error) {
    next(error);
  }
};
