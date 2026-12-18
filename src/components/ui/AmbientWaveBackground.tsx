import { cn } from "@/lib/utils/cn";

export interface AmbientWaveBackgroundProps {
  className?: string;
}

/**
 * Subtle dark atmospheric satin wave & radial indigo aura matching the
 * reference showcase headers.
 */
export function AmbientWaveBackground({ className }: AmbientWaveBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-[320px] overflow-hidden select-none",
        className
      )}
    >
      {/* Radial deep blue-indigo glow on top right */}
      <div className="absolute -right-[80px] -top-[100px] h-[420px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(66,99,235,0.22)_0%,rgba(104,91,255,0.08)_45%,transparent_72%)] blur-[40px]" />

      {/* Satin wave ribbon */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="idepWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4263EB" stopOpacity="0" />
            <stop offset="55%" stopColor="#4263EB" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        <path
          d="M680 320C820 210 990 120 1200 95C1310 82 1385 62 1440 20V320H680Z"
          fill="url(#idepWaveGrad)"
        />
        <path
          d="M720 265C875 180 1055 135 1235 128C1330 124 1395 104 1440 80"
          stroke="#5B73FF"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
