import Image from "next/image";
import { cn } from "@/lib/utils";
import { COMPANY } from "./data";

type LogoProps = {
  className?: string;
};

/**
 * Landmark Inter Gulf LLC — Brand Logo
 * Official company logo (navy + gold monogram + wordmark, transparent PNG).
 * Rendered as-is with NO filters or effects — the authentic brand asset.
 *
 * Control size via className height utilities, e.g. `h-10 sm:h-12`.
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
