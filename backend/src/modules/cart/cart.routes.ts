import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { tryAsyncWrapper } from "../../utils/tryCatchAsyncWrapper.js";
import { validate } from "../../middleware/validate.js";
import {
  addCartSchema,
  changeCartProductQtySchema,
  removeCartItemSchema,
} from "./cart.validate.js";
import {
  addCartController,
  changeCartProductQtyController,
  deleteCartItemController,
  getMyCartController,
} from "./cart.controller.js";
import { ensureUserCart } from "../../middleware/ensureUserCart.js";

const cartRouter = Router({ mergeParams: true });

//get user cart
cartRouter.get(
  "/myCart",
  authenticate,
  authorize(["customer"]),
  tryAsyncWrapper(getMyCartController),
);

//add in cart
cartRouter.post(
  "/addCart",
  authenticate,
  authorize(["customer"]),
  ensureUserCart,
  validate(addCartSchema),
  tryAsyncWrapper(addCartController),
);

//remove from cart
cartRouter.delete(
  "/delCartItem/:cartItemId",
  authenticate,
  authorize(["customer"]),
  ensureUserCart,
  validate(removeCartItemSchema),
  tryAsyncWrapper(deleteCartItemController),
);

//changing the quantity of the cart items
cartRouter.patch(
  "/changeQty/:cartItemId",
  authenticate,
  authorize(["customer"]),
  ensureUserCart,
  validate(changeCartProductQtySchema),
  tryAsyncWrapper(changeCartProductQtyController),
);

export default cartRouter;
