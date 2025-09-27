import { Router } from "express";
import { postController } from "./post.controller";

export const postRouter = Router();
postRouter.post("/create", postController.createPost);
postRouter.get("/", postController.getPost);
postRouter.get("/:id", postController.postById);
postRouter.patch("/:id", postController.updatePost);
postRouter.delete("/:id", postController.deletePost);
