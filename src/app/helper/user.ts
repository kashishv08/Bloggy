import { prisma } from "@/services/prisma";
import { cookies } from "next/headers";

export const getUserFromCookie = async () => {
  try {
    const cookie = await cookies();
    const id = cookie.get("blogToken")?.value;
    console.log(id);

    const user = await prisma.user.findUnique({
      where: {
        id: id,
      },
    });
    if (!user) return null;
    else {
      return user;
    }
  } catch (e: any) {
    console.log(e.message);
  }
};
