import { getUserFromCookie } from "@/app/helper/user";
import { prisma } from "@/services/prisma";

// const blogArr = [
//   {
//     id: 1,
//     title: "True Lier1",
//     content: "lbhuhhjbnn",
//   },
//   {
//     id: 2,
//     title: "True Lier2",
//     content: "gfgbdbnsnbs",
//   },
//   {
//     id: 3,
//     title: "story",
//     content: "gvtgvgh",
//   },
// ];

export const getBlogById = async (x: any, args: any) => {
  const id = args.id;
  const blog = await prisma.blog.findUnique({
    where: {
      id: id,
    },
  });
  return blog;
};

export const getBlogsFromQuery = async (x: any, args: { q: string }) => {
  const query = args.q || "";
  const blog = await prisma.blog.findMany({
    where: {
      title: {
        contains: query,
        mode: "insensitive",
      },
    },
  });
  return blog;
};

export const createBlog = async (x: any, args: any) => {
  console.log(args);
  const user = await getUserFromCookie();
  if (!user) return console.log("user not authenticated");
  try {
    const blog = await prisma.blog.create({
      data: {
        title: args.title,
        content: args.content,
        imageUrl: args.imageUrl,
        userId: user.id,
      },
    });
    return blog;
  } catch (e: any) {
    return {
      data: e.message,
    };
  }
};

export const getAllBlogs = async (x: any, args: any) => {
  const allBlog = await prisma.blog.findMany();
  return allBlog;
};

export const delBlog = async (x: any, args: { id: string }) => {
  const id = args.id;
  const delBlog = await prisma.blog.delete({
    where: {
      id: id,
    },
  });
  return true;
};

export const editBlogFunc = async (
  x: any,
  args: {
    id: string;
    title: string;
    content: string;
    imageUrl: string;
  }
) => {
  const id = args.id;
  const editBlog = await prisma.blog.update({
    where: {
      id: id,
    },
    data: {
      title: args.title,
      content: args.content,
      imageUrl: args.imageUrl,
    },
  });
  return editBlog;
};

export const getCurrUserBlog = async () => {
  const user = await getUserFromCookie();
  if (!user) return null;
  const currUserBlog = await prisma.blog.findMany({
    where: {
      userId: user.id,
    },
  });
  return currUserBlog;
};
