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
 */
export function Logo({ className, variant = "dark" }: LogoProps) {
  const src = variant === "light" ? COMPANY.logoLightPath : COMPANY.logoPath;
  return (
    <Image
      src={src}
      alt="Landmark Inter Gulf LLC"
      width={400}
      height={100}
      className={cn("h-10 w-auto select-none", className)}
      style={{ width: "auto", height: "auto" }}
      priority
    />
  );
}
