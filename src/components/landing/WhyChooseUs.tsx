"use client";

import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  ShieldCheck,
  Truck,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import { WHY_CHOOSE_US } from "./data";
import { SectionHeading, StaggerGroup, StaggerItem } from "./motion";

const ICONS: Record<string, LucideIcon> = {
  award: Award,
  "badge-check": BadgeCheck,
  shield: ShieldCheck,
  truck: Truck,
  briefcase: Briefcase,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="bg-navy-gradient navy-texture relative scroll-mt-24 overflow-hidden py-16 sm:py-24"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Why Choose Us"
          title={<>The Landmark <span className="text-gold-gradient">Advantage</span></>}
          description="We build long-term partnerships through integrity, transparency and consistent performance."
        />

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICONS[item.icon] ?? Award;
            return (
              <StaggerItem key={item.title} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group relative flex h-full items-start gap-4 rounded-2xl glass-navy p-6"
                >
                  <div className="relative shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-navy">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}

          {/* CTA card to fill the 6th slot on lg */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 to-gold/5 p-6">
              <p className="font-display text-xl font-bold text-white">
                Let&apos;s build success together.
              </p>
              <p className="mt-2 text-sm text-white/70">
                Discover how our team can power your next project.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-gold-light"
              >
                Get in touch →
              </a>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
