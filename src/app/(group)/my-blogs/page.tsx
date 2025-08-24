"use client";
import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import React, { useEffect, useState } from "react";
import BlogCard from "@/components/BlogCard";
import { Blog } from "../../../../generated/prisma";
import Link from "next/link";
import { Pencil } from "lucide-react";

const CURR_USER_BLOG = gql`
  query Query {
    currUserBlog {
      title
      imageUrl
      id
      content
      userId
    }
  }
`;

function page() {
  const [userBlog, setUserBlog] = useState<Blog[]>([]);

  useEffect(() => {
    const getCurrUserBlog = async () => {
      const blog: {
        currUserBlog: Blog[];
      } = await gqlClient.request(CURR_USER_BLOG);
      console.log(blog);
      setUserBlog(blog?.currUserBlog);
    };
    getCurrUserBlog();
  }, []);

  return (
    <div>
      {userBlog?.length > 0 ? (
        <BlogCard blogs={userBlog} />
      ) : (
        <div className="items-center justify-center flex flex-col h-[140px] w-full">
          <p className="mb-4 text-center text-lg italic text-pink-600 font-semibold font-[‘Short_Stack’]">
            “Haven’t written your story yet? Create your first blog and let your
            voice shine!”
          </p>
          <Link
            href="/add-blog"
            className="inline-flex gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white text-lg shadow-md hover:scale-110 transition-all "
          >
            <Pencil />
            Write
          </Link>
        </div>
      )}
    </div>
  );
}

export default page;
