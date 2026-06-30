"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  ExternalLink,
  Maximize2,
  Loader2,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { COMPANY } from "./data";
import { Reveal } from "./motion";

type RenderState = "idle" | "loading" | "ready" | "error";

export function PdfViewer() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pdfDocRef = useRef<unknown>(null);
  const [state, setState] = useState<RenderState>("idle");
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [useIframe, setUseIframe] = useState(false);

  // Detect whether to use the native iframe (desktop browsers with built-in PDF viewers)
  // vs the PDF.js canvas renderer (mobile / Android / iOS where iframes show a blank stub)
  useEffect(() => {
    const ua = navigator.userAgent;
    const isMobile = /Android|iPhone|iPad|iPod|Mobile|Silk/i.test(ua);
    // Also feature-detect: if the browser can't render PDFs in iframes, use canvas
    // Most reliable: use canvas on mobile, iframe on desktop
    setUseIframe(!isMobile);
  }, []);

  // Render a single page to the canvas
  const renderPage = useCallback(async (pageNum: number) => {
    const pdfDoc = pdfDocRef.current as {
      getPage: (n: number) => Promise<{
        getViewport: (opts: { scale: number }) => { width: number; height: number };
        render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: { width: number; height: number } }) => { promise: Promise<void> };
      }>;
    } | null;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!pdfDoc || !canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    try {
      const page = await pdfDoc.getPage(pageNum);
      // Fit width to container, cap for performance
      const containerWidth = Math.min(container.clientWidth, 900);
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = Math.max(0.4, Math.min(2.2, containerWidth / baseViewport.width));
      const viewport = page.getViewport({ scale });

      // High-DPI rendering for crisp text on mobile
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Clear previous page
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, viewport.width, viewport.height);

      await page.render({ canvasContext: ctx, viewport }).promise;
      setCurrentPage(pageNum);
      setPageInput(String(pageNum));
    } catch (err) {
      console.error("Page render error:", err);
    }
  }, []);

  // Load the PDF document via PDF.js
  const loadPdf = useCallback(async () => {
    if (pdfDocRef.current || useIframe) return; // already loaded or using iframe
    setState("loading");
    try {
      // Dynamically import PDF.js (keeps initial bundle small)
      const pdfjsLib = await import("pdfjs-dist");
      // Use the worker as a URL — Next.js will serve it from node_modules via the public path
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();

      const loadingTask = pdfjsLib.getDocument({ url: COMPANY.pdfPath });
      const doc = await loadingTask.promise;
      pdfDocRef.current = doc;
      setNumPages(doc.numPages);
      setState("ready");
      await renderPage(1);
    } catch (err) {
      console.error("PDF load error:", err);
      setState("error");
    }
  }, [renderPage, useIframe]);

  // Start loading when scrolled near the viewer
  useEffect(() => {
    if (useIframe) return; // iframe handles its own loading
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            loadPdf();
            obs.disconnect();
          }
        });
      },
      { rootMargin: "300px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [loadPdf, useIframe]);

  // Re-render current page on resize (debounced)
  useEffect(() => {
    if (state !== "ready") return;
    let t: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => renderPage(currentPage), 200);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [state, currentPage, renderPage]);

  const goToPage = (n: number) => {
    if (n < 1 || n > numPages) return;
    renderPage(n);
  };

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
              {state === "loading" && (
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
                </div>
              )}

              {/* Error state — fallback to download/open */}
              {state === "error" && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-[#0d2a52] to-[#081b35] p-6 text-center text-white">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-white/5">
                    <FileText className="h-7 w-7 text-gold" />
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Preview unavailable on this device
                  </p>
                  <p className="max-w-xs text-xs text-white/60">
                    Your browser doesn&apos;t support inline PDF preview. Open or
                    download the profile below.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <a
                      href={COMPANY.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-navy"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Profile
                    </a>
                    <a
                      href={COMPANY.pdfPath}
                      download
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-5 py-2.5 text-xs font-bold text-gold"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </a>
                  </div>
                </div>
              )}

              {/* Native iframe viewer (desktop) */}
              {useIframe && (
                <iframe
                  src={`${COMPANY.pdfPath}#view=FitH&toolbar=1`}
                  title="Landmark Inter Gulf LLC — Company Profile PDF"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                />
              )}

              {/* PDF.js canvas viewer (mobile / fallback) */}
              {!useIframe && state !== "error" && (
                <div className="absolute inset-0 flex flex-col">
                  {/* Page controls (mobile) */}
                  <div className="flex shrink-0 items-center justify-center gap-3 border-b border-white/10 bg-[#2a2a2a] px-4 py-2.5 text-white">
                    <button
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-navy disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Previous page"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-1.5 text-xs">
                      <input
                        type="text"
                        value={pageInput}
                        onChange={(e) => setPageInput(e.target.value.replace(/[^0-9]/g, ""))}
                        onBlur={() => {
                          const n = parseInt(pageInput, 10);
                          if (!isNaN(n)) goToPage(n);
                          else setPageInput(String(currentPage));
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            const n = parseInt(pageInput, 10);
                            if (!isNaN(n)) goToPage(n);
                          }
                        }}
                        className="w-10 rounded border border-white/20 bg-white/10 px-1.5 py-1 text-center text-xs text-white outline-none focus:border-gold"
                        inputMode="numeric"
                      />
                      <span className="text-white/60">/ {numPages || "—"}</span>
                    </div>
                    <button
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage >= numPages}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-navy disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label="Next page"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>
                  {/* Canvas scroll area */}
                  <div
                    ref={containerRef}
                    className="scroll-elegant flex-1 overflow-auto bg-[#525659] p-3 sm:p-6"
                  >
                    <div className="flex justify-center">
                      <canvas
                        ref={canvasRef}
                        className="max-w-full rounded-md bg-white shadow-2xl"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer note */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/20 bg-white px-4 py-3 text-xs text-muted-foreground sm:px-6">
              <span>
                Tip: use the controls inside the viewer to zoom and navigate pages.
              </span>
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
