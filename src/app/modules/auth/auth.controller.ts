import { Request, Response } from "express";
import { authService } from "./auth.service";

const login = async (req: Request, res: Response) => {
  try {
    const credentials = req.body;
    const result = await authService.loginService(credentials);
    res.status(200).send({ message: "User Login Successfully", data: result });
  } catch (error) {
    res.status(500).send({ message: "Internal Server Error" });
  }
};

export const authController = {
  login,
};
