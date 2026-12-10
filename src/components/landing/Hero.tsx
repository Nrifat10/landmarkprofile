"use client";

import {
  BookOpen,
  Download,
  Phone,
  Mail,
  UserPlus,
  Share2,
  ShieldCheck,
  MapPin,
  Globe,
} from "lucide-react";
import { COMPANY, KEY_METRICS } from "./data";
import { downloadVCard } from "@/lib/vcard";
import { toast } from "@/hooks/use-toast";

export function Hero() {
  const handleSaveContact = () => {
    downloadVCard();
    toast({
      title: "Contact card downloaded",
      description: "Landmark Inter Gulf Co. LLC (.vcf) is ready to save to your contacts.",
    });
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.origin : `https://${COMPANY.domain}`;
    const shareData = {
      title: `${COMPANY.name} — Company Profile`,
      text: `${COMPANY.name} (Saudi Aramco Registered Vendor No. ${COMPANY.aramcoVendorNo}) — Official Digital Company Profile`,
      url: shareUrl,
    };

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Profile link copied",
        description: "Ready to paste and share.",
      });
    } catch {
      // User dismissed native share dialog
    }
  };

  return (
    <section
      id="top"
      className="bg-navy-surface relative isolate overflow-hidden pt-20 pb-10 text-white sm:pt-24 sm:pb-14"
    >
      {/* Subtle gold hairline at bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          {/* Left: Identity & Positioning */}
          <div className="max-w-2xl">
            {/* Saudi Aramco Vendor Credential Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-[10px] font-medium tracking-wide text-gold-light sm:px-3.5 sm:text-[11px]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold" />
              <span className="font-semibold uppercase tracking-wider text-white whitespace-nowrap">
                Saudi Aramco Vendor
                <span className="hidden sm:inline"> • Registered</span>
              </span>
              <span className="h-3 w-px bg-gold/35" />
              <span className="font-mono font-semibold text-gold-light whitespace-nowrap">
                NO. {COMPANY.aramcoVendorNo}
              </span>
            </div>

            {/* Company Name + Arabic Legal Name */}
            <div className="mt-4 sm:mt-5">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
                {COMPANY.name}
              </h1>
              <p
                dir="rtl"
                className="mt-1.5 w-fit text-left text-base font-medium text-gold-light/90 sm:text-lg"
              >
                {COMPANY.arabicName}
              </p>
            </div>

            {/* Concise Value Statement */}
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
              <span className="font-medium text-white">{COMPANY.headline}</span>{" "}
              Integrated Manpower Supply, Equipment Rental, Transport, Hospitality,
              Petrol Station Services &amp; Industrial Trading across Saudi Arabia.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="#profile"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-4 text-sm font-semibold text-navy transition-colors hover:bg-gold-light sm:flex-none sm:px-6"
              >
                <BookOpen className="h-4 w-4 shrink-0" />
                View Profile
              </a>
              <a
                href={COMPANY.pdfPath}
                download={COMPANY.pdfDownloadName}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:border-gold/50 hover:bg-white/10 sm:flex-none sm:px-6"
              >
                <Download className="h-4 w-4 shrink-0 text-gold" />
                Download PDF
              </a>
            </div>

            {/* Digital Business Card One-Tap Quick Actions */}
            <div className="mt-3.5 grid grid-cols-4 gap-2 sm:inline-flex sm:flex-wrap sm:gap-2">
              <a
                href={COMPANY.telephoneHref}
                className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2.5 text-[11px] font-medium text-white/85 transition-colors hover:border-gold/40 hover:bg-white/[0.08] sm:flex-row sm:gap-1.5 sm:rounded-full sm:px-3.5 sm:py-2 sm:text-xs"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                <span>Call</span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2.5 text-[11px] font-medium text-white/85 transition-colors hover:border-gold/40 hover:bg-white/[0.08] sm:flex-row sm:gap-1.5 sm:rounded-full sm:px-3.5 sm:py-2 sm:text-xs"
              >
                <Mail className="h-3.5 w-3.5 text-gold" />
                <span>Email</span>
              </a>
              <button
                type="button"
                onClick={handleSaveContact}
                className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2.5 text-[11px] font-medium text-white/85 transition-colors hover:border-gold/40 hover:bg-white/[0.08] sm:flex-row sm:gap-1.5 sm:rounded-full sm:px-3.5 sm:py-2 sm:text-xs cursor-pointer"
              >
                <UserPlus className="h-3.5 w-3.5 text-gold" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2.5 text-[11px] font-medium text-white/85 transition-colors hover:border-gold/40 hover:bg-white/[0.08] sm:flex-row sm:gap-1.5 sm:rounded-full sm:px-3.5 sm:py-2 sm:text-xs cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5 text-gold" />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Right: Minimal Company Snapshot Metrics */}
          <div className="w-full lg:w-[340px] lg:shrink-0">
            <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-sm sm:grid-cols-4 lg:grid-cols-2">
              {KEY_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`flex flex-col justify-center px-3.5 py-3 text-left sm:px-4 sm:py-3.5 ${
                    idx % 2 === 1 ? "border-l border-white/10" : ""
                  } ${idx >= 2 ? "border-t border-white/10 sm:border-t-0 sm:border-l lg:border-t" : ""} ${
                    idx === 2 ? "lg:border-l-0" : ""
                  }`}
                >
                  <span className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {metric.value}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-white/65 sm:text-xs">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-gold" />
                Al Wahah, Jubail, KSA
              </span>
              <a
                href={COMPANY.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-gold-light"
              >
                <Globe className="h-3 w-3 text-gold" />
                {COMPANY.website}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
