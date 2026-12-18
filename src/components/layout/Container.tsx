import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main";
}

/**
 * Enforces the blueprint's 1320px inner container within 1440px max width:
 * - Mobile: 20px horizontal padding
 * - Tablet: 32px horizontal padding
 * - Desktop: 56px horizontal padding
 */
export function Container({
  children,
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[1432px] px-[20px] md:px-[32px] lg:px-[56px]",
        className
      )}
    >
      {children}
    </Component>
  );
}
