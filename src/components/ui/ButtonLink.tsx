import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inline";
  className?: string;
}

/**
 * Editorial CTA link enforcing 4px border radius, >= 44px touch target,
 * and restrained hover states without decorative glows or gradients.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  if (variant === "inline") {
    return (
      <Link
        href={href}
        className={cn(
          "group inline-flex min-h-[44px] items-center gap-[8px] font-sans text-[14px] font-medium tracking-[-0.01em] text-text-primary transition-colors duration-200 hover:text-white",
          className
        )}
      >
        <span className="border-b border-border pb-[2px] transition-colors duration-200 group-hover:border-accent">
          {children}
        </span>
      </Link>
    );
  }

  const variantClasses =
    variant === "primary"
      ? "bg-text-primary text-bg-primary border border-text-primary hover:bg-white hover:border-white"
      : "bg-bg-secondary/60 text-text-primary border border-border hover:border-border-hover hover:bg-bg-surface";

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-[46px] min-h-[44px] items-center justify-center gap-[10px] rounded-sm px-[22px] font-sans text-[14px] font-medium tracking-[-0.01em] transition-colors duration-200",
        variantClasses,
        className
      )}
    >
      {children}
    </Link>
  );
}
