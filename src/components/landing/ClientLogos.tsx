"use client";

import Image from "next/image";
import { CLIENTS } from "./data";
import { SectionHeading } from "./motion";

export function ClientLogos() {
  // Duplicate for seamless infinite loop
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
          description="Proud to support leading organisations and international contractors on landmark projects across the Kingdom."
        />
      </div>

      {/* Marquee */}
      <div className="marquee-pause relative mt-12 overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#fbf9f4] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#fbf9f4] to-transparent sm:w-32" />

        <div
          className="flex w-max animate-marquee items-center gap-5 px-4"
          style={{ ["--marquee-duration" as string]: "55s" }}
        >
          {list.map((client, i) => (
            <ClientCard key={`${client.name}-${i}`} client={client} />
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-muted-foreground">
        Hover to pause • {CLIENTS.length} valued partners and counting
      </p>
    </section>
  );
}

function ClientCard({
  client,
}: {
  client: { name: string; logo: string };
}) {
  return (
    <div className="group relative flex h-28 w-52 shrink-0 items-center justify-center rounded-2xl border border-navy/8 bg-white px-6 shadow-[0_2px_12px_-4px_rgba(11,35,67,0.1)] transition-all duration-300 hover:border-gold/40 hover:shadow-[0_8px_28px_-8px_rgba(11,35,67,0.18)] sm:h-32 sm:w-60">
      <Image
        src={client.logo}
        alt={`${client.name} logo`}
        width={220}
        height={90}
        className="max-h-20 w-auto max-w-full object-contain opacity-70 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105"
        style={{ width: "auto", height: "auto" }}
        sizes="240px"
      />
    </div>
  );
}
