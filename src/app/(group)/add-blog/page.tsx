"use client";

import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import React, { FormEvent, useState } from "react";
import { Blog } from "../../../../generated/prisma";

const CREATE_BLOG = gql`
  mutation Mutation($title: String!, $content: String!, $imageUrl: String) {
    createBlog(title: $title, content: $content, imageUrl: $imageUrl) {
      id
      title
      content
      imageUrl
    }
  }
`;

export default function CreateBlogPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const blog = (await gqlClient.request(CREATE_BLOG, {
        title,
        content,
        imageUrl: imageUrl || null,
      })) as { createBlog: Blog };

      console.log(blog);

      if (blog?.createBlog) {
        alert("Blog created successfully!");
        setTitle("");
        setContent("");
        setImageUrl("");
      } else {
        alert("Failed to create blog.");
      }
    } catch (error: any) {
      alert("Error: " + error.message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md mt-10">
      <h1 className="text-3xl font-bold mb-6 text-center text-pink-600">
        Create. Inspire. Glow.
      </h1>

      <form onSubmit={handleSubmit} className="space-y-2">
        <div>
          <label
            htmlFor="title"
            className="block mb-2 font-medium text-gray-700"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="Enter blog title"
          />
        </div>

        <div>
          <label
            htmlFor="content"
            className="block mb-2 font-medium text-gray-700"
          >
            Content <span className="text-red-500">*</span>
          </label>
          <textarea
            id="content"
            name="content"
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            className="w-full px-4 py-2 border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="Write your blog content here..."
          />
        </div>

        <div>
          <label
            htmlFor="imageUrl"
            className="block mb-2 font-medium text-gray-700"
          >
            Image URL (optional)
          </label>
          <input
            // type="url"
            id="imageUrl"
            name="imageUrl"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white font-semibold shadow-md hover:scale-105 transition-transform ${
            loading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
