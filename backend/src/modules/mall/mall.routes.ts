import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { isMallOwner } from "../../middleware/isMallOwner.js";
import { validate } from "../../middleware/validate.js";
import { tryAsyncWrapper } from "../../utils/tryCatchAsyncWrapper.js";
import {
  createMallController,
  getAllMallsController,
  getAllUserMalls,
  getMallByIdController,
  getMallDashboardAnalytics,
  MallImageUploadController,
  mallSearchController,
  updateMallNameController,
} from "./mall.controller.js";
import {
  mallCreationSchema,
  mallNameUpdateSchema,
  mallSearchSchema,
} from "./mall.validate.js";
import { upload } from "../../utils/multerUtil.js";

const mallRouter = Router({ mergeParams: true });

mallRouter.get("/m/:mallId", tryAsyncWrapper(getMallByIdController));

//mall creation
mallRouter.post(
  "/create_mall",
  authenticate,
  authorize(["mall_owner", "admin"]),
  validate(mallCreationSchema),
  tryAsyncWrapper(createMallController),
);

//getting all  malls - query?cursor=
mallRouter.get("/all_malls", tryAsyncWrapper(getAllMallsController));

//getting user(mall_owner) - query?cursor=
mallRouter.get(
  "/my_malls",
  authenticate,
  authorize(["admin", "mall_owner"]),
  tryAsyncWrapper(getAllUserMalls),
); //we are going to use paging and limiting to 10 one request

//mall Search ?name=
mallRouter.get(
  "/searchMall",
  validate(mallSearchSchema),
  tryAsyncWrapper(mallSearchController),
);

mallRouter.get(
  "/analytics/dashboard",
  authenticate,
  authorize(["admin", "mall_owner"]),
  tryAsyncWrapper(getMallDashboardAnalytics),
);

//name update
mallRouter.patch(
  "/updateName/:mallId/:newMallName",
  authenticate,
  authorize(["admin", "mall_owner"]),
  isMallOwner,
  validate(mallNameUpdateSchema),
  tryAsyncWrapper(updateMallNameController),
);

//mall image upload
mallRouter.patch(
  "/updateMallImage/:mallId",
  authenticate,
  authorize(["admin", "mall_owner"]),
  isMallOwner,
  upload.single("mallImage"),
  tryAsyncWrapper(MallImageUploadController),
);

//location update

//later
//changing ownership of mall

export default mallRouter;
