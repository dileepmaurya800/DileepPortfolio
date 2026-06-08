"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "sectors", label: "Sectors" },
  { id: "process", label: "Process" },
  { id: "sustainability", label: "Sustainability" },
  { id: "contact", label: "Contact" },
];

export default function DotNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="dot-nav" aria-label="Section navigation">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          className={`dot-nav-item ${active === s.id ? "active" : ""}`}
          aria-label={s.label}
          onClick={() => go(s.id)}
        >
          <span className="dot-nav-tooltip">{s.label}</span>
        </button>
      ))}
    </nav>
  );
}
