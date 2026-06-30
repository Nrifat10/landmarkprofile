"use client";

import { CLIENTS } from "./data";
import { SectionHeading } from "./motion";

export function ClientLogos() {
  const list = [...CLIENTS, ...CLIENTS];
  return (
    <section
      id="clients"
      className="bg-soft-gradient relative scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trusted By"
          title={<>Our <span className="text-gold-gradient">Clients</span></>}
          description="Proud to support leading international contractors on landmark projects across the Kingdom."
        />
      </div>

      {/* Marquee */}
      <div className="marquee-pause relative mt-12 overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#fbf9f4] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#fbf9f4] to-transparent sm:w-32" />

        <div
          className="flex w-max animate-marquee items-center gap-4 px-4"
          style={{ ["--marquee-duration" as string]: "42s" }}
        >
          {list.map((name, i) => (
            <ClientCard key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-muted-foreground">
        Hover to pause • Slide to explore our project partners
      </p>
    </section>
  );
}

function ClientCard({ name }: { name: string }) {
  return (
    <div className="group flex h-24 w-56 shrink-0 items-center justify-center rounded-xl border border-navy/10 bg-white/70 px-6 backdrop-blur-sm transition-all duration-300 hover:border-gold/40 hover:shadow-premium sm:w-64">
      <span className="text-center font-display text-base font-semibold text-navy/70 transition-colors duration-300 group-hover:text-navy sm:text-lg">
        {name}
      </span>
    </div>
  );
}
