"use client";
import { gqlClient } from "@/services/gql";
import gql from "graphql-tag";
import React from "react";
import { Trash2 } from "lucide-react";
import { Blog } from "../../generated/prisma";

const DELETE_BLOG = gql`
  mutation DeleteBlog($deleteBlogId: String) {
    deleteBlog(id: $deleteBlogId)
  }
`;

function DeleteBlog({ id }: { id: string }) {
  const handleDel = async () => {
    try {
      const delBlog: {
        deleteBlog: Boolean;
      } = await gqlClient.request(DELETE_BLOG, {
        deleteBlogId: id,
      });
      if (delBlog?.deleteBlog) alert("Deleted successfully");
      else alert("Deletion failed");
    } catch (error) {
      alert("Error deleting blog");
      console.error(error);
    }
  };

  return (
    <button
      onClick={handleDel}
      aria-label="Delete blog"
      className="flex items-center gap-1 px-3 py-1 rounded-md bg-gradient-to-r from-red-400 to-yellow-600 text-white text-sm"
      type="button"
    >
      <Trash2 size={16} />
      Delete
    </button>
  );
}

export default DeleteBlog;
