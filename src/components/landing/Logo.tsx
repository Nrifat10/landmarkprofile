import Image from "next/image";
import { cn } from "@/lib/utils";
import { COMPANY } from "./data";

type LogoProps = {
  className?: string;
  /**
   * When true, brightens the logo so the navy "LANDMARK" wordmark stays
   * readable over dark/navy backgrounds — WITHOUT adding any box/container.
   * Uses a soft brightness + drop-shadow filter only.
   */
  onDark?: boolean;
};

/**
 * Landmark Inter Gulf LLC — Brand Logo
 * Official company logo (navy + gold monogram + wordmark, transparent PNG),
 * rendered plainly with no surrounding box/container.
 *
 * Pass `onDark` over dark backgrounds to brighten the navy text via a
 * non-destructive CSS filter (no box, no overlay).
 *
 * Control size via className height utilities, e.g. `h-10 sm:h-12`.
 */
export function Logo({ className, onDark = false }: LogoProps) {
  return (
    <Image
      src={COMPANY.logoPath}
      alt="Landmark Inter Gulf LLC"
      width={400}
      height={100}
      className={cn(
        "h-10 w-auto select-none",
        onDark &&
          "[filter:brightness(1.9)_drop-shadow(0_1px_2px_rgba(0,0,0,0.4))]",
        className
      )}
      priority
    />
  );
}
