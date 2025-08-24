"use client";
import Link from "next/link";
import DeleteBlog from "@/components/DeleteBlog";
import EditBlog from "@/components/EditBlog";
import { Blog, User } from "../../generated/prisma";
import { useContext } from "react";
import { UserContext } from "./context/UserContextProvider";

type BlogCardProps = {
  blogs: (Blog & { user: User })[];
};

export default function BlogCard({ blogs }: BlogCardProps) {
  const { user } = useContext(UserContext);
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap gap-4 justify-center">
        {blogs?.map((blog) => (
          <article
            key={blog.id}
            className="border rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
            style={{ width: 240, minHeight: 320 }}
          >
            <Link
              href={`/blog/${blog.id}`}
              className="relative h-40 w-full block"
            >
              <img
                src={
                  blog.imageUrl ||
                  "https://wallpaperaccess.com/full/2433830.jpg"
                }
                alt={blog.title || "Blog Image"}
                style={{
                  objectFit: "cover",
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                }}
                className="w-full h-full"
              />
            </Link>

            <div className="p-3 flex flex-col flex-grow">
              <Link href={`/blog/${blog.id}`}>
                <h3 className="text-lg font-semibold mb-1 hover:text-pink-600 transition truncate">
                  {blog.title}
                </h3>
              </Link>

              <p className="text-gray-700 line-clamp-3 flex-grow text-sm">
                {blog.content}
              </p>

              {blog.userId == user?.id && (
                <div className="mt-3 flex gap-2 justify-between">
                  <DeleteBlog id={blog.id} />
                  <EditBlog blog={blog} />
                </div>
              )}
              {`@${blog?.user?.name}`}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
