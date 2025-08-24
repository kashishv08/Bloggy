import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import { NextRequest } from "next/server";
import {
  createBlog,
  delBlog,
  editBlogFunc,
  getAllBlogs,
  getBlogById,
  getBlogsFromQuery,
  getCurrUserBlog,
} from "./resolvers/blog";
import { loginUSer, signUpUser } from "./resolvers/user";
import { getUserFromCookie } from "@/app/helper/user";
import { typeDefs } from "./typeDefs";
import { Blog, User } from "../../../../generated/prisma";
import { prisma } from "@/services/prisma";

const resolvers = {
  Query: {
    name: () => "Kashish V",
    hello: () => "hey :)",
    strArr: () => ["kashish", "tulsi"],

    blog: getBlogById,
    // blogs: getAllBlogs,
    blogs: getBlogsFromQuery,
    currUser: getUserFromCookie,
    currUserBlog: getCurrUserBlog,
  },

  Mutation: {
    createBlog: createBlog,
    deleteBlog: delBlog,
    editBlog: editBlogFunc,
    signUpUser: signUpUser,
    loginUser: loginUSer,
  },

  Blog: {
    user: async (blog: Blog) => {
      const user_id = blog.userId;

      const user = await prisma.user.findUnique({
        where: {
          id: user_id,
        },
      });
      return user;
    },
  },

  User: {
    blog: async (user: User) => {
      const user_id = user.id;
      const blogs = await prisma.blog.findMany({
        where: {
          userId: user_id,
        },
      });
      return blogs;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const handler = startServerAndCreateNextHandler<NextRequest>(server, {
  context: async (req) => ({ req }),
});

export { handler as GET, handler as POST };
