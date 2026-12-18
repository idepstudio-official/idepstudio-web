import { cn } from "@/lib/utils/cn";

export interface SatinRibbonProps {
  className?: string;
}

/**
 * Subtle dark architectural sheen in the top-right of page headers.
 * Restrained opacity with zero neon glow.
 */
export function SatinRibbon({ className }: SatinRibbonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute right-0 top-0 h-[260px] w-[min(680px,90%)] select-none overflow-hidden opacity-45",
        className
      )}
      style={{
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 78% at 100% 0%, #000 35%, transparent 100%)",
        maskImage:
          "radial-gradient(ellipse 85% 78% at 100% 0%, #000 35%, transparent 100%)",
      }}
    >
      <svg
        viewBox="0 0 720 300"
        fill="none"
        preserveAspectRatio="xMaxYMin slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="ribbonBody" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#080808" />
            <stop offset="55%" stopColor="#12141E" />
            <stop offset="100%" stopColor="#1B2036" />
          </linearGradient>
          <linearGradient id="ribbonRim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4263EB" stopOpacity="0" />
            <stop offset="70%" stopColor="#4263EB" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5275FF" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        <path
          d="M300 300C380 150 540 40 720 0V110C580 120 470 190 420 300Z"
          fill="url(#ribbonBody)"
        />
        <path
          d="M300 300C380 150 540 40 720 0"
          stroke="url(#ribbonRim)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
