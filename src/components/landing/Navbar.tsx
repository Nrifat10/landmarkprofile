"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { Logo } from "./Logo";
import { COMPANY } from "./data";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Profile", href: "#profile" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Clients", href: "#clients" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "glass-card border-b border-gold/15 py-2.5"
          : "border-b border-transparent py-4"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center" aria-label="Landmark Inter Gulf LLC — home">
          <Logo
            className={cn(
              "h-9 transition-all duration-300 sm:h-10",
              // Subtle dark drop-shadow gives the gold logo crisp definition on
              // the light/glass navbar when scrolled; invisible over the navy hero.
              scrolled
                ? "[filter:drop-shadow(0_1px_2px_rgba(11,35,67,0.45))]"
                : "[filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.25))]"
            )}
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "group relative text-sm font-medium transition-colors",
                scrolled
                  ? "text-navy/80 hover:text-navy"
                  : "text-white/90 hover:text-white"
              )}
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={COMPANY.pdfPath}
            download
            className={cn(
              "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-premium transition-all hover:shadow-gold",
              scrolled
                ? "bg-navy text-white hover:bg-navy-700"
                : "border border-gold/50 bg-white/5 text-white backdrop-blur-sm hover:bg-gold hover:text-navy"
            )}
          >
            <FileText className="h-4 w-4 text-gold transition-transform group-hover:scale-110" />
            Download Profile
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden",
            scrolled
              ? "bg-navy/5 text-navy hover:bg-navy/10"
              : "bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
          )}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="mx-4 mt-3 rounded-2xl glass-card p-4">
              <nav className="flex flex-col">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-navy/80 transition-colors hover:bg-gold/10 hover:text-navy"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              <a
                href={COMPANY.pdfPath}
                download
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white"
              >
                <FileText className="h-4 w-4 text-gold" />
                Download Profile
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
