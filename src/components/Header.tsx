"use client";
import Login from "@/components/Login";
import { Search } from "@/components/Search";
import SignUp from "@/components/SignUp";
import { Pencil, Sparkles } from "lucide-react";
import Link from "next/link";
import { useContext } from "react";
import { UserContext } from "./context/UserContextProvider";

function Header() {
  const { user } = useContext(UserContext);
  console.log(user);
  return (
    <header className="flex justify-between items-center px-8 py-6 relative animated-gradient overflow-hidden">
      <h1 className="text-4xl font-bold text-pink-600 flex items-center gap-2">
        <Sparkles className="text-yellow-400" /> <Link href={"/"}>Bloggy</Link>
      </h1>
      <div className="flex gap-4">
        <Search />
        <Link
          href="/add-blog"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white text-md shadow-md "
        >
          <Pencil size={20} />
          Write
        </Link>
        <Link
          href="/my-blogs"
          className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white text-md shadow-md  inline-block"
        >
          My Blog
        </Link>
        <Login />
        <SignUp />
        <p className="text-black">{user?.name}</p>

        {/* <ProfileButton /> */}
      </div>
    </header>
  );
}

export default Header;
