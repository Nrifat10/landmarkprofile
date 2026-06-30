import Image from "next/image";
import { cn } from "@/lib/utils";
import { COMPANY } from "./data";

type LogoProps = {
  className?: string;
  /**
   * "auto" (default): plain logo — use on light/white backgrounds.
   * "onDark": wraps the logo in a subtle frosted glass pill so the navy
   *   wordmark stays readable over navy/dark backgrounds.
   */
  variant?: "auto" | "onDark";
};

/**
 * Landmark Inter Gulf LLC — Brand Logo
 * Official company logo (navy + gold monogram + wordmark, transparent PNG).
 *
 * The logo contains navy "LANDMARK" text which is invisible on navy
 * backgrounds. Use `variant="onDark"` over dark sections (hero, footer)
 * to wrap it in a frosted glass pill that gives the navy text a light
 * surface to render against — while preserving the authentic brand colors.
 *
 * Control size via className height utilities, e.g. `h-10 sm:h-12`.
 */
export function Logo({ className, variant = "auto" }: LogoProps) {
  const img = (
    <Image
      src={COMPANY.logoPath}
      alt="Landmark Inter Gulf LLC"
      width={400}
      height={100}
      className={cn("h-10 w-auto select-none", className)}
      priority
    />
  );

  if (variant !== "onDark") return img;

  return (
    <span className="inline-flex items-center rounded-full bg-white/12 px-3.5 py-1.5 ring-1 ring-white/20 backdrop-blur-md">
      {img}
    </span>
  );
}
