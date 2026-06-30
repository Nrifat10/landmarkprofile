"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { STATS } from "./data";
import { Reveal } from "./motion";

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      {/* Gold divider top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <StatCard key={s.label} {...s} index={i} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function StatCard({
  value,
  suffix,
  label,
  sub,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  sub: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-gradient-to-br from-white to-[#fbf9f4] p-6 text-center shadow-premium transition-transform duration-300 hover:-translate-y-1 sm:p-8"
    >
      {/* corner accent */}
      <span className="absolute right-0 top-0 h-16 w-16 -translate-y-8 translate-x-8 rounded-full bg-gold/10 transition-transform duration-300 group-hover:translate-x-6 group-hover:-translate-y-6" />

      <div className="relative">
        <div className="flex items-baseline justify-center font-display text-4xl font-bold text-navy sm:text-5xl">
          <span>{display.toLocaleString()}</span>
          <span className="text-gold">{suffix}</span>
        </div>
        <div className="mx-auto my-3 h-px w-10 bg-gold/50" />
        <p className="text-sm font-semibold text-navy sm:text-base">{label}</p>
        <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
      </div>
    </div>
  );
}
