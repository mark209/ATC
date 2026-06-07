"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { LogoMark } from "./logo-mark";

const navItems = [
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" }
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setDarkMode(document.documentElement.classList.contains("dark"));

    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function toggleTheme() {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("atc-theme", next ? "dark" : "light");
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-[rgb(var(--line)/0.72)] bg-[rgb(var(--background)/0.88)] backdrop-blur-sm"
      initial={false}
      animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`atc-container flex items-center justify-between transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <a href="/#top" className="focus-ring">
          <LogoMark />
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring group relative py-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[rgb(var(--muted))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="focus-ring grid h-10 w-10 place-items-center border border-[rgb(var(--line))] text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 hover:bg-[rgb(var(--foreground))] hover:text-[rgb(var(--inverse))]"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            <motion.span
              key={darkMode ? "light" : "dark"}
              initial={false}
              animate={reduceMotion ? undefined : { rotate: 0, opacity: 1 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {darkMode ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <circle cx="12" cy="12" r="4" fill="currentColor" />
                <path
                  d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"
                  stroke="currentColor"
                  strokeLinecap="square"
                  strokeWidth="1.8"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M20 15.4A7.2 7.2 0 0 1 8.6 4a8.4 8.4 0 1 0 11.4 11.4Z"
                  fill="currentColor"
                />
              </svg>
              )}
            </motion.span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="focus-ring grid h-10 w-10 place-items-center border border-[rgb(var(--line))] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <span className="flex h-4 w-4 flex-col justify-between" aria-hidden="true">
              <span className="h-px w-full bg-[rgb(var(--foreground))]" />
              <span className="h-px w-full bg-[rgb(var(--foreground))]" />
              <span className="h-px w-full bg-[rgb(var(--foreground))]" />
            </span>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-[rgb(var(--line))] bg-[rgb(var(--background))] px-5 py-6 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="atc-container grid gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="focus-ring border-b border-[rgb(var(--line))] pb-4 text-sm font-semibold uppercase tracking-[0.22em]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </motion.header>
  );
}
