import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import { title } from "process";
import React from "react";
import BlogCard from "@/components/BlogCard";
import { Blog } from "../../../../generated/prisma";

const SEARCH_BLOG = gql`
  query Blogs($q: String) {
    blogs(q: $q) {
      title
      id
      content
      imageUrl
    }
  }
`;

async function page({ searchParams }: { searchParams: any }) {
  const query = searchParams.q || "";

  const data: {
    blogs: Blog[];
  } = await gqlClient.request(SEARCH_BLOG, {
    q: query,
  });
  console.log(data);
  return (
    <div>
      <BlogCard blogs={data.blogs} />
    </div>
  );
}

export default page;
