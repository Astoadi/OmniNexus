import { Request, Response } from "express";
import status from "http-status";
import { checkoutCartService, getMyOrdersService } from "./order.service.js";

export const checkoutController = async (req: Request, res: Response) => {
  const userId = req.userId;
  const { type } = req.body;

  if (!userId) {
    return res.status(status.UNAUTHORIZED).json({
      success: false,
      message: "Authentication required to place an order.",
    });
  }

  // Call the transactional service
  const order = await checkoutCartService(userId, type);

  return res.status(status.CREATED).json({
    success: true,
    message: "Order placed successfully!",
    data: order,
  });
};

export const getMyOrdersController = async (req: Request, res: Response) => {
  const userId = req.userId;

  if (!userId) {
    return res.status(status.UNAUTHORIZED).json({
      success: false,
      message: "Unauthorized access.",
    });
  }

  const orders = await getMyOrdersService(userId);

  return res.status(status.OK).json({
    success: true,
    message: "Orders retrieved successfully.",
    data: orders,
  });
};
