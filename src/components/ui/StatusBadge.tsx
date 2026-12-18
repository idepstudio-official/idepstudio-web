"use client";

import { cn } from "@/lib/utils/cn";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { ProductStatus } from "@/types/product";

export interface StatusBadgeProps {
  status: ProductStatus;
  variant?: "pill" | "inline";
  className?: string;
}

const STATUS_STYLE: Record<
  ProductStatus,
  { colorClass: string; dotClass: string }
> = {
  available: {
    colorClass: "text-status-available",
    dotClass: "bg-status-available",
  },
  in_development: {
    colorClass: "text-status-development",
    dotClass: "bg-status-development",
  },
  unavailable: {
    colorClass: "text-status-unavailable",
    dotClass: "bg-status-unavailable",
  },
};

export function StatusBadge({
  status,
  variant = "inline",
  className,
}: StatusBadgeProps) {
  const { t } = useLanguage();
  const style = STATUS_STYLE[status];
  const label = t.status[status];

  if (variant === "pill") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-[6px] rounded-full border border-white/[0.1] bg-white/[0.04] px-[10px] py-[4px] font-sans text-[12px] font-medium",
          style.colorClass,
          className
        )}
      >
        <span
          aria-hidden="true"
          className={cn("h-[6px] w-[6px] rounded-full", style.dotClass)}
        />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-[6px] font-sans text-[12px] font-medium",
        style.colorClass,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-[6px] w-[6px] rounded-full", style.dotClass)}
      />
      <span>{label}</span>
    </span>
  );
}
