import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import BlogCard from "@/components/BlogCard";
import { Blog, User } from "../../../../generated/prisma";

const GET_BLOGS = gql`
  query Blogs {
    blogs {
      id
      title
      content
      imageUrl
      userId
      user {
        id
        name
        email
      }
    }
  }
`;

export default async function BlogsPage() {
  const { blogs }: { blogs: (Blog & { user: User })[] } =
    await gqlClient.request(GET_BLOGS);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-center mb-6 text-pink-600 font-calligraphy-tilted">
        ..The Blogosphere..
      </h1>

      <BlogCard blogs={blogs} />
    </main>
  );
}
