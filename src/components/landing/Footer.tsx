"use client";

import { Logo } from "./Logo";
import { COMPANY } from "./data";
import { Phone, Mail, Globe, MapPin, ArrowUp } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-gradient navy-texture relative mt-auto overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Logo variant="full" tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {COMPANY.tagline}. Delivering excellence across the Kingdom of Saudi Arabia.
            </p>
            <a
              href="#top"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold/10"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-luxury text-gold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Company Profile", href: "#profile" },
                { label: "Our Services", href: "#services" },
                { label: "Why Choose Us", href: "#why-us" },
                { label: "Our Clients", href: "#clients" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/65 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-luxury text-gold">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white/65 transition-colors hover:text-gold"
                >
                  <Globe className="h-4 w-4 shrink-0 text-gold" />
                  {COMPANY.website}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{COMPANY.address.full}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-xs text-white/50 sm:text-left">
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs">
            <a href="#" className="text-white/50 transition-colors hover:text-gold">
              Privacy Policy
            </a>
            <a
              href={COMPANY.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/50 transition-colors hover:text-gold"
            >
              <Globe className="h-3.5 w-3.5" />
              {COMPANY.website}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
