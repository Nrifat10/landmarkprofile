"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Copy,
  Check,
  FileCheck2,
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  COMPANY,
  REGISTRATION_ITEMS,
  COMPLIANCE_DOCUMENTS,
  MAJOR_DEPLOYMENTS,
  CLIENTS,
} from "./data";
import { toast } from "@/hooks/use-toast";

interface CredentialsProps {
  onJumpToPage?: (page: number) => void;
}

export function Credentials({ onJumpToPage }: CredentialsProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showAllDocs, setShowAllDocs] = useState(false);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      toast({
        title: `${label} copied`,
        description: value,
      });
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      toast({
        title: "Unable to copy",
        description: value,
      });
    }
  };

  const clientList = [...CLIENTS, ...CLIENTS];

  return (
    <section
      id="credentials"
      className="scroll-mt-20 border-t border-slate-200/70 bg-[#FAFAF8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Verified Credentials &amp; Track Record
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-navy sm:text-3xl">
              Registration, Compliance &amp; EPC Experience
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onJumpToPage?.(12)}
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-gold hover:text-navy cursor-pointer"
          >
            View Legal Page (p.12)
            <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
          </button>
        </div>

        {/* Two-column layout: Legal Registration + Major Project Deployments */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Official Legal & Aramco Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-6 lg:col-span-7">
            <div>
              {/* Aramco Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-navy px-4 py-3.5 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gold-light">
                      Saudi Aramco Supplier Management System
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Registered Vendor •{" "}
                      <span className="font-mono text-gold-light">
                        NO. {COMPANY.aramcoVendorNo}
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("Aramco Vendor No.", COMPANY.aramcoVendorNo)
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white transition-colors hover:border-gold/60 hover:bg-white/15 cursor-pointer"
                >
                  {copiedKey === "Aramco Vendor No." ? (
                    <Check className="h-3 w-3 text-gold-light" />
                  ) : (
                    <Copy className="h-3 w-3 text-gold-light" />
                  )}
                  Copy ID
                </button>
              </div>

              {/* Clean Registration Key-Value Grid */}
              <dl className="mt-4 divide-y divide-slate-100">
                {REGISTRATION_ITEMS.slice(1).map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2.5 py-2.5"
                  >
                    <dt className="min-w-0 text-xs leading-snug text-muted-foreground sm:text-[13px]">
                      {item.label}
                    </dt>
                    <dd className="flex shrink-0 items-center gap-1.5 text-right">
                      <span
                        className={`text-xs font-semibold text-navy sm:text-[13px] ${
                          item.copyable ? "font-mono" : ""
                        }`}
                      >
                        {item.value}
                      </span>
                      {"badge" in item && item.badge && (
                        <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 sm:inline">
                          {item.badge}
                        </span>
                      )}
                      {item.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(item.label, item.value)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-navy active:bg-slate-200 cursor-pointer"
                          aria-label={`Copy ${item.label}`}
                          title={`Copy ${item.label}`}
                        >
                          {copiedKey === item.label ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Documents Available on Request (Compact Toggle) */}
            <div className="mt-4 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-semibold text-navy">
                  <FileCheck2 className="h-4 w-4 shrink-0 text-gold" />
                  <span className="leading-snug">
                    12 Compliance Documents Available
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowAllDocs((v) => !v)}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-navy transition-colors hover:border-gold cursor-pointer"
                >
                  {showAllDocs ? "Hide" : "View list"}
                  {showAllDocs ? (
                    <ChevronUp className="h-3.5 w-3.5 text-gold" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 text-gold" />
                  )}
                </button>
              </div>
              {showAllDocs && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {COMPLIANCE_DOCUMENTS.map((doc) => (
                    <span
                      key={doc}
                      className="rounded-lg border border-slate-200/80 bg-[#FAFAF8] px-2.5 py-1 text-[11px] font-medium text-slate-600"
                    >
                      {doc}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Major EPC Project Experience */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-gold" />
                  <h3 className="font-display text-base font-semibold text-navy">
                    Major EPC Deployments
                  </h3>
                </div>
                <span className="text-[11px] font-medium text-muted-foreground">
                  Since 2017
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                4,500+ skilled personnel mobilized across 16+ industrial and
                energy projects in Saudi Arabia.
              </p>

              <ul className="mt-4 divide-y divide-slate-100">
                {MAJOR_DEPLOYMENTS.map((proj) => (
                  <li
                    key={proj.client}
                    className="flex items-center justify-between gap-2 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-navy sm:text-[13px]">
                        {proj.client}
                      </p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {proj.sites}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#FAFAF8] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/70">
                      {proj.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onJumpToPage?.(11)}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#FAFAF8] px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-gold hover:bg-white cursor-pointer"
            >
              Inspect Full 16-Project Record (Page 11)
              <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
            </button>
          </div>
        </div>

        {/* Minimal Client Logo Trust Strip */}
        <div className="mt-10">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Supporting Projects &amp; Contractors Across The Kingdom
          </p>
          <div className="marquee-pause relative mt-4 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#FAFAF8] to-transparent sm:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#FAFAF8] to-transparent sm:w-24" />

            <div
              className="flex w-max animate-marquee items-center gap-3.5"
              style={{ ["--marquee-duration" as string]: "52s" }}
            >
              {clientList.map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="flex h-16 w-32 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white px-4 transition-colors hover:border-gold/50 sm:h-[70px] sm:w-36"
                >
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={120}
                    height={48}
                    className="max-h-10 max-w-full object-contain opacity-75 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0"
                    sizes="144px"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
