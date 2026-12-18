import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export interface EditorialGridProps {
  children: ReactNode;
  className?: string;
}

/**
 * Responsive 4 / 8 / 12 column layout grid (Blueprint Section 03.5).
 */
export function EditorialGrid({ children, className }: EditorialGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-4 gap-[12px] md:grid-cols-8 md:gap-[20px] lg:grid-cols-12 lg:gap-[24px]",
        className
      )}
    >
      {children}
    </div>
  );
}
