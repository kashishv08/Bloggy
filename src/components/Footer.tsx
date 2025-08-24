import React from "react";
import { Github, Instagram, Sparkles, Twitter } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-400 to-yellow-400 text-white py-6 mt-auto rounded-t-2xl shadow-lg z-10 relative">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto px-4 gap-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Bloggy. Made with 💖 by KV.
        </p>

        <div className="flex gap-4">
          <a href="#" className="hover:scale-110 transition">
            <Instagram size={20} />
          </a>
          <a href="#" className="hover:scale-110 transition">
            <Twitter size={20} />
          </a>
          <a href="#" className="hover:scale-110 transition">
            <Github size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
