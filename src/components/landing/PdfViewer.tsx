"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  ExternalLink,
  Maximize2,
  Loader2,
  Eye,
} from "lucide-react";
import { COMPANY } from "./data";
import { Reveal } from "./motion";

export function PdfViewer() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        });
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="profile" className="relative scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 flex flex-col items-center text-center">
          <span className="mb-3 flex items-center gap-2">
            <span className="h-px w-6 bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-luxury text-gold">
              Digital Company Profile
            </span>
            <span className="h-px w-6 bg-gold" />
          </span>
          <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl lg:text-[2.7rem]">
            Company Profile
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Explore our complete capabilities, services and project experience.
            Preview it instantly below — no download required.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            ref={wrapRef}
            className="relative overflow-hidden rounded-2xl border border-gold/25 bg-navy/5 shadow-premium"
          >
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 bg-white px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-gold">
                  <FileText className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-navy">
                    Landmark Company Profile
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    PDF Document • {COMPANY.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={COMPANY.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-gold hover:bg-gold/5"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Fullscreen</span>
                </a>
                <a
                  href={COMPANY.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-gold hover:bg-gold/5"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open</span>
                </a>
                <a
                  href={COMPANY.pdfPath}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-700"
                >
                  <Download className="h-3.5 w-3.5 text-gold" />
                  <span className="hidden sm:inline">Download</span>
                </a>
              </div>
            </div>

            {/* Viewer frame */}
            <div className="relative h-[78vh] min-h-[560px] w-full bg-[#3a3a3a]">
              {/* Loading state */}
              {!loaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-[#0d2a52] to-[#081b35] text-white">
                  <div className="relative">
                    <div className="absolute inset-0 animate-ping rounded-full bg-gold/30" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-white/5">
                      <FileText className="h-7 w-7 text-gold" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/80">
                    <Loader2 className="h-4 w-4 animate-spin text-gold" />
                    Loading company profile…
                  </div>
                  <div className="h-1.5 w-56 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light"
                      initial={{ width: "0%" }}
                      animate={{ width: ["0%", "85%", "95%"] }}
                      transition={{ duration: 2.4, ease: "easeInOut" }}
                    />
                  </div>
                  <p className="max-w-xs text-center text-xs text-white/50">
                    Preparing your digital brochure for instant preview
                  </p>
                </div>
              )}

              {/* The PDF iframe — lazy loaded when near viewport */}
              {inView && (
                <iframe
                  src={`${COMPANY.pdfPath}#view=FitH&toolbar=1`}
                  title="Landmark Inter Gulf LLC — Company Profile PDF"
                  className="absolute inset-0 h-full w-full border-0"
                  onLoad={() => setLoaded(true)}
                  loading="lazy"
                />
              )}

              {/* Fallback bar for environments without native PDF support */}
              {loaded === false && inView === false && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Eye className="h-6 w-6 text-white/30" />
                </div>
              )}
            </div>

            {/* Footer note */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/20 bg-white px-4 py-3 text-xs text-muted-foreground sm:px-6">
              <span>Tip: use the toolbar inside the viewer to zoom, search and navigate pages.</span>
              <a
                href={COMPANY.pdfPath}
                download
                className="font-semibold text-navy underline-offset-2 hover:underline"
              >
                Prefer a copy? Download the PDF →
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
