"use client";
import Link from "next/link";
import { FaPlay, FaSearch } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-black text-white px-8 py-4 flex justify-between items-center shadow-md">
      {/* Logo */}
      <Link href="/" className="text-2xl font-bold flex items-center gap-2">
        <FaPlay className="text-red-600" />
        Movie-stream
      </Link>

      {/* Right section */}
      <div className="flex items-center gap-6">
        {/* Genre Dropdown */}
        <select className="bg-gray-900 text-sm px-3 py-1 rounded-md">
          <option>Genre</option>
          <option>Action</option>
          <option>Comedy</option>
          <option>Drama</option>
          <option>Horror</option>
        </select>

        {/* Search bar */}
        <div className="flex items-center bg-gray-900 rounded-md px-2">
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent px-2 py-1 outline-none text-sm"
          />
          <button className="px-2 text-gray-400 hover:text-red-500">
            <FaSearch />
          </button>
        </div>

        {/* Auth Links */}
        <Link href="/login" className="hover:text-red-500">Login</Link>
        <Link href="/register" className="hover:text-red-500">Register</Link>
      </div>
    </header>
  );
}
