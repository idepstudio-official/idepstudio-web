import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export interface AppIconBadgeProps {
  slug: string;
  name: string;
  iconUrl?: string | null;
  size?: "sm" | "md" | "lg" | "xl" | "fluid";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AppIconBadgeProps["size"]>, string> = {
  sm: "h-[44px] w-[44px] rounded-[12px]",
  md: "h-[54px] w-[54px] rounded-[14px]",
  lg: "h-[62px] w-[62px] rounded-[16px]",
  xl: "h-[80px] w-[80px] rounded-[20px]",
  fluid: "h-full w-full rounded-[22%]",
};

/**
 * Renders an official supplied app icon when available, or a clean flat-studio
 * rounded emblem matching the product identity without neon glow shadows.
 */
export function AppIconBadge({
  slug,
  name,
  iconUrl,
  size = "md",
  className,
}: AppIconBadgeProps) {
  const sizeClass = SIZE_CLASSES[size];

  if (iconUrl) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border border-white/15 bg-bg-surface",
          sizeClass,
          className
        )}
      >
        <Image
          src={iconUrl}
          alt={`${name} icon`}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>
    );
  }

  if (slug === "nex-keyboard") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden border border-white/15 bg-[#4263EB]",
          sizeClass,
          className
        )}
      >
        <svg viewBox="0 0 40 40" className="h-[52%] w-[52%] fill-none">
          <path
            d="M11 30V10L29 30V10"
            stroke="white"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden border border-white/15 bg-[#254EDB]",
        sizeClass,
        className
      )}
    >
      <svg viewBox="0 0 40 40" className="h-[50%] w-[50%]">
        <path d="M14 10.5L29.5 20L14 29.5V10.5Z" fill="white" />
      </svg>
    </div>
  );
}
