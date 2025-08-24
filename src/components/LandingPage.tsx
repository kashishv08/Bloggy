// app/page.tsx
"use client";
import React from "react";
import Header from "./Header";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen flex flex-col font-['Short_Stack'] animated-gradient overflow-hidden ">
      {/* <Header /> */}

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative">
        <h2 className="text-3xl md:text-5xl text-pink-700 font-bold mb-4">
          "Write your thoughts, share your heart 💙"
        </h2>
        <p className="text-lg md:text-xl text-gray-800 mb-8 max-w-xl">
          Start your journey into storytelling with Bloggy. A space where every
          word sparkles ✨.
        </p>
        <div className="flex gap-3">
          <Link
            href="/add-blog"
            className="px-5 py-3 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white text-lg shadow-md hover:scale-110 transition-all inline-block"
          >
            Create Blog
          </Link>
          <Link href="/blog" className="inline-block">
            <button className="px-5 py-3 rounded-full bg-gradient-to-r from-blue-400 to-pink-400 text-white shadow-md hover:scale-105 transition">
              Explore
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}
