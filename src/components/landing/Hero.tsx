"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Globe,
  ChevronDown,
  ShieldCheck,
  MapPin,
  Award,
  TrendingUp,
} from "lucide-react";
import { Logo } from "./Logo";
import { COMPANY } from "./data";

export function Hero() {
  return (
    <section
      id="top"
      className="bg-navy-gradient navy-texture relative isolate overflow-hidden"
    >
      {/* Decorative gold orbs */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-[#1c3f6b]/40 blur-3xl" />
      {/* Subtle radial spotlight from top */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(200,155,60,0.08),transparent)]" />

      {/* Top + bottom gold accent lines */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-4 pb-20 pt-32 text-center sm:px-6 lg:px-8">
        {/* Vision 2030 badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
          </span>
          <span className="text-[0.7rem] font-semibold uppercase tracking-luxury text-gold">
            Proudly Contributing to Vision 2030
          </span>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <div className="relative flex items-center justify-center">
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gold/15 blur-3xl" />
            <Logo onDark className="h-12 sm:h-16" />
          </div>
        </motion.div>

        {/* Company name */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl"
        >
          Landmark Inter Gulf <span className="text-gold-gradient">LLC</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="mt-5 text-sm font-semibold uppercase tracking-luxury text-gold sm:text-base"
        >
          Construction &nbsp;•&nbsp; Industrial Services &nbsp;•&nbsp; Manpower Supply
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg"
        >
          {COMPANY.description}
        </motion.p>

        {/* Primary buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <a
            href="#profile"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-4 text-sm font-bold text-navy shadow-gold transition-all hover:bg-gold-light hover:shadow-[0_12px_40px_-8px_rgba(200,155,60,0.6)] sm:w-auto"
          >
            <FileText className="h-[18px] w-[18px] transition-transform group-hover:scale-110" />
            View Company Profile
          </a>
          <a
            href={COMPANY.pdfPath}
            download
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-gold/60 hover:bg-white/10 sm:w-auto"
          >
            <Download className="h-[18px] w-[18px] text-gold transition-transform group-hover:scale-110" />
            Download PDF
          </a>
          <a
            href={COMPANY.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gold/40 px-7 py-4 text-sm font-bold text-gold transition-all hover:bg-gold/10 sm:w-auto"
          >
            <Globe className="h-[18px] w-[18px] transition-transform group-hover:scale-110" />
            Visit Website
          </a>
        </motion.div>

        {/* Quick stats — glass strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62 }}
          className="mt-12 grid w-full max-w-2xl grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md"
        >
          <QuickStat icon={<Award className="h-4 w-4" />} value="8+" label="Years" />
          <QuickStat
            icon={<TrendingUp className="h-4 w-4" />}
            value="16+"
            label="Projects"
            divider
          />
          <QuickStat
            icon={<ShieldCheck className="h-4 w-4" />}
            value="5000+"
            label="Workforce"
          />
        </motion.div>

        {/* Trust line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.72 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            {COMPANY.address.line1}
          </span>
          <span className="hidden h-3 w-px bg-white/15 sm:block" />
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" />
            Safety First • Quality Assured
          </span>
        </motion.div>

        {/* Scroll cue */}
        <motion.a
          href="#profile"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/40 transition-colors hover:text-gold sm:flex"
          aria-label="Scroll to company profile"
        >
          <span className="text-[0.65rem] uppercase tracking-luxury">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.span>
        </motion.a>
      </div>

      {/* Bottom fade into white */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
    </section>
  );
}

function QuickStat({
  icon,
  value,
  label,
  divider,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  divider?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center px-3 py-4 ${
        divider ? "border-x border-white/10" : ""
      }`}
    >
      <span className="mb-1 text-gold">{icon}</span>
      <span className="font-display text-xl font-bold text-white sm:text-2xl">
        {value}
      </span>
      <span className="text-[0.65rem] uppercase tracking-wide-sm text-white/55">
        {label}
      </span>
    </div>
  );
}
