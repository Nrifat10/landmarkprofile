import Image from "next/image";
import { cn } from "@/lib/utils";
import { COMPANY } from "./data";

type LogoProps = {
  className?: string;
  /**
   * "dark" (default): the main logo, for dark/navy backgrounds (hero, footer).
   * "light": the alternate logo variant, for light/white backgrounds
   *   (e.g. the scrolled navbar with white glass background).
   */
  variant?: "dark" | "light";
};

/**
 * Landmark Inter Gulf LLC — Brand Logo
 * Official company logo (navy + gold monogram + wordmark, transparent PNG).
 * Rendered as-is with NO filters or effects — the authentic brand asset.
 *
 * Pass `variant="light"` over white/light backgrounds to use the alternate
 * logo variant optimized for light backgrounds.
 *
 * Control size via className height utilities, e.g. `h-10 sm:h-12`.
 * Width auto-scales to preserve aspect ratio (4:1).
 *
 * Implementation note: the <Image> is wrapped in a span with
 * `display:inline-flex; height:<className>` and the image itself uses
 * `h-full w-auto` — this satisfies Next.js Image's aspect-ratio requirement
 * without inline styles overriding the className height.
 */
export function Logo({ className, variant = "dark" }: LogoProps) {
  const src = variant === "light" ? COMPANY.logoLightPath : COMPANY.logoPath;
  return (
    <span
      className={cn(
        "inline-flex h-10 items-center",
        className
      )}
    >
      <Image
        src={src}
        alt="Landmark Inter Gulf LLC"
        width={400}
        height={100}
        className="h-full w-auto select-none"
        priority
      />
    </span>
  );
}
