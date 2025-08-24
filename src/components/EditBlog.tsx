"use client";
import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import React, { MouseEvent, useState } from "react";
import { Edit } from "lucide-react";
import { Dialog, Button, Flex, Text, TextField } from "@radix-ui/themes";
import { Blog } from "../../generated/prisma";
import { redirect, useRouter } from "next/navigation";

const EDIT_BLOG = gql`
  mutation EditBlog(
    $editBlogId: String
    $title: String
    $content: String
    $imageUrl: String
  ) {
    editBlog(
      id: $editBlogId
      title: $title
      content: $content
      imageUrl: $imageUrl
    ) {
      content
      imageUrl
      title
    }
  }
`;

function EditBlog({ blog }: { blog: Blog }) {
  const [title, setTitle] = useState(blog.title);
  const [content, setContent] = useState(blog.content);
  const [imageUrl, setImageUrl] = useState<string | null>(blog.imageUrl);

  const handleEdit = async (e: MouseEvent<HTMLButtonElement>) => {
    const updatedTitle = title.trim() == "" ? blog.title : title;
    const updatedContent = content.trim() == "" ? blog.content : content;
    const updatedImageUrl = imageUrl == "" ? blog.imageUrl : imageUrl;

    try {
      const editBlog = await gqlClient.request(EDIT_BLOG, {
        editBlogId: blog.id,
        title: updatedTitle,
        content: updatedContent,
        imageUrl: updatedImageUrl,
      });
      setTitle("");
      setContent("");
      setImageUrl("");
      alert("Blog updated successfully");
      console.log(editBlog);
    } catch (e: any) {
      alert("Error updating blog");
      console.error(e.message);
    }
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <button
          type="button"
          aria-label="Edit blog"
          className="flex items-center gap-1 px-4 py-2 rounded-md bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow hover:scale-105 transition"
        >
          <Edit size={16} />
          Edit
        </button>
      </Dialog.Trigger>

      <Dialog.Content
        maxWidth="450px"
        className="rounded-2xl p-6 bg-white shadow-lg"
        style={{ fontFamily: "'Short Stack', cursive" }}
      >
        <Dialog.Title className="text-2xl font-bold text-orange-600 mb-4 text-center">
          Edit Blog
        </Dialog.Title>
        <Dialog.Description size="2" mb="4" className="text-center">
          Make changes to your blog.
        </Dialog.Description>

        <form>
          <Flex direction="column" gap="3">
            <label>
              <Text
                as="div"
                size="2"
                mb="1"
                weight="bold"
                className="text-orange-600"
              >
                Title
              </Text>
              <TextField.Root
                type="text"
                id="title"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            <label>
              <Text
                as="div"
                size="2"
                mb="1"
                weight="bold"
                className="text-orange-600"
              >
                Content
              </Text>
              <TextField.Root
                id="content"
                name="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </label>

            <label>
              <Text
                as="div"
                size="2"
                mb="1"
                weight="bold"
                className="text-orange-600"
              >
                Image URL
              </Text>
              <TextField.Root
                type="url"
                id="imageUrl"
                name="imageUrl"
                value={imageUrl || ""}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </label>
          </Flex>

          <Flex gap="3" mt="6" justify="end">
            <Dialog.Close>
              <button
                type="button"
                className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </Dialog.Close>
            <Dialog.Close>
              <button
                type="submit"
                onClick={handleEdit}
                className="px-4 py-2 rounded-md bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow hover:scale-105 transition"
              >
                Save
              </button>
            </Dialog.Close>
          </Flex>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export default EditBlog;
