"use client";

import { useEffect, useState } from "react";
import { Download, UserPlus, Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { COMPANY } from "./data";
import { cn } from "@/lib/utils";
import { downloadVCard } from "@/lib/vcard";
import { toast } from "@/hooks/use-toast";

const LINKS = [
  { label: "Profile", href: "#profile" },
  { label: "Services", href: "#services" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSaveContact = () => {
    downloadVCard();
    toast({
      title: "Contact card downloaded",
      description: "Open the .vcf file to save Landmark Inter Gulf Co. LLC to your contacts.",
    });
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-200",
          scrolled
            ? "border-b border-slate-200/80 bg-white/92 py-2.5 backdrop-blur-md shadow-[0_2px_16px_-8px_rgba(9,27,52,0.12)]"
            : "border-b border-white/8 bg-[#091B34]/75 py-3 backdrop-blur-md"
        )}
      >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center"
          aria-label="Landmark Inter Gulf Co. LLC — Home"
        >
          <Logo
            variant={scrolled ? "light" : "dark"}
            className="h-7 sm:h-8"
          />
        </a>

        {/* Minimal Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors",
                scrolled
                  ? "text-slate-600 hover:text-navy"
                  : "text-white/75 hover:text-white"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={handleSaveContact}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
              scrolled
                ? "border border-slate-200 text-navy hover:border-navy/30 hover:bg-slate-50"
                : "border border-white/15 text-white/90 hover:border-white/30 hover:bg-white/10"
            )}
          >
            <UserPlus className="h-3.5 w-3.5 text-gold" />
            Save Contact
          </button>
          <a
            href={COMPANY.pdfPath}
            download={COMPANY.pdfDownloadName}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all",
              scrolled
                ? "bg-navy text-white hover:bg-navy-700"
                : "bg-gold text-navy hover:bg-gold-light"
            )}
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>

        {/* Mobile Compact Actions */}
        <div className="flex items-center gap-1.5 md:hidden">
          <a
            href={COMPANY.pdfPath}
            download={COMPANY.pdfDownloadName}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
              scrolled
                ? "bg-navy text-white"
                : "bg-gold text-navy"
            )}
          >
            <Download className="h-3.5 w-3.5" />
            PDF
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer",
              scrolled
                ? "border border-slate-200 text-navy hover:bg-slate-100"
                : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
            )}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Dropdown */}
      {menuOpen && (
        <div className="relative z-50 border-t border-slate-200/80 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden">
          <nav className="flex flex-col divide-y divide-slate-100">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-medium text-navy transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={COMPANY.telephoneHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-navy"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              Call Office
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                handleSaveContact();
              }}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-navy px-3 text-xs font-semibold text-white cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5 text-gold" />
              Save Contact
            </button>
          </div>
        </div>
      )}
    </header>

    {/* Full-viewport tap-outside backdrop rendered outside blurred header */}
    {menuOpen && (
      <div
        className="fixed inset-0 z-40 bg-navy/30 backdrop-blur-[1px] md:hidden"
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
    )}
    </>
  );
}
