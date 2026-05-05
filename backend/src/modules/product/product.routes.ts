import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { isShopOwner } from "../../middleware/isShopOwner.js";
import { validate } from "../../middleware/validate.js";
import {
  getAllProductByShopSchema,
  getProductByNameSchema,
  productCreationSchema,
  updateProductQuantitySchema,
} from "./product.validate.js";
import { tryAsyncWrapper } from "../../utils/tryCatchAsyncWrapper.js";
import {
  addProductController,
  getAllProductByShopController,
  getAllProductsController,
  getProductByNameController,
  getProductDetails,
  updateProductQuantityController,
} from "./product.controller.js";
import { upload } from "../../utils/multerUtil.js";

const productRouter = Router({ mergeParams: true });

//adding product
productRouter.post(
  "/addProduct/:shopId",
  authenticate,
  authorize(["admin", "shop_owner"]),
  isShopOwner,
  upload.single("productImage"),
  validate(productCreationSchema),
  tryAsyncWrapper(addProductController),
);

//get all products from all shops
productRouter.get("/all", tryAsyncWrapper(getAllProductsController));

//get product by name ?productName=&cursor=
productRouter.get(
  "/searchProduct",
  validate(getProductByNameSchema),
  tryAsyncWrapper(getProductByNameController),
);

//get products by shop
productRouter.get(
  "/:shopId",
  validate(getAllProductByShopSchema),
  tryAsyncWrapper(getAllProductByShopController),
);

//update quantity
//updateQty/:shopId/:productId and newQty in body
productRouter.patch(
  "/updateQty/:shopId/:productId",
  authenticate,
  authorize(["admin", "shop_owner"]),
  isShopOwner,
  validate(updateProductQuantitySchema),
  tryAsyncWrapper(updateProductQuantityController),
);

productRouter.get("/:productId/details", tryAsyncWrapper(getProductDetails));
//product name update
//product description update
//product price update

export default productRouter;
