"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import { navItems } from "@/data/site";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-line/50 bg-ink/80 backdrop-blur-md"
          : "bg-gradient-to-b from-ink/90 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-display text-sm font-medium text-text hover:text-accent transition-colors"
        >
          {site.name}
        </Link>

        <nav className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative font-mono text-xs text-muted hover:text-text transition-colors"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}