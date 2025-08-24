"use client";
import React, { useState } from "react";
import { Search as SearchIcon } from "lucide-react";

export function Search() {
  const [search, setSearch] = useState("");

  return (
    <form action="/search" className="flex items-center gap-2">
      <input
        type="text"
        name="q"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search blogs..."
        className="px-4 py-2 rounded-full border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
      />
      <button
        type="submit"
        className="flex items-center justify-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white shadow-md hover:scale-105 transition"
        aria-label="Search"
      >
        <SearchIcon size={20} />
      </button>
    </form>
  );
}
