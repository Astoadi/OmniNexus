import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import {
  checkoutController,
  getMyOrdersController,
} from "./order.controller.js";
import { tryAsyncWrapper } from "../../utils/tryCatchAsyncWrapper.js";

const orderRouter = Router({ mergeParams: true });

//placing direct order for single product with provided qty for both types just ask which type of order customer want to place

//checking out the cart with prebook/normal status
orderRouter.post(
  "/checkout",
  authenticate,
  authorize(["admin", "customer"]),
  tryAsyncWrapper(checkoutController),
);
orderRouter.get(
  "/my-orders",
  authenticate,
  authorize(["admin", "customer"]),
  tryAsyncWrapper(getMyOrdersController),
);
//cancelling a particular of both types(prebook,normal)

export default orderRouter;
