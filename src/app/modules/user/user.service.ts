import { User } from "../../../../generated/prisma";
import { prisma } from "../../../config/db";
// creating  new user service
const createUser = async (payload: User) => {
  try {
    const isCreated = await prisma.user.create({ data: payload });
    console.log("User created", isCreated);
    return isCreated;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};
const getAllUsers = async () => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        posts: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return users;
  } catch (error) {
    console.error("Error retrieving users:", error);
    throw error;
  }
};
const getUserById = async (id: number) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        posts: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return user;
  } catch (error) {
    console.error("Error retrieving user by ID:", error);
    throw error;
  }
};
export const userService = { createUser, getAllUsers, getUserById };
