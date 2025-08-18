import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed w-full bg-black/80 backdrop-blur-sm z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-white hover:text-gray-300">
            筆墨紙硯
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link to="/individual" className="text-white hover:text-gray-300">個人勢委託</Link>
            <Link to="/business" className="text-white hover:text-gray-300">企業品牌委託</Link>
            <Link to="/creators-guide" className="text-white hover:text-gray-300">創作者合作說明</Link>
            <Link to="/creators" className="text-white hover:text-gray-300">合作創作者介紹</Link>
          </div>
          <button className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-16 6h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
