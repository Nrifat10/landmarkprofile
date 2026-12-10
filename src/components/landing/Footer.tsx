"use client";

import { Logo } from "./Logo";
import { COMPANY } from "./data";
import { ArrowUp, Globe, Mail, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-surface border-t border-white/10 text-white pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Brand & Legal IDs */}
          <div className="max-w-sm">
            <Logo className="h-8" />
            <p dir="rtl" className="mt-2.5 w-fit text-left text-sm font-medium text-gold-light/90">
              {COMPANY.arabicName}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-white/60">
              Saudi Aramco Registered Vendor No. {COMPANY.aramcoVendorNo} • Unified
              No. {COMPANY.unifiedNo} • CR {COMPANY.crNumber}
            </p>
          </div>

          {/* Quick Contact Links */}
          <div className="flex flex-col gap-2 text-xs text-white/70">
            <a
              href={COMPANY.telephoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-gold-light"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              {COMPANY.telephone}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-gold-light"
            >
              <Mail className="h-3.5 w-3.5 text-gold" />
              {COMPANY.email}
            </a>
            <a
              href={COMPANY.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-gold-light"
            >
              <Globe className="h-3.5 w-3.5 text-gold" />
              {COMPANY.website}
            </a>
          </div>

          {/* Back to Top */}
          <a
            href="#top"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-gold/50 hover:text-gold-light"
          >
            <ArrowUp className="h-3.5 w-3.5 text-gold" />
            Top
          </a>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-white/45 sm:flex-row">
          <p>© {year} {COMPANY.name}. All rights reserved.</p>
          <p>Al Wahah, Jubail 35712 • Kingdom of Saudi Arabia</p>
        </div>
      </div>
    </footer>
  );
}
