"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Reveal } from "./motion";
import { COMPANY } from "./data";

export function CeoMessage() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24">
      {/* subtle gold orb */}
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-gold/8 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-navy/5 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-3xl border border-gold/20 bg-gradient-to-br from-white via-[#fdfbf6] to-[#f8f4ea] p-8 shadow-premium sm:p-12 lg:p-16">
            {/* large quote mark */}
            <div className="absolute -top-6 left-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold shadow-premium sm:left-12">
              <Quote className="h-7 w-7" fill="currentColor" />
            </div>

            {/* gold hairline accent */}
            <div className="mb-6 flex items-center gap-3 pt-4">
              <span className="h-px w-8 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-luxury text-gold">
                CEO Message
              </span>
            </div>

            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <p className="font-display text-2xl font-medium leading-relaxed text-navy sm:text-3xl lg:text-[2rem] lg:leading-[1.4]">
                People. Performance. Partnership.{" "}
                <span className="text-gold-gradient">That&apos;s our promise.</span>
              </p>

              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                At Landmark Inter Gulf LLC, our mission is simple yet powerful — to
                deliver world-class manpower, equipment, and transport solutions
                that build stronger projects and lasting partnerships. We are driven
                by a commitment to safety, quality, and integrity in everything we
                do.
              </p>

              <p className="font-display text-lg font-semibold italic text-navy sm:text-xl">
                Together, we build today for a stronger tomorrow.
              </p>
            </motion.blockquote>

            {/* signature */}
            <div className="mt-8 flex items-center gap-4 border-t border-gold/15 pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-700 font-display text-lg font-bold text-gold">
                K
              </div>
              <div>
                <p className="font-display text-base font-bold text-navy">
                  {COMPANY.ceo}
                </p>
                <p className="text-xs text-muted-foreground">
                  Chief Executive Officer • {COMPANY.name}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
