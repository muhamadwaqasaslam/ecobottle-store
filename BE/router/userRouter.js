import express from "express";
import * as userController from "../controller/userController.js";
import { authRateLimit } from "../Middleware/rateLimitMiddleware.js";

const userRouter = express.Router();

userRouter.post("/signup", authRateLimit, userController.signup);
userRouter.post("/login", authRateLimit, userController.login);
userRouter.post("/refresh", authRateLimit, userController.refresh);
userRouter.post("/logout", authRateLimit, userController.logout);

export default userRouter;
