"use client";

import {
  Phone,
  Mail,
  Globe,
  MapPin,
  UserPlus,
  ExternalLink,
} from "lucide-react";
import { COMPANY } from "./data";
import { downloadVCard } from "@/lib/vcard";
import { toast } from "@/hooks/use-toast";

export function Contact() {
  const handleSaveContact = () => {
    downloadVCard();
    toast({
      title: "Contact card downloaded",
      description: "Landmark Inter Gulf Co. LLC (.vcf) saved.",
    });
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/70 bg-[#FAFAF8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Direct Contact
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-navy sm:text-3xl">
              Let&apos;s Build Success Together
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={COMPANY.telephoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-navy-700"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              Call Office
            </a>
            <button
              type="button"
              onClick={handleSaveContact}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-gold cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5 text-gold" />
              Save Business Card
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            <ContactItem
              icon={<Phone className="h-4 w-4" />}
              label="Office Telephone"
              value={COMPANY.telephone}
              href={COMPANY.telephoneHref}
            />
            <ContactItem
              icon={<Globe className="h-4 w-4" />}
              label="Website"
              value={COMPANY.website}
              href={COMPANY.websiteUrl}
              external
            />
            <div className="sm:col-span-2">
              <ContactItem
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                value={COMPANY.email}
                href={`mailto:${COMPANY.email}`}
              />
            </div>
            <div className="sm:col-span-2">
              <a
                href={COMPANY.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-gold/60 sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                      Head Office — Jubail, KSA
                    </p>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-navy" />
                  </div>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-navy">
                    {COMPANY.address.line1}, {COMPANY.address.line2},{" "}
                    {COMPANY.address.city}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Clean Location Map */}
          <div className="relative h-[250px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card sm:h-full sm:min-h-[290px] lg:col-span-5">
            <a
              href={COMPANY.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-navy shadow-sm backdrop-blur-sm transition-colors hover:border-gold"
            >
              Open Maps
              <ExternalLink className="h-3 w-3 text-gold" />
            </a>
            <iframe
              title="Landmark Inter Gulf Co. LLC Head Office — Al Wahah, Jubail"
              src={COMPANY.address.mapsEmbed}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-gold/60"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-navy-700">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <p className="mt-0.5 break-all text-sm font-semibold text-navy sm:truncate">
          {value}
        </p>
      </div>
    </a>
  );
}
