import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import './Header.css';

const navItems = [
  { to: "/services", main: "SERVICES", sub: "服務介紹" },
  { to: "/portfolio", main: "PORTFOLIO", sub: "合作實績" },
  { to: "/inquiry/personal", main: "VT AVATAR", sub: "角色委託" },
  { to: "/inquiry/business", main: "BRANDING", sub: "企業委託" },
  { to: "/academy", main: "VT KNOW-HOW", sub: "VT學堂" },
];

const NavItem = ({ to, main, sub }) => (
  <NavLink to={to} className="nav-item">
    <span className="nav-item-main">{main}</span>
    <span className="nav-item-sub">{sub}</span>
  </NavLink>
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo-link" onClick={closeMobileMenu}>
          <img
            src="/HSS_Logo02.jpg"
            alt="筆墨紙硯工作室 Logo"
            className="logo-image"
          />
        </Link>

        {/* Navigation */}
        <nav className="header-nav">
          {/* Desktop Navigation */}
          <div className="desktop-nav">
            {navItems.map(item => <NavItem key={item.to} {...item} />)}
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            <svg className="mobile-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-16 6h16"} />
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} className="mobile-nav-item" onClick={closeMobileMenu}>
              <span className="mobile-nav-main">{item.main}</span>
              <span className="mobile-nav-sub">{item.sub}</span>
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
