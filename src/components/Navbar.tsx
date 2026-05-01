"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo + wordmark */}
        <a href="/" className="flex items-center gap-2.5 group">
          <Logo size={26} />
          <span
            className="text-[15px] font-semibold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Solbit
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="px-3.5 py-2 rounded-md text-sm transition-colors duration-150"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "var(--text-primary)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "var(--text-secondary)")
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#waitlist"
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150"
            style={{
              background: "var(--accent)",
              color: "#ffffff",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.background =
                "var(--accent-2)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.background =
                "var(--accent)")
            }
          >
            Get early access
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-px transition-all duration-200 ${mobileOpen ? "rotate-45 translate-y-2.5" : ""}`}
            style={{ background: "var(--text-secondary)" }}
          />
          <span
            className={`block w-5 h-px transition-all duration-200 ${mobileOpen ? "opacity-0" : ""}`}
            style={{ background: "var(--text-secondary)" }}
          />
          <span
            className={`block w-5 h-px transition-all duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
            style={{ background: "var(--text-secondary)" }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden glass border-t border-[var(--border)] px-6 py-4 flex flex-col gap-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="py-2 text-sm"
              style={{ color: "var(--text-secondary)" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#waitlist"
            className="mt-2 px-4 py-2.5 rounded-lg text-sm font-medium text-center"
            style={{ background: "var(--accent)", color: "#ffffff" }}
            onClick={() => setMobileOpen(false)}
          >
            Get early access
          </a>
        </div>
      )}
    </header>
  );
}
