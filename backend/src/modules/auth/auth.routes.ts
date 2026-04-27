import { Router } from "express";
import { tryAsyncWrapper } from "../../utils/tryCatchAsyncWrapper.js";
import { loginController, protectedControllerCheck, refreshController, registerController } from "./auth.controller.js";
import { validate } from "../../middleware/validate.js";
import { loginSchema, registerSchema } from "./auth.validation.js";
import { authenticate } from "../../middleware/authenticate.js";

const authRouter=Router({mergeParams:true});

authRouter.post('/reg',validate(registerSchema),tryAsyncWrapper(registerController));

authRouter.post('/login',validate(loginSchema),tryAsyncWrapper(loginController));

authRouter.post('/refresh',tryAsyncWrapper(refreshController));

authRouter.get('/protected',authenticate,tryAsyncWrapper(protectedControllerCheck));

export default authRouter;