"use client";
import { useState, useEffect } from "react";
import { bio } from "@/data/portfolio";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#awards", label: "Awards" },
  { href: "#activities", label: "Activities" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0c0c10]/90 backdrop-blur-xl border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="font-display text-lg font-black tracking-tight text-white"
        >
          {bio.alias.slice(0, 2)}
          <span className="text-lime-400">.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-lime-400 transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`mailto:${bio.email}`}
            className="ml-2 px-4 py-2 rounded-lg bg-lime-400 text-ink text-xs font-bold uppercase tracking-widest hover:bg-lime-300 transition-colors duration-200"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-6 pb-6 pt-4 flex flex-col gap-4 bg-[#0c0c10]/95 backdrop-blur-xl border-b border-white/5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-semibold uppercase tracking-widest text-white/50 hover:text-lime-400 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`mailto:${bio.email}`}
            className="mt-2 px-4 py-2.5 rounded-lg bg-lime-400 text-ink text-sm font-bold text-center uppercase tracking-widest"
          >
            Hire Me
          </a>
        </div>
      </div>
    </header>
  );
}
