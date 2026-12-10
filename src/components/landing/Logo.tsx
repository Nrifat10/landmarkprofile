import Image from "next/image";
import { cn } from "@/lib/utils";
import { COMPANY } from "./data";

type LogoProps = {
  className?: string;
  /**
   * "dark" (default): white + gold logo for dark navy surfaces.
   * "light": navy + gold logo for white/light surfaces.
   */
  variant?: "dark" | "light";
};

export function Logo({ className, variant = "dark" }: LogoProps) {
  const src = variant === "light" ? COMPANY.logoLightPath : COMPANY.logoPath;
  return (
    <span className={cn("inline-flex h-9 items-center", className)}>
      <Image
        src={src}
        alt={COMPANY.name}
        width={400}
        height={100}
        className="h-full w-auto select-none"
        priority
      />
    </span>
  );
}
