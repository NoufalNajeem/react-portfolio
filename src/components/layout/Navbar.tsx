"use client";

import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Service", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1680px] items-center justify-between px-6 py-4 lg:px-12 xl:py-5">
        <a
          href="#home"
          className="text-lg font-semibold tracking-tight xl:text-xl"
          onClick={() => setOpen(false)}
        >
          Shopify <span className="text-accent">Developer</span>.
        </a>

        <ul className="hidden lg:flex items-center gap-8 text-sm text-foreground/70 xl:gap-10 xl:text-base">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <span className="btn-bob hidden sm:inline-block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition-transform hover:scale-105 xl:px-6 xl:py-2.5 xl:text-base"
          >
            Hire Me
            <span aria-hidden>↗</span>
          </a>
        </span>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground/80 lg:hidden"
        >
          {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </nav>

      {/* mobile dropdown panel */}
      <div
        className={`overflow-hidden bg-background/95 backdrop-blur-md transition-[max-height,opacity] duration-300 ease-in-out lg:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 border-t border-border px-6 py-4 text-sm text-foreground/80">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-2 py-3 transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white"
            >
              Hire Me
              <span aria-hidden>↗</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
