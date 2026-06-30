"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Users,
  Wrench,
  HardHat,
  Factory,
  ClipboardList,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "./data";
import { SectionHeading, StaggerGroup, StaggerItem } from "./motion";

const ICONS: Record<string, LucideIcon> = {
  building: Building2,
  users: Users,
  wrench: Wrench,
  crane: HardHat,
  factory: Factory,
  clipboard: ClipboardList,
};

export function Services() {
  return (
    <section id="services" className="bg-soft-gradient relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title={<>Our <span className="text-gold-gradient">Services</span></>}
          description="Integrated solutions tailored to the needs of industries across Saudi Arabia — from skilled workforce to complete project delivery."
        />

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Building2;
            return (
              <StaggerItem key={service.title}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group relative h-full overflow-hidden rounded-2xl glass-card p-6 sm:p-7"
                >
                  {/* Hover gold top accent */}
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-light transition-transform duration-300 group-hover:scale-x-100" />

                  {/* Index watermark */}
                  <span className="pointer-events-none absolute right-4 top-3 font-display text-5xl font-bold text-navy/5 transition-colors group-hover:text-gold/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <div className="relative mb-5 inline-flex">
                    <div className="absolute inset-0 rounded-xl bg-gold/15 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-gold/20 bg-gradient-to-br from-navy to-navy-700 text-gold shadow-premium transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-7 w-7" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Learn more
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
