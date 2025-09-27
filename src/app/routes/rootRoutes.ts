import { Router } from "express";
import userRouter from "../modules/user/user.route";
import { postRouter } from "../modules/post/post.route";
import { authRouter } from "../modules/auth/auth.route";

export const routerController = Router();
const routesModules = [
  {
    path: "/user",
    router: userRouter,
  },
  {
    path: "/post",
    router: postRouter,
  },
  {
    path: "/login",
    router: authRouter,
  },
];
routesModules.forEach((route) => {
  if (route.path) {
    routerController.use(route.path, route.router);
  }
});
