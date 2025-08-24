"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ProfileButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-md hover:scale-105 transition"
        aria-haspopup="true"
        aria-expanded={open}
      >
        Profile
        <ChevronDown size={16} />
      </button>

      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-20"
        >
          <div className="p-4 text-gray-700 font-medium break-words">
            {"email"}
          </div>
        </div>
      )}
    </div>
  );
}
