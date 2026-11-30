
import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Expertise", "expertise"],
  ["Contact", "contact"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = links
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">

        {/* BRAND */}
        <a
          className="brand-mark"
          href="#hero"
          onClick={close}
          aria-label="Bhumika Mourya home"
        >
          BM<span>.</span>
        </a>

        {/* NAVIGATION LINKS */}
        <div className={`nav-links ${open ? "is-open" : ""}`}>

          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              onClick={close}
            >
              {label}
            </a>
          ))}

          {/* CONTACT CTA */}
          <a
            className="nav-cta"
            href="mailto:bhumikamourya275@gmail.com"
            onClick={close}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>

        </div>

        {/* THEME TOGGLE */}
        <ThemeToggle />

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>

      </nav>
    </header>
  );
}
