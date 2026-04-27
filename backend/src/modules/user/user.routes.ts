import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { tryAsyncWrapper } from "../../utils/tryCatchAsyncWrapper.js";
import { userRoleUpdateController } from "./user.controller.js";
import { validate } from "../../middleware/validate.js";
import { updateRoleSchema } from "../auth/auth.validation.js";
import { authorize } from "../../middleware/authorize.js";

const userRouter = Router({ mergeParams: true });

//change role
userRouter.patch(
  "/update_role",
  authenticate,
  authorize(["admin"]),
  validate(updateRoleSchema),
  tryAsyncWrapper(userRoleUpdateController),
);

export default userRouter;
