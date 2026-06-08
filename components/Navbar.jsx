"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "sectors", label: "Sectors" },
  { id: "process", label: "Process" },
  { id: "sustainability", label: "Sustainability" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  // state: "transparent" (over hero) | "white" (scrolled) | "hidden" (scrolling down)
  const [navState, setNavState] = useState("transparent");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;

      if (y < 80) {
        setNavState("transparent");
      } else if (y > lastY && y > 300) {
        setNavState("hidden");
      } else {
        setNavState("white");
      }
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll while the overlay menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const go = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className={`nav-header nav-state-${menuOpen ? "white" : navState}`}>
        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => go(e, "home")}
          aria-label="Twenty1Global — home"
        >
          TWENTY1GLOBAL
        </a>

        {/* desktop inline menu */}
        <nav className="nav-menu nav-menu-desktop">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="nav-menu-link"
              onClick={(e) => go(e, l.id)}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav-btn" onClick={(e) => go(e, "contact")}>
            Get In Touch
          </a>
        </nav>

        <button
          className={`nav-toggle ${menuOpen ? "open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* full-screen overlay menu (tablet / mobile) — sibling of the header
          so it is positioned against the viewport, not the transformed bar */}
      <div
        className={`nav-overlay ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="nav-overlay-menu">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="nav-menu-link"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => go(e, l.id)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-btn"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => go(e, "contact")}
          >
            Get In Touch
          </a>
        </nav>
      </div>
    </>
  );
}
