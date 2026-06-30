"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Globe,
  Clock,
} from "lucide-react";
import { COMPANY } from "./data";
import { SectionHeading, Reveal } from "./motion";

const MAPS_EMBED =
  "https://www.google.com/maps?q=Al+Khobar+Eastern+Province+Saudi+Arabia&z=11&output=embed";

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-soft-gradient relative scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title={<>Contact <span className="text-gold-gradient">Us</span></>}
          description="Have a project in mind? Reach out and our team will respond promptly."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: contact details */}
          <Reveal>
            <div className="flex h-full flex-col gap-4">
              <ContactRow
                icon={<MapPin className="h-5 w-5" />}
                label="Address"
                value={COMPANY.address.full}
                href={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.address.full)}`}
              />
              <ContactRow
                icon={<Phone className="h-5 w-5" />}
                label="Phone"
                value={COMPANY.phone}
                href={COMPANY.phoneHref}
              />
              <ContactRow
                icon={<Mail className="h-5 w-5" />}
                label="Email"
                value={COMPANY.email}
                href={`mailto:${COMPANY.email}`}
              />
              <ContactRow
                icon={<Globe className="h-5 w-5" />}
                label="Website"
                value={COMPANY.website}
                href={COMPANY.websiteUrl}
              />
              <ContactRow
                icon={<Clock className="h-5 w-5" />}
                label="Working Hours"
                value="Sat – Thu • 8:00 AM – 6:00 PM"
              />

              {/* WhatsApp CTA */}
              <motion.a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="group mt-2 flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#1f8f4e] to-[#25d366] p-5 text-white shadow-[0_10px_30px_-10px_rgba(37,211,102,0.6)]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20">
                    <MessageCircle className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">Chat on WhatsApp</span>
                    <span className="block text-xs text-white/85">{COMPANY.whatsapp}</span>
                  </span>
                </span>
                <span className="text-2xl transition-transform group-hover:translate-x-1">→</span>
              </motion.a>
            </div>
          </Reveal>

          {/* Right: map */}
          <Reveal delay={0.1}>
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-2xl border border-gold/25 shadow-premium">
              <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 shadow-premium backdrop-blur">
                <MapPin className="h-4 w-4 text-gold" />
                <span className="text-xs font-semibold text-navy">
                  {COMPANY.address.line1}
                </span>
              </div>
              <iframe
                title="Landmark Inter Gulf LLC location map"
                src={MAPS_EMBED}
                className="h-full min-h-[420px] w-full border-0 grayscale-[0.2]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <motion.div
      whileHover={{ y: -2 }}
      className="group flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-5 shadow-premium transition-colors hover:border-gold/40"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gradient-to-br from-navy to-navy-700 text-gold transition-transform duration-300 group-hover:scale-105">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide-sm text-gold">
          {label}
        </p>
        <p className="mt-0.5 truncate text-sm font-medium text-navy sm:text-base">
          {value}
        </p>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }
  return content;
}
