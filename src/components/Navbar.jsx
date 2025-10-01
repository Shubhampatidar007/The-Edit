import React, { useState } from "react";
import "./navbar.css";

export default function Navbar({ title = "The Edit" }) {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((v) => !v);
  const closeMenu = () => setOpen(false);

  return (
    <header className="app-nav" role="banner">
      <div className="app-nav-inner">
        <div className="brand">{title}</div>

        {/* Desktop links */}
        <nav className="nav-links" aria-label="Primary">
          <a href="/" className="link">
            Home
          </a>
          <a href="/about" className="link">
            About
          </a>
        </nav>

        {/* 3-dot menu button (mobile only) */}
        <button
          className={`dot-burger ${open ? "is-open" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={toggleMenu}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "show" : ""}`}
        aria-hidden={!open}
      >
        <a href="/" className="mobile-link" onClick={closeMenu}>
          Home
        </a>
        <a href="/about" className="mobile-link" onClick={closeMenu}>
          About
        </a>
      </div>
    </header>
  );
}
