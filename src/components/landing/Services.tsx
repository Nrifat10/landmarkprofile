"use client";

import {
  Users,
  HardHat,
  Truck,
  Utensils,
  Fuel,
  Package,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "./data";

const ICONS: Record<string, LucideIcon> = {
  users: Users,
  crane: HardHat,
  truck: Truck,
  utensils: Utensils,
  fuel: Fuel,
  package: Package,
};

interface ServicesProps {
  onJumpToPage?: (page: number) => void;
}

export function Services({ onJumpToPage }: ServicesProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-slate-200/70 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Core Divisions
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-navy sm:text-3xl">
              Integrated Services Across Saudi Arabia
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Tap any service below to jump directly to its detailed brochure page in
            the profile viewer.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon] ?? Users;
            return (
              <article
                key={service.title}
                onClick={() => onJumpToPage?.(service.pdfPage)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onJumpToPage?.(service.pdfPage);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#FAFAF8] p-5 transition-all duration-200 hover:border-gold/60 hover:bg-white hover:shadow-card active:scale-[0.99] sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-navy-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-500 transition-colors group-hover:border-gold/50 group-hover:text-navy">
                      Page {service.pdfPage}
                      <ArrowUpRight className="h-3 w-3 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3.5">
                  {service.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
