"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Items", href: "/items" },
  { label: "Warframes", href: "/warframes" },
  { label: "Weapons", href: "/weapons" },
  { label: "Builds", href: "/builds" },
  { label: "My Builds", href: "/my-builds" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-warframe-darker/90 backdrop-blur-md border-b border-warframe-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-warframe-gold to-warframe-orange flex items-center justify-center text-black font-bold text-sm font-display">
            WF
          </div>
          <span className="font-display text-xl font-bold text-gold-gradient hidden sm:block">
            WARFRAME DB
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-1.5 rounded text-sm font-medium transition-colors",
                pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href))
                  ? "text-warframe-gold bg-warframe-gold/10"
                  : "text-warframe-muted hover:text-warframe-text hover:bg-warframe-surface"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded text-warframe-muted hover:text-warframe-text"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-0.5 bg-current mb-1" />
          <div className="w-5 h-0.5 bg-current mb-1" />
          <div className="w-5 h-0.5 bg-current" />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-warframe-border bg-warframe-darker px-4 pb-4 pt-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "block px-3 py-2 rounded text-sm font-medium my-0.5 transition-colors",
                pathname === link.href
                  ? "text-warframe-gold bg-warframe-gold/10"
                  : "text-warframe-muted hover:text-warframe-text hover:bg-warframe-surface"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
