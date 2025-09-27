import { User } from "@prisma/client";
import { prisma } from "../../../config/db";

const loginService = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const user = await prisma.user.findFirst({
    where: {
      email,
      password,
    },
    omit: {
      password: true,
    },
  });
  if (!user) {
    return "User/Password is not valid";
  }
  return user;
};
export const authService = { loginService };
