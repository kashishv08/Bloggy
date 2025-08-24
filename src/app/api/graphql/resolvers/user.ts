import { prisma } from "@/services/prisma";
import { cookies } from "next/headers";

export const signUpUser = async (
  x: any,
  args: {
    name: string;
    password: string;
    email: string;
  }
) => {
  const cookie = await cookies();
  const createUser = await prisma.user.create({
    data: {
      name: args.name,
      password: args.password,
      email: args.email,
    },
  });
  cookie.set("blogToken", createUser.id);
  return true;
};

export const loginUSer = async (
  x: any,
  args: {
    password: string;
    email: string;
  }
) => {
  const cookie = await cookies();
  const user = await prisma.user.findUnique({
    where: {
      email: args.email,
    },
  });
  if (user?.password == args.password) {
    cookie.set("blogToken", user.id);
    return true;
  } else {
    return false;
  }
};
