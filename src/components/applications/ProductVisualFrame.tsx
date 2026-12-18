import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export interface ProductVisualFrameProps {
  name: string;
  indexLabel: string;
  categoryName: string;
  imageUrl: string | null;
  expectedAssetPath: string;
  aspect?: "16/10" | "4/3";
  className?: string;
}

/**
 * Renders an authentic product screenshot when supplied; otherwise renders an
 * architectural specimen plate with drafting grid and registration marks
 * documenting the expected asset path without fabricating fake UI (Section 18).
 */
export function ProductVisualFrame({
  name,
  indexLabel,
  categoryName,
  imageUrl,
  expectedAssetPath,
  aspect = "16/10",
  className,
}: ProductVisualFrameProps) {
  const aspectClass = aspect === "4/3" ? "aspect-[4/3]" : "aspect-[16/10]";

  if (imageUrl) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-sm border border-border bg-bg-secondary",
          aspectClass,
          className
        )}
      >
        <Image
          src={imageUrl}
          alt={`${name} application preview`}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 58vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden rounded-sm border border-border bg-bg-secondary bg-architectural-grid p-[20px] md:p-[24px] transition-colors duration-200 group-hover:border-border-hover",
        aspectClass,
        className
      )}
    >
      {/* Top technical specimen header */}
      <div className="relative z-10 flex items-center justify-between gap-[12px] border-b border-border/80 pb-[12px]">
        <span className="type-technical text-text-muted">
          SPECIMEN {indexLabel} — {categoryName}
        </span>
        <span className="type-technical text-text-muted">1600 × 1200</span>
      </div>

      {/* Inner registration frame + centered monogram tile */}
      <div className="relative my-auto flex flex-col items-center justify-center py-[16px] text-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[8px] w-[8px] border-l border-t border-border-hover"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[8px] w-[8px] border-r border-t border-border-hover"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[8px] w-[8px] border-b border-l border-border-hover"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[8px] w-[8px] border-b border-r border-border-hover"
        />

        <div className="mb-[14px] flex h-[52px] w-[52px] items-center justify-center rounded-sm border border-border bg-bg-surface">
          <Image
            src="/brand/idep-monogram.png"
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
            className="h-[26px] w-[26px] opacity-60 grayscale select-none"
          />
        </div>

        <p className="font-sans text-[19px] font-medium tracking-[-0.02em] text-text-primary md:text-[21px]">
          {name}
        </p>
        <p className="mt-[4px] type-technical text-text-muted">
          Official screenshot pending
        </p>
      </div>

      {/* Bottom asset specification path */}
      <div className="relative z-10 flex items-center justify-between gap-[12px] border-t border-border/80 pt-[12px]">
        <code className="truncate font-mono text-[11px] text-text-muted">
          {expectedAssetPath}
        </code>
        <span
          aria-hidden="true"
          className="h-[5px] w-[5px] shrink-0 bg-accent"
        />
      </div>
    </div>
  );
}
