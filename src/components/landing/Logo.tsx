import Image from "next/image";
import { cn } from "@/lib/utils";
import { COMPANY } from "./data";

type LogoProps = {
  className?: string;
};

/**
 * Landmark Inter Gulf LLC — Brand Logo
 * Official company logo (gold monogram + wordmark, transparent PNG).
 * Renders crisply on both navy and white backgrounds.
 *
 * Control size via className height utilities, e.g. `h-10 sm:h-12`.
 * Width auto-scales to preserve aspect ratio.
 */
export function Logo({ className }: LogoProps) {
  return (
    <Image
      src={COMPANY.logoPath}
      alt="Landmark Inter Gulf LLC"
      width={400}
      height={100}
      className={cn("h-10 w-auto select-none", className)}
      priority
    />
  );
}
