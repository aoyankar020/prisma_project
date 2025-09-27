import { Request, Response } from "express";
import { postService } from "./post.service";

const createPost = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const result = await postService.createPost(payload);
    res
      .status(201)
      .json({ message: "Post created successfully", data: result });
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
};
const getPost = async (req: Request, res: Response) => {
  const limit = req.query.limit ? Number(req.query.limit) : 10;
  const page = req.query.page ? Number(req.query.page) : 1;
  const search = req.query.search ? String(req.query.search) : "";
  const featured = req.query.featured
    ? req.query.featured === "true"
    : undefined;
  console.log(search);

  try {
    const result = await postService.getPosts({
      limit,
      page,
      search,
      featured,
    });
    res
      .status(200)
      .json({ message: "Posts retrieved successfully", data: result });
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
};

const postById = async (req: Request, res: Response) => {
  try {
    // converting String to Number
    const id = Number(req.params.id);
    console.log("Controller", id);
    const result = await postService.getPostById(id);
    res
      .status(200)
      .json({ message: "Post retrieved successfully", data: result });
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
};

const updatePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const updatedData = req.body;
    const result = await postService.updatePost(id, updatedData);
    res
      .status(200)
      .send({ message: "Updated post successfully", data: result });
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
};

const deletePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const result = await postService.deletePost(id);
    res.status(200).send({ message: "Delete Post Successfully", data: result });
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
};

export const postController = {
  createPost,
  getPost,
  postById,
  updatePost,
  deletePost,
};
