import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { validate } from "../../middleware/validate.js";
import {
  getMallShopsByStatusSchema,
  shopCreationSchema,
  shopSearchSchema,
  shopStatusUpdateSchema,
} from "./shop.validate.js";
import { tryAsyncWrapper } from "../../utils/tryCatchAsyncWrapper.js";
import {
  createShop,
  getMallShopsByStatus,
  shopImageUploadController,
  shopSearchController,
  shopStatusUpdateController,
} from "./shop.controller.js";
import { isMallOwner } from "../../middleware/isMallOwner.js";
import { isShopOwner } from "../../middleware/isShopOwner.js";
import { upload } from "../../utils/multerUtil.js";

const shopRouter = Router({ mergeParams: true });

//can see their all shops
//yet to create

//shop creation
shopRouter.post(
  "/",
  authenticate,
  authorize(["admin", "shop_owner"]),
  validate(shopCreationSchema),
  tryAsyncWrapper(createShop),
); //shop creation(name,mallId,status=pending)
//shop sending request to join a mall

//accepting or rejecting requests to join the mall(mallId,shopId,user,status=pending to approved or rejected)
shopRouter.patch(
  "/changeShopStatus/:mallId/:shopId/:newShopStatus",
  authenticate,
  isMallOwner,
  authorize(["admin", "mall_owner"]),
  validate(shopStatusUpdateSchema),
  tryAsyncWrapper(shopStatusUpdateController),
);

//search shop with shop name ?name=
shopRouter.get(
  "/searchMall",
  validate(shopSearchSchema),
  tryAsyncWrapper(shopSearchController),
);

//shop owner see their sent requests ,approved,pending,rejected
// shopRouter.get("/approved_shops",);
// shopRouter.get("/pending_shops",);
// shopRouter.get("/rejected_shops",); all in one route
//getting the shops connected to the mall based on status - query?shop_status=
//other params-mallId
shopRouter.get(
  "/shops/:mallId",
  authenticate,
  authorize(["admin", "mall_owner"]),
  validate(getMallShopsByStatusSchema),
  tryAsyncWrapper(getMallShopsByStatus),
);

//shop image upload
shopRouter.patch(
  "/updateShopImage/:shopId",
  authenticate,
  authorize(["admin", "shop_owner"]),
  isShopOwner,
  upload.single("mallImage"),
  tryAsyncWrapper(shopImageUploadController),
);

export default shopRouter;
