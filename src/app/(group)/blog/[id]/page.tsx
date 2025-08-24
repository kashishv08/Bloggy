import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import React from "react";
import { Blog } from "../../../../../generated/prisma";

const BLOG_ID = gql`
  query Blog($blogId: String) {
    blog(id: $blogId) {
      id
      title
      content
      imageUrl
    }
  }
`;

async function page({ params }: { params: { id: string } }) {
  const { id } = await params;

  const blogById: {
    blog: Blog;
  } = await gqlClient.request(BLOG_ID, {
    blogId: id,
  });
  console.log(blogById);

  const data = blogById.blog;

  return (
    <div>
      <div className="border rounded-2xl h-[300px] w-[300px]  m-1">
        <img
          src={data?.imageUrl || ""}
          alt=""
          className="rounded-2xl h-[50%] w-full object-contains "
        />
        <b>Title:</b> {data.title} <br />
        <b>Content:</b> <div className="line-clamp-3">{data.content}</div>
      </div>
    </div>
  );
}

export default page;
