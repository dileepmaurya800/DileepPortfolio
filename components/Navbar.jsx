"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <section id="home" className="header home">
      <div
        id="nav-container"
        className={`home${scrolled ? " scrolled" : ""}`}
      >
        <div className="container">
          <div className="row">
            <div className="col-12">
              {/* Mobile nav */}
              <div
                className={`d-flex d-lg-none mobile-nav text-center${
                  menuOpen ? " mobile-nav--active" : ""
                }`}
              >
                <ul>
                  {NAV_LINKS.map((link) => (
                    <li key={link.label} onClick={closeMenu}>
                      <a className="nav-item scrollactive-item" href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Top bar */}
              <nav className="nav d-flex justify-content-between">
                <div className="d-flex left-side align-items-center">
                  <div
                    className="burger d-lg-none"
                    onClick={() => setMenuOpen((o) => !o)}
                  >
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                  <div className="logo">
                    <a href="#home">LOGO</a>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <ul className="d-none d-lg-flex nav-links home">
                    {NAV_LINKS.map((link) => (
                      <li key={link.label}>
                        <a className="nav-item scrollactive-item" href={link.href}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <ul className="d-flex align-items-center">
                    <li>
                      <a href="#contact">
                        <button className="btn btn-sm btn-login">
                          Let&apos;s Talk
                        </button>
                      </a>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
