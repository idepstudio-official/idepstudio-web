import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export interface PhoneRenderProps {
  /** Content placed on the plate in the middle of the phone screen */
  icon: ReactNode;
  priority?: boolean;
  className?: string;
}

/**
 * 3D flagship smartphone render with restrained studio lighting (no neon halo).
 */
export function PhoneRender({ icon, priority = false, className }: PhoneRenderProps) {
  return (
    <div className={cn("relative mx-auto aspect-square w-full", className)}>
      <Image
        src="/images/hero/hero-phone-violet.webp"
        alt="Smartphone showcase"
        fill
        priority={priority}
        sizes="(max-width: 639px) 320px, (max-width: 1023px) 440px, 520px"
        className="select-none object-contain"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          left: "51%",
          top: "49.9%",
          width: "18.8%",
          aspectRatio: "1 / 1",
          transform:
            "translate(-50%, -50%) perspective(800px) rotateY(-6deg) rotateZ(-3deg)",
        }}
      >
        <div className="relative h-full w-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.55)]">
          {icon}
        </div>
      </div>
    </div>
  );
}

export function IdepAppIcon() {
  return (
    <Image
      src="/brand/idep-app-icon.png"
      alt=""
      width={192}
      height={192}
      priority
      className="h-full w-full object-contain"
    />
  );
}
