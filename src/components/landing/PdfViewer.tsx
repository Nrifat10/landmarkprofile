"use client";

import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  useCallback,
  type Ref,
  type TouchEvent,
} from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  LayoutGrid,
  ScrollText,
  BookOpen,
  Share2,
  FileText,
  Loader2,
  X,
} from "lucide-react";
import { COMPANY, PDF_CHAPTERS } from "./data";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

type RenderState = "loading" | "ready" | "error";
type ViewMode = "single" | "scroll" | "grid";

const ZOOM_STEPS = [0.75, 1, 1.25, 1.5, 1.75, 2, 2.5] as const;
const MAX_CANVAS_PIXELS = 12_000_000; // Safe cap for iOS Safari & mobile GPUs

export interface PdfViewerHandle {
  jumpToPage: (page: number) => void;
}

interface PdfViewerProps {
  ref?: Ref<PdfViewerHandle>;
}

/**
 * Reusable lazy canvas renderer for a single PDF page.
 * Used by Continuous Scroll Mode and Thumbnail Grid Mode.
 */
function LazyPdfPage({
  pdfDoc,
  pageNumber,
  targetWidth,
  zoom = 1,
  rootElement,
  onVisible,
  onClick,
  isActive,
  showCaption,
  darkSurface,
  className,
}: {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  targetWidth: number;
  zoom?: number;
  rootElement?: HTMLElement | null;
  onVisible?: (page: number) => void;
  onClick?: () => void;
  isActive?: boolean;
  showCaption?: boolean;
  darkSurface?: boolean;
  className?: string;
}) {
  const holderRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const [inRange, setInRange] = useState(pageNumber <= 3);
  const [rendered, setRendered] = useState(false);

  const chapter = PDF_CHAPTERS[pageNumber - 1];

  useEffect(() => {
    const el = holderRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInRange(true);
          }
        }
      },
      { root: rootElement ?? null, rootMargin: "500px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootElement]);

  useEffect(() => {
    if (!onVisible) return;
    const el = holderRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            onVisible(pageNumber);
          }
        }
      },
      { root: rootElement ?? null, threshold: [0.45, 0.7] }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [onVisible, pageNumber, rootElement]);

  useEffect(() => {
    if (!inRange || targetWidth <= 0) return;
    let cancelled = false;

    const render = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
        renderTaskRef.current = null;
      }

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const cssScale = Math.max(0.2, (targetWidth * zoom) / baseViewport.width);
        const cssViewport = page.getViewport({ scale: cssScale });

        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rawPixels =
          cssViewport.width * dpr * (cssViewport.height * dpr);
        if (rawPixels > MAX_CANVAS_PIXELS) {
          dpr = Math.sqrt(
            MAX_CANVAS_PIXELS / (cssViewport.width * cssViewport.height)
          );
        }

        canvas.width = Math.max(1, Math.floor(cssViewport.width * dpr));
        canvas.height = Math.max(1, Math.floor(cssViewport.height * dpr));
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        const task = page.render({
          canvas,
          viewport: cssViewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        });
        renderTaskRef.current = task;
        await task.promise;
        if (!cancelled) {
          setRendered(true);
        }
      } catch (err: unknown) {
        const name =
          err && typeof err === "object" && "name" in err
            ? String((err as { name: string }).name)
            : "";
        if (name !== "RenderingCancelledException") {
          console.error(`Failed rendering page ${pageNumber}:`, err);
        }
      }
    };

    render();
    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [inRange, pdfDoc, pageNumber, targetWidth, zoom]);

  return (
    <div
      ref={holderRef}
      data-pdf-page={pageNumber}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={cn(
        "relative flex flex-col items-center",
        onClick && "group cursor-pointer text-left",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-lg bg-white transition-all duration-200",
          onClick
            ? isActive
              ? "ring-2 ring-gold shadow-lg"
              : "ring-1 ring-slate-300/80 group-hover:ring-gold/80 group-hover:shadow-md"
            : "shadow-[0_12px_32px_-12px_rgba(9,27,52,0.28)]"
        )}
        style={
          !rendered
            ? {
                width: Math.floor(targetWidth * zoom),
                aspectRatio: "1 / 1.414",
              }
            : undefined
        }
      >
        {!rendered && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin text-gold" />
            <span className="font-mono text-[10px]">p.{pageNumber}</span>
          </div>
        )}
        <canvas ref={canvasRef} className="block max-w-none bg-white" />
      </div>

      {showCaption && (
        <div className="mt-2 flex w-full items-center justify-between gap-2 px-0.5">
          <span
            className={cn(
              "truncate text-xs font-medium",
              darkSurface
                ? isActive
                  ? "text-gold-light"
                  : "text-white/80"
                : isActive
                ? "font-semibold text-navy"
                : "text-slate-600"
            )}
          >
            {chapter?.shortLabel ?? `Page ${pageNumber}`}
          </span>
          <span
            className={cn(
              "shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",
              isActive
                ? "bg-gold text-navy"
                : darkSurface
                ? "bg-white/10 text-white/60"
                : "bg-slate-200/80 text-slate-600"
            )}
          >
            {String(pageNumber).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
}

export function PdfViewer({ ref }: PdfViewerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const singleCanvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const chapterBarRef = useRef<HTMLDivElement>(null);
  const modalChapterBarRef = useRef<HTMLDivElement>(null);

  // Use state for the active scroll container so IntersectionObserver & ResizeObserver stay reactive
  const [stageNode, setStageNode] = useState<HTMLDivElement | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [state, setState] = useState<RenderState>("loading");
  const [loadProgress, setLoadProgress] = useState(0);
  const [loadedMB, setLoadedMB] = useState<string | null>(null);
  const [numPages, setNumPages] = useState<number>(COMPANY.pdfPages);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [editingPageInput, setEditingPageInput] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("single");
  const [zoom, setZoom] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [pageRendering, setPageRendering] = useState<boolean>(false);
  const [stageWidth, setStageWidth] = useState<number>(720);

  // Touch gesture refs (for mobile swipe, double-tap zoom & 2-finger pinch zoom)
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const pinchStartRef = useRef<{ distance: number; startZoom: number } | null>(null);
  const lastTapRef = useRef<number>(0);
  const [pinchPreviewScale, setPinchPreviewScale] = useState<number>(1);

  // Load PDF document once via PDF.js
  useEffect(() => {
    let active = true;
    let loadingTask: { destroy: () => Promise<void> } | null = null;

    const load = async () => {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url
        ).toString();

        const task = pdfjsLib.getDocument({
          url: COMPANY.pdfPath,
        });
        loadingTask = task;

        task.onProgress = (progressData: {
          loaded: number;
          total: number;
        }) => {
          if (!active) return;
          if (progressData.total > 0) {
            const pct = Math.min(
              100,
              Math.round((progressData.loaded / progressData.total) * 100)
            );
            setLoadProgress(pct);
            setLoadedMB((progressData.loaded / (1024 * 1024)).toFixed(1));
          }
        };

        const doc = await task.promise;
        if (!active) {
          task.destroy().catch(() => {});
          return;
        }

        // Apply optional ?page=N deep-link from URL
        if (typeof window !== "undefined") {
          const params = new URLSearchParams(window.location.search);
          const requested = parseInt(params.get("page") || "", 10);
          if (!Number.isNaN(requested) && requested >= 1 && requested <= doc.numPages) {
            setCurrentPage(requested);
          }
        }

        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoadProgress(100);
        setState("ready");
      } catch (err) {
        console.error("Smart PDF Viewer load error:", err);
        if (active) setState("error");
      }
    };

    load();
    return () => {
      active = false;
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, []);

  // Track active stage width via ResizeObserver
  useEffect(() => {
    if (!stageNode) return;

    const updateWidth = () => {
      const padding = window.innerWidth < 640 ? 24 : 56;
      const maxReadableWidth = isFullscreen ? 940 : 820;
      const computed = Math.max(
        260,
        Math.min(stageNode.clientWidth - padding, maxReadableWidth)
      );
      setStageWidth(computed);
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(stageNode);
    return () => ro.disconnect();
  }, [stageNode, isFullscreen]);

  // Render active page in Single-Page mode
  useEffect(() => {
    if (state !== "ready" || !pdfDoc || viewMode !== "single") return;
    const canvas = singleCanvasRef.current;
    if (!canvas) return;

    let cancelled = false;

    const renderSinglePage = async () => {
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
        renderTaskRef.current = null;
      }

      setPageRendering(true);
      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const cssScale = Math.max(0.35, (stageWidth * zoom) / baseViewport.width);
        const cssViewport = page.getViewport({ scale: cssScale });

        let dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const rawPixels =
          cssViewport.width * dpr * (cssViewport.height * dpr);
        if (rawPixels > MAX_CANVAS_PIXELS) {
          dpr = Math.sqrt(
            MAX_CANVAS_PIXELS / (cssViewport.width * cssViewport.height)
          );
        }

        canvas.width = Math.max(1, Math.floor(cssViewport.width * dpr));
        canvas.height = Math.max(1, Math.floor(cssViewport.height * dpr));
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        const task = page.render({
          canvas,
          viewport: cssViewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        });
        renderTaskRef.current = task;
        await task.promise;

        if (!cancelled) {
          setPageRendering(false);
          // Warm adjacent page dictionaries for instant turns
          if (currentPage < pdfDoc.numPages) {
            pdfDoc.getPage(currentPage + 1).catch(() => {});
          }
          if (currentPage > 1) {
            pdfDoc.getPage(currentPage - 1).catch(() => {});
          }
        }
      } catch (err: unknown) {
        const name =
          err && typeof err === "object" && "name" in err
            ? String((err as { name: string }).name)
            : "";
        if (name !== "RenderingCancelledException") {
          console.error("Single page render error:", err);
          if (!cancelled) setPageRendering(false);
        }
      }
    };

    renderSinglePage();
    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [state, pdfDoc, currentPage, stageWidth, zoom, viewMode, isFullscreen]);

  // Auto-center active chapter pill inside horizontal strip (without scrolling window)
  useEffect(() => {
    const bar = isFullscreen ? modalChapterBarRef.current : chapterBarRef.current;
    if (!bar) return;
    const activeBtn = bar.querySelector<HTMLButtonElement>(
      `[data-chapter-page="${currentPage}"]`
    );
    if (!activeBtn) return;
    const targetLeft =
      activeBtn.offsetLeft - bar.clientWidth / 2 + activeBtn.clientWidth / 2;
    bar.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [currentPage, isFullscreen]);

  // Navigation helper
  const goToPage = useCallback(
    (target: number, options?: { switchToSingle?: boolean }) => {
      const clamped = Math.max(1, Math.min(numPages, target));
      setCurrentPage(clamped);
      setEditingPageInput(null);

      if (options?.switchToSingle && viewMode !== "single") {
        setViewMode("single");
      }

      if (viewMode === "scroll" && !options?.switchToSingle && stageNode) {
        const pageEl = stageNode.querySelector<HTMLElement>(
          `[data-pdf-page="${clamped}"]`
        );
        if (pageEl) {
          stageNode.scrollTo({
            top: Math.max(0, pageEl.offsetTop - 16),
            behavior: "smooth",
          });
        }
      } else if (stageNode) {
        stageNode.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [numPages, viewMode, stageNode]
  );

  // Expose imperative jumpToPage handle for Service & Credential cards
  useImperativeHandle(
    ref,
    () => ({
      jumpToPage(page: number) {
        goToPage(page, { switchToSingle: viewMode === "grid" });
        sectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      },
    }),
    [goToPage, viewMode]
  );

  // Lock body scroll & keyboard shortcuts when Fullscreen is open
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      } else if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goToPage(currentPage + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goToPage(currentPage - 1);
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoom((z) => ZOOM_STEPS.find((s) => s > z) ?? z);
      } else if (e.key === "-") {
        e.preventDefault();
        setZoom((z) => [...ZOOM_STEPS].reverse().find((s) => s < z) ?? z);
      } else if (e.key === "0") {
        e.preventDefault();
        setZoom(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isFullscreen, currentPage, goToPage]);

  const zoomIn = () => setZoom((z) => ZOOM_STEPS.find((s) => s > z) ?? z);
  const zoomOut = () =>
    setZoom((z) => [...ZOOM_STEPS].reverse().find((s) => s < z) ?? z);
  const resetZoom = () => setZoom(1);
  const toggleSmartZoom = () => setZoom((z) => (z > 1.05 ? 1 : 1.65));

  const handleShareCurrentPage = async () => {
    const chapter = PDF_CHAPTERS[currentPage - 1];
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : `https://${COMPANY.domain}`;
    const url =
      currentPage === 1 ? origin : `${origin}/?page=${currentPage}#profile`;

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: `${COMPANY.name} — ${chapter?.label ?? `Page ${currentPage}`}`,
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast({
        title: `Page ${currentPage} link copied`,
        description: chapter ? chapter.label : url,
      });
    } catch {
      // cancelled
    }
  };

  const getTouchDistance = (t1: { clientX: number; clientY: number }, t2: { clientX: number; clientY: number }) =>
    Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && viewMode !== "grid") {
      touchStartRef.current = null;
      pinchStartRef.current = {
        distance: getTouchDistance(e.touches[0], e.touches[1]),
        startZoom: zoom,
      };
      setPinchPreviewScale(1);
      return;
    }
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const pinch = pinchStartRef.current;
    if (!pinch || e.touches.length !== 2) return;
    const currentDist = getTouchDistance(e.touches[0], e.touches[1]);
    if (pinch.distance <= 0) return;
    const ratio = currentDist / pinch.distance;
    const clampedTarget = Math.max(0.75, Math.min(2.5, pinch.startZoom * ratio));
    setPinchPreviewScale(clampedTarget / zoom);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    // Commit two-finger pinch zoom when gesture ends
    if (pinchStartRef.current) {
      if (e.touches.length < 2) {
        const nextZoom = Math.max(
          0.75,
          Math.min(2.5, Math.round(zoom * pinchPreviewScale * 20) / 20)
        );
        pinchStartRef.current = null;
        setPinchPreviewScale(1);
        if (Math.abs(nextZoom - zoom) >= 0.08) {
          setZoom(nextZoom);
        }
      }
      return;
    }

    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const dt = Date.now() - start.time;

    if (
      viewMode === "single" &&
      zoom <= 1.01 &&
      dt < 500 &&
      Math.abs(dx) > 48 &&
      Math.abs(dx) > Math.abs(dy) * 1.3
    ) {
      if (dx < 0 && currentPage < numPages) {
        goToPage(currentPage + 1);
      } else if (dx > 0 && currentPage > 1) {
        goToPage(currentPage - 1);
      }
      return;
    }

    if (
      viewMode === "single" &&
      dt < 260 &&
      Math.abs(dx) < 12 &&
      Math.abs(dy) < 12
    ) {
      const now = Date.now();
      if (now - lastTapRef.current < 300) {
        toggleSmartZoom();
        lastTapRef.current = 0;
      } else {
        lastTapRef.current = now;
      }
    }
  };

  const activeChapter = PDF_CHAPTERS[currentPage - 1];
  const progressPct = Math.round((currentPage / Math.max(1, numPages)) * 100);
  const displayedPageInput = editingPageInput ?? String(currentPage);
  const thumbWidth = stageWidth < 460 ? 150 : 210;

  const readerShell = (
    <div
      className={cn(
        "flex flex-col overflow-hidden",
        isFullscreen
          ? "h-full w-full bg-[#0A101B] text-white"
          : "rounded-2xl border border-slate-200/90 bg-white shadow-viewer"
      )}
    >
      {/* Top Toolbar — crisp single row on both mobile (344px+) and desktop */}
      <div
        className={cn(
          "flex items-center justify-between gap-1.5 px-2.5 py-2 sm:gap-2 sm:px-4 sm:py-2.5",
          isFullscreen
            ? "border-b border-white/10 bg-[#0D1626]"
            : "border-b border-slate-200/80 bg-white"
        )}
      >
        {/* Left: Page Counter + Active Chapter */}
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage <= 1 || state !== "ready"}
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed sm:h-8 sm:w-8",
                isFullscreen
                  ? "text-white/80 hover:bg-white/10"
                  : "text-navy hover:bg-slate-100"
              )}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1 font-mono text-[11px] sm:text-xs">
              <input
                type="text"
                inputMode="numeric"
                aria-label="Current page number"
                value={displayedPageInput}
                onFocus={() => setEditingPageInput(String(currentPage))}
                onChange={(e) =>
                  setEditingPageInput(e.target.value.replace(/[^0-9]/g, ""))
                }
                onBlur={() => {
                  const n = parseInt(displayedPageInput, 10);
                  if (!Number.isNaN(n)) goToPage(n);
                  else setEditingPageInput(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const n = parseInt(displayedPageInput, 10);
                    if (!Number.isNaN(n)) goToPage(n);
                    (e.target as HTMLInputElement).blur();
                  }
                }}
                className={cn(
                  "h-7 w-8 rounded-md border text-center text-[11px] font-semibold outline-none transition-colors sm:w-9 sm:text-xs",
                  isFullscreen
                    ? "border-white/15 bg-white/5 text-white focus:border-gold"
                    : "border-slate-200 bg-slate-50 text-navy focus:border-gold"
                )}
              />
              <span className={cn("whitespace-nowrap", isFullscreen ? "text-white/50" : "text-slate-400")}>
                / {numPages}
              </span>
            </div>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= numPages || state !== "ready"}
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed sm:h-8 sm:w-8",
                isFullscreen
                  ? "text-white/80 hover:bg-white/10"
                  : "text-navy hover:bg-slate-100"
              )}
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <span
            className={cn(
              "hidden h-4 w-px md:block",
              isFullscreen ? "bg-white/15" : "bg-slate-200"
            )}
          />
          <span
            className={cn(
              "hidden truncate text-xs font-medium md:inline",
              isFullscreen ? "text-white/75" : "text-slate-600"
            )}
          >
            {activeChapter?.label}
          </span>
        </div>

        {/* Right: Modes, Zoom (desktop), Share (desktop), Fullscreen, Download */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <div
            className={cn(
              "inline-flex items-center rounded-lg p-0.5",
              isFullscreen ? "bg-white/8" : "bg-slate-100"
            )}
            role="group"
            aria-label="Reading mode"
          >
            {(
              [
                { id: "single", label: "Page", icon: BookOpen },
                { id: "scroll", label: "Scroll", icon: ScrollText },
                { id: "grid", label: "All", icon: LayoutGrid },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={cn(
                    "inline-flex h-7 items-center justify-center gap-1 rounded-md px-2 text-[11px] font-semibold transition-all cursor-pointer",
                    active
                      ? isFullscreen
                        ? "bg-gold text-navy shadow-xs"
                        : "bg-white text-navy shadow-xs"
                      : isFullscreen
                      ? "text-white/65 hover:text-white"
                      : "text-slate-500 hover:text-navy"
                  )}
                  title={`${label} view`}
                  aria-label={`${label} view`}
                  aria-pressed={active}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              );
            })}
          </div>

          {viewMode !== "grid" && (
            <div
              className={cn(
                "hidden items-center gap-0.5 rounded-lg p-0.5 sm:inline-flex",
                isFullscreen ? "bg-white/8" : "bg-slate-100"
              )}
            >
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= ZOOM_STEPS[0]}
                className={cn(
                  "inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed",
                  isFullscreen
                    ? "text-white/80 hover:bg-white/10"
                    : "text-navy hover:bg-white"
                )}
                aria-label="Zoom out"
                title="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                className={cn(
                  "min-w-[44px] rounded-md px-1.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer",
                  isFullscreen
                    ? "text-white/85 hover:bg-white/10"
                    : "text-navy hover:bg-white"
                )}
                title="Reset zoom to fit width"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                className={cn(
                  "inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed",
                  isFullscreen
                    ? "text-white/80 hover:bg-white/10"
                    : "text-navy hover:bg-white"
                )}
                aria-label="Zoom in"
                title="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleShareCurrentPage}
            className={cn(
              "hidden h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer sm:inline-flex",
              isFullscreen
                ? "border-white/15 text-white/80 hover:border-gold/60 hover:text-gold-light"
                : "border-slate-200 text-navy hover:border-gold hover:bg-slate-50"
            )}
            aria-label="Share current page link"
            title="Share link to this page"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer",
              isFullscreen
                ? "border-white/15 bg-white/10 text-white hover:border-gold/60"
                : "border-slate-200 text-navy hover:border-gold hover:bg-slate-50"
            )}
            aria-label={isFullscreen ? "Exit fullscreen" : "Open fullscreen reader"}
            title={isFullscreen ? "Exit fullscreen (Esc)" : "Fullscreen"}
          >
            {isFullscreen ? (
              <X className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>

          <a
            href={COMPANY.pdfPath}
            download={COMPANY.pdfDownloadName}
            className={cn(
              "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-colors sm:px-3",
              isFullscreen
                ? "bg-gold text-navy hover:bg-gold-light"
                : "bg-navy text-white hover:bg-navy-700"
            )}
            aria-label="Download full PDF"
            title="Download full PDF"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Download</span>
          </a>
        </div>
      </div>

      {/* Slim Reading Progress Bar */}
      <div
        className={cn(
          "h-[2px] w-full overflow-hidden",
          isFullscreen ? "bg-white/10" : "bg-slate-100"
        )}
      >
        <div
          className="h-full bg-gold transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Smart Chapter Quick-Jump Strip */}
      <div
        ref={isFullscreen ? modalChapterBarRef : chapterBarRef}
        className={cn(
          "no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-2 sm:px-4",
          isFullscreen
            ? "border-b border-white/10 bg-[#0B1321]"
            : "border-b border-slate-200/70 bg-[#FAFAF8]"
        )}
      >
        {PDF_CHAPTERS.map((ch) => {
          const active = ch.page === currentPage;
          return (
            <button
              key={ch.page}
              type="button"
              data-chapter-page={ch.page}
              onClick={() =>
                goToPage(ch.page, { switchToSingle: viewMode === "grid" })
              }
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer",
                active
                  ? isFullscreen
                    ? "bg-gold font-semibold text-navy"
                    : "bg-navy font-semibold text-white shadow-xs"
                  : isFullscreen
                  ? "bg-white/[0.06] text-white/70 hover:bg-white/12 hover:text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-navy hover:ring-gold/60"
              )}
            >
              <span
                className={cn(
                  "font-mono text-[10px]",
                  active
                    ? isFullscreen
                      ? "text-navy/80"
                      : "text-gold-light"
                    : isFullscreen
                    ? "text-white/40"
                    : "text-slate-400"
                )}
              >
                {ch.page}
              </span>
              <span>{ch.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Main Viewer Stage — auto-hugs A4 page on mobile at 100% zoom so page scrolling is never trapped */}
      <div
        ref={setStageNode}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={cn(
          "scroll-reader relative flex-1",
          isFullscreen
            ? "overflow-auto bg-[#080D16]"
            : viewMode === "single" && zoom <= 1.01
            ? "min-h-[380px] overflow-x-hidden bg-[#ECEAE4] sm:h-[74svh] sm:min-h-[520px] sm:max-h-[860px] sm:overflow-auto"
            : "h-[70svh] min-h-[440px] max-h-[860px] overflow-auto bg-[#ECEAE4] sm:h-[74svh]"
        )}
      >
        {/* Loading State */}
        {state === "loading" && (
          <div className="flex h-full min-h-[460px] flex-col items-center justify-center gap-4 p-6 text-center">
            <div
              className={cn(
                "flex h-14 w-14 items-center justify-center rounded-2xl border",
                isFullscreen
                  ? "border-gold/30 bg-white/5 text-gold"
                  : "border-gold/30 bg-white text-navy shadow-card"
              )}
            >
              <FileText className="h-6 w-6 text-gold" />
            </div>
            <div>
              <p
                className={cn(
                  "text-sm font-semibold",
                  isFullscreen ? "text-white" : "text-navy"
                )}
              >
                Loading Smart Profile Viewer…
              </p>
              <p
                className={cn(
                  "mt-1 font-mono text-xs",
                  isFullscreen ? "text-white/60" : "text-slate-500"
                )}
              >
                {loadProgress > 0
                  ? `${loadProgress}% • ${loadedMB ?? "0.0"} / ${COMPANY.pdfSizeLabel}`
                  : `${COMPANY.pdfPages} pages • ${COMPANY.pdfSizeLabel}`}
              </p>
            </div>
            <div
              className={cn(
                "h-1.5 w-52 overflow-hidden rounded-full",
                isFullscreen ? "bg-white/10" : "bg-slate-300/70"
              )}
            >
              <div
                className="h-full rounded-full bg-gold transition-all duration-200"
                style={{ width: `${Math.max(12, loadProgress)}%` }}
              />
            </div>
          </div>
        )}

        {/* Error Fallback */}
        {state === "error" && (
          <div className="flex h-full min-h-[460px] flex-col items-center justify-center gap-4 p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold">
              <FileText className="h-6 w-6" />
            </div>
            <div className="max-w-xs">
              <p
                className={cn(
                  "text-sm font-semibold",
                  isFullscreen ? "text-white" : "text-navy"
                )}
              >
                Unable to load inline preview
              </p>
              <p
                className={cn(
                  "mt-1 text-xs",
                  isFullscreen ? "text-white/60" : "text-slate-500"
                )}
              >
                Open the profile directly in your browser or download a copy to
                view offline.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={COMPANY.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-navy"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open PDF
              </a>
              <a
                href={COMPANY.pdfPath}
                download={COMPANY.pdfDownloadName}
                className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5 text-gold" />
                Download ({COMPANY.pdfSizeLabel})
              </a>
            </div>
          </div>
        )}

        {/* MODE 1: Single-Page Smart Brochure View */}
        {state === "ready" && pdfDoc && viewMode === "single" && (
          <div className="relative flex min-h-full w-full flex-col items-center justify-center px-3 py-4 sm:px-7 sm:py-6">
            {currentPage > 1 && (
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                className={cn(
                  "absolute left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-all cursor-pointer md:flex",
                  isFullscreen
                    ? "border-white/15 bg-black/40 text-white hover:border-gold hover:bg-black/70"
                    : "border-navy/10 bg-white/85 text-navy shadow-md hover:border-gold hover:bg-white"
                )}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            {currentPage < numPages && (
              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                className={cn(
                  "absolute right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-all cursor-pointer md:flex",
                  isFullscreen
                    ? "border-white/15 bg-black/40 text-white hover:border-gold hover:bg-black/70"
                    : "border-navy/10 bg-white/85 text-navy shadow-md hover:border-gold hover:bg-white"
                )}
                aria-label="Next page"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}

            <div
              onDoubleClick={toggleSmartZoom}
              className="relative flex justify-center origin-center transition-transform duration-75"
              style={
                pinchPreviewScale !== 1
                  ? { transform: `scale(${pinchPreviewScale})` }
                  : undefined
              }
              title="Double-click to toggle zoom"
            >
              <canvas
                ref={singleCanvasRef}
                className={cn(
                  "block rounded-md bg-white transition-opacity duration-150",
                  isFullscreen
                    ? "shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]"
                    : "shadow-[0_14px_40px_-14px_rgba(9,27,52,0.3)]",
                  pageRendering ? "opacity-85" : "opacity-100"
                )}
              />
              {pageRendering && (
                <div className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-navy/80 p-1.5 text-gold backdrop-blur-xs">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODE 2: Continuous Vertical Scroll Reader */}
        {state === "ready" && pdfDoc && viewMode === "scroll" && (
          <div className="flex flex-col items-center gap-4 px-3 py-5 sm:gap-6 sm:px-6 sm:py-7">
            {Array.from({ length: numPages }, (_, i) => i + 1).map((num) => (
              <LazyPdfPage
                key={num}
                pdfDoc={pdfDoc}
                pageNumber={num}
                targetWidth={stageWidth}
                zoom={zoom}
                rootElement={stageNode}
                onVisible={setCurrentPage}
                darkSurface={isFullscreen}
              />
            ))}
          </div>
        )}

        {/* MODE 3: All-Pages Visual Thumbnail Grid */}
        {state === "ready" && pdfDoc && viewMode === "grid" && (
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 p-4 sm:grid-cols-3 sm:p-6 md:grid-cols-4">
            {Array.from({ length: numPages }, (_, i) => i + 1).map((num) => (
              <LazyPdfPage
                key={num}
                pdfDoc={pdfDoc}
                pageNumber={num}
                targetWidth={thumbWidth}
                rootElement={stageNode}
                isActive={num === currentPage}
                showCaption
                darkSurface={isFullscreen}
                onClick={() => goToPage(num, { switchToSingle: true })}
              />
            ))}
          </div>
        )}
      </div>

      {/* Minimal Footer Bar */}
      <div
        className={cn(
          "flex items-center justify-between gap-2 px-2.5 py-2 text-[11px] sm:px-4",
          isFullscreen
            ? "border-t border-white/10 bg-[#0D1626] text-white/60 pb-safe"
            : "border-t border-slate-200/80 bg-white text-slate-500"
        )}
      >
        <div className="flex items-center gap-1 sm:hidden">
          {viewMode !== "grid" ? (
            <>
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= ZOOM_STEPS[0]}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-30 cursor-pointer",
                  isFullscreen
                    ? "border-white/15 text-white"
                    : "border-slate-200 text-navy"
                )}
                aria-label="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                className={cn(
                  "inline-flex h-8 items-center gap-1 rounded-lg border px-2 font-mono text-[11px] font-semibold cursor-pointer",
                  isFullscreen
                    ? "border-white/15 text-white"
                    : "border-slate-200 text-navy"
                )}
              >
                {Math.round(zoom * 100)}%
                {zoom !== 1 && <RotateCcw className="h-2.5 w-2.5 text-gold" />}
              </button>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-30 cursor-pointer",
                  isFullscreen
                    ? "border-white/15 text-white"
                    : "border-slate-200 text-navy"
                )}
                aria-label="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <span className="text-[11px] font-medium">
              Tap any page to open
            </span>
          )}
        </div>

        <span className="hidden sm:inline">
          {viewMode === "single"
            ? "Tip: Double-click page to zoom, or jump directly using chapter pills above."
            : viewMode === "scroll"
            ? "Continuous reading mode — scroll smoothly through all 13 pages."
            : "Select any page thumbnail to inspect it up close."}
        </span>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {isFullscreen && viewMode === "single" && (
            <div className="flex items-center gap-1 sm:hidden">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white disabled:opacity-30 cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= numPages}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white disabled:opacity-30 cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleShareCurrentPage}
            className={cn(
              "inline-flex h-8 items-center gap-1 rounded-lg border px-2 font-medium transition-colors cursor-pointer sm:hidden",
              isFullscreen
                ? "border-white/15 text-white/85"
                : "border-slate-200 text-navy"
            )}
            aria-label="Share current page"
          >
            <Share2 className="h-3 w-3 text-gold" />
            Share
          </button>

          <a
            href={COMPANY.pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-1 font-medium transition-colors",
              isFullscreen
                ? "text-white/75 hover:text-gold-light"
                : "text-navy hover:text-gold"
            )}
          >
            <ExternalLink className="h-3 w-3" />
            <span className="hidden sm:inline">Raw PDF</span>
            <span className="sm:hidden">Raw</span>
          </a>
          {isFullscreen && (
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="hidden items-center gap-1 font-semibold text-gold-light hover:text-white cursor-pointer sm:inline-flex"
            >
              <Minimize2 className="h-3 w-3" />
              Exit
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="profile"
      ref={sectionRef}
      className="scroll-mt-16 bg-[#FAFAF8] py-8 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 px-1 sm:mb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Smart PDF Viewer
            </p>
            <h2 className="mt-0.5 font-display text-xl font-semibold text-navy sm:text-2xl">
              Company Profile Brochure
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            {COMPANY.pdfPages} pages • Swipe or tap sections to navigate
          </p>
        </div>

        {!isFullscreen ? (
          readerShell
        ) : (
          <div className="flex h-[540px] items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-muted-foreground">
            Viewing in fullscreen mode…
          </div>
        )}
      </div>

      {isFullscreen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-[#0A101B]"
          role="dialog"
          aria-modal="true"
          aria-label="Landmark Inter Gulf Co. LLC — Fullscreen Profile Viewer"
        >
          {readerShell}
        </div>
      )}
    </section>
  );
}
