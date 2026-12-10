"use client";

import { ArrowUpRight } from "lucide-react";
import { COMPANY } from "./data";

interface CeoMessageProps {
  onJumpToPage?: (page: number) => void;
}

export function CeoMessage({ onJumpToPage }: CeoMessageProps) {
  return (
    <section className="border-t border-slate-200/70 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200/80 bg-[#FAFAF8] p-6 sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Message From Leadership
            </p>
            <button
              type="button"
              onClick={() => onJumpToPage?.(13)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-navy cursor-pointer"
            >
              Page 13
              <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
            </button>
          </div>

          <blockquote className="mt-4 space-y-4">
            <p className="font-display text-xl font-semibold leading-snug text-navy sm:text-2xl">
              &ldquo;People. Performance. Partnership.{" "}
              <span className="text-gold">That&apos;s our promise.</span>&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              At {COMPANY.name}, our mission is simple yet powerful — to deliver
              world-class manpower, equipment, and transport solutions that build
              stronger projects and lasting partnerships. We are driven by a
              commitment to safety, quality, and integrity in everything we do.
              Our people are our greatest strength, and together we build today
              for a stronger tomorrow.
            </p>
          </blockquote>

          <div className="mt-6 flex items-center gap-3.5 border-t border-slate-200/80 pt-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-semibold text-gold">
              KN
            </div>
            <div>
              <p className="text-sm font-semibold text-navy">{COMPANY.ceo}</p>
              <p className="text-xs text-muted-foreground">
                {COMPANY.ceoTitle} • {COMPANY.name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
