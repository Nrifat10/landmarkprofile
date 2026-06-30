import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "mark" | "full";
  className?: string;
  /** "light" = for navy backgrounds (white/gold), "dark" = for white backgrounds (navy/gold) */
  tone?: "light" | "dark";
};

/**
 * Landmark Inter Gulf LLC — Brand Logo
 * Monogram: gold "L" bracket + white "M" (or navy "M" on light tones)
 * Wordmark: LANDMARK (primary) / INTER GULF LLC (gold)
 */
export function Logo({ variant = "full", className, tone = "light" }: LogoProps) {
  const mColor = tone === "light" ? "#FFFFFF" : "#0B2343";
  const lColor = "#C89B3C";
  const wordPrimary = tone === "light" ? "#FFFFFF" : "#0B2343";
  const wordSecondary = "#C89B3C";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Monogram mColor={mColor} lColor={lColor} />
      {variant === "full" && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display text-lg font-bold tracking-wide-sm sm:text-xl"
            style={{ color: wordPrimary }}
          >
            LANDMARK
          </span>
          <span className="mt-1 flex items-center gap-1.5">
            <span className="h-px w-3" style={{ background: wordSecondary }} />
            <span
              className="text-[0.6rem] font-semibold tracking-luxury"
              style={{ color: wordSecondary }}
            >
              INTER GULF LLC
            </span>
            <span className="h-px w-3" style={{ background: wordSecondary }} />
          </span>
        </span>
      )}
    </span>
  );
}

function Monogram({ mColor, lColor }: { mColor: string; lColor: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-10 w-10 shrink-0"
      role="img"
      aria-label="Landmark Inter Gulf LLC logo"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Gold L bracket */}
      <path
        d="M10 8 L10 56 L56 56"
        stroke={lColor}
        strokeWidth="7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* White / navy M */}
      <path
        d="M19 47 L19 17 L32 36 L45 17 L45 47"
        stroke={mColor}
        strokeWidth="6.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export { Monogram };
