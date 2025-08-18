import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b border-[#e5e5e5] z-50">
      <nav className="container mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl hover:opacity-80 transition-opacity">
            筆墨紙硯
          </Link>
          <div className="hidden md:flex space-x-12">
            <Link to="/individual" className="nav-link hover:text-gray-600 transition-colors">個人勢委託</Link>
            <Link to="/enterprise" className="nav-link hover:text-gray-600 transition-colors">企業品牌委託</Link>
            <Link to="/creator" className="nav-link hover:text-gray-600 transition-colors">創作者合作說明</Link>
            <Link to="/creators" className="nav-link hover:text-gray-600 transition-colors">合作創作者介紹</Link>
          </div>
          <button className="md:hidden text-ink">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-16 6h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
