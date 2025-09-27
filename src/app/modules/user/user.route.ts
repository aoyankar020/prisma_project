import { Router } from "express";
import { userController } from "./user.controller";

export const userRouter = Router();

userRouter.post("/create", userController.createUser);
userRouter.get("/", userController.getAllUsers);
userRouter.get("/:id", userController.getUserById);

export default userRouter;
