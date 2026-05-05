import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { isMallOwner } from "../../middleware/isMallOwner.js";
import { isShopOwner } from "../../middleware/isShopOwner.js";
import { validate } from "../../middleware/validate.js";
import { upload } from "../../utils/multerUtil.js";
import { tryAsyncWrapper } from "../../utils/tryCatchAsyncWrapper.js";
import {
  createShop,
  getAllShopsOfUserController,
  getMallShopsByMallIdController,
  getMallShopsByStatus,
  getOwnerDashboardAnalytics,
  getPurchaseIntentAnalytics,
  getShopByIdController,
  shopImageUploadController,
  shopSearchController,
  shopStatusUpdateController,
} from "./shop.controller.js";
import {
  getMallShopsByStatusSchema,
  shopCreationSchema,
  shopSearchSchema,
  shopStatusUpdateSchema,
} from "./shop.validate.js";

const shopRouter = Router({ mergeParams: true });

//can see their all shops
shopRouter.get(
  "/myShops",
  authenticate,
  authorize(["admin", "shop_owner"]),
  tryAsyncWrapper(getAllShopsOfUserController),
);

//shop creation
shopRouter.post(
  "/createShop",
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
  "/searchShop",
  validate(shopSearchSchema),
  tryAsyncWrapper(shopSearchController),
);

shopRouter.get(
  "/analytics/inventory",
  authenticate,
  authorize(["admin", "shop_owner"]), // Adjust roles based on your auth setup
  tryAsyncWrapper(getOwnerDashboardAnalytics),
);

shopRouter.get(
  "/analytics/intent",
  authenticate,
  authorize(["admin", "shop_owner"]),
  tryAsyncWrapper(getPurchaseIntentAnalytics),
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
  upload.single("shopImage"),
  tryAsyncWrapper(shopImageUploadController),
);

//getting shops of a mall(id)
shopRouter.get(
  "/:mallId/shops",
  tryAsyncWrapper(getMallShopsByMallIdController),
);

//getting a particular shop by id
shopRouter.get("/:shopId", tryAsyncWrapper(getShopByIdController));

export default shopRouter;
