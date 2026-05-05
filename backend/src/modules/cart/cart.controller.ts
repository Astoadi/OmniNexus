import { Request, Response } from "express";
import status from "http-status";
import { cartInterface } from "../../types/cart.interface.js";
import {
  addToCartService,
  deleteCartItem,
  getMyCartService,
  updateQtyById,
} from "./cart.service.js";
import {
  addCartSchemaType,
  changeCartProductQtySchemaType,
  removeCartItemSchemaType,
} from "./cart.validate.js";

export const addCartController = async (req: cartInterface, res: Response) => {
  //product id and qty is taken from the req body
  if (!req.cartId) {
    return res.status(status.BAD_REQUEST).json({
      message: "cart id is missing",
    });
  }
  const cartId = req.cartId;
  const { productId, quantity } = req.body as addCartSchemaType["body"];
  const result = await addToCartService({
    cartId,
    productId,
    quantity,
  });
  if (!result) {
    return res.status(status.INTERNAL_SERVER_ERROR).json({
      message: "couldnt't add product to cart",
    });
  }
  //cart id also from the req
  return res.status(status.CREATED).json({
    message: "item added to cart",
  });
};

//get my cart products
export const getMyCartController = async (req: Request, res: Response) => {
  //check if the cart exists or not if yes then return the products if not then return the empty data set
  if (!req.userId) {
    return res.status(status.UNAUTHORIZED).json({
      message: "unauthorized not user found",
    });
  }
  const userId = req.userId;
  const result = await getMyCartService(userId);
  return res.status(status.OK).json({
    message: "user cart fetched",
    data: result,
  });
};

//remove product from the cart
export const deleteCartItemController = async (req: Request, res: Response) => {
  const { cartItemId } = req.params as removeCartItemSchemaType["params"];
  const [result] = await deleteCartItem(cartItemId);
  if (!result) {
    return res.status(status.INTERNAL_SERVER_ERROR).json({
      message: "item not removed problem occured",
    });
  }
  return res.status(status.NO_CONTENT).json({
    message: "item removed",
    data: result,
  });
};

export const changeCartProductQtyController = async (
  req: Request,
  res: Response,
) => {
  const { cartItemId } = req.params as changeCartProductQtySchemaType["params"];
  const { newQty } = req.body as changeCartProductQtySchemaType["body"];
  const [result] = await updateQtyById(cartItemId, newQty);
  if (!result) {
    return res.status(status.INTERNAL_SERVER_ERROR).json({
      message: "qty not changed problem occured",
    });
  }
  return res.status(status.NO_CONTENT).json({
    message: "qty changed",
    data: result,
  });
};
