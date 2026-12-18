import { cn } from "@/lib/utils/cn";

export interface SectionLabelProps {
  children: string;
  index?: string;
  withAccentSquare?: boolean;
  className?: string;
}

/**
 * Technical monospace label used to introduce editorial sections with optional
 * section index (e.g., "01 / SELECTED APPLICATIONS") and signature blue square.
 */
export function SectionLabel({
  children,
  index,
  withAccentSquare = false,
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-[10px] type-technical text-text-secondary",
        className
      )}
    >
      {withAccentSquare && (
        <span
          aria-hidden="true"
          className="inline-block h-[6px] w-[6px] shrink-0 bg-accent"
        />
      )}
      {index && (
        <>
          <span className="text-text-muted">{index}</span>
          <span aria-hidden="true" className="text-border-hover">
            /
          </span>
        </>
      )}
      <span>{children}</span>
    </div>
  );
}
