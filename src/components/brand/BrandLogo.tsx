import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export interface BrandLogoProps {
  variant?: "wordmark" | "wordmark-dark" | "monogram";
  className?: string;
  priority?: boolean;
}

/**
 * Renders the official IDEP Studio wordmark or monogram asset without altering
 * logo proportions, typography, or signature blue geometry (Blueprint Section 02).
 */
export function BrandLogo({
  variant = "wordmark",
  className,
  priority = false,
}: BrandLogoProps) {
  if (variant === "monogram") {
    return (
      <span className={cn("inline-flex items-center p-[6px]", className)}>
        <Image
          src="/brand/idep-monogram.png"
          alt="IDEP Studio monogram"
          width={36}
          height={36}
          priority={priority}
          className="h-8 w-8 object-contain select-none"
        />
      </span>
    );
  }

  const src =
    variant === "wordmark-dark"
      ? "/brand/idep-wordmark-black.png"
      : "/brand/idep-wordmark-white.png";

  return (
    <span
      className={cn(
        "inline-flex items-center py-[6px] pr-[6px]",
        className
      )}
    >
      <Image
        src={src}
        alt="IDEP Studio"
        width={225}
        height={84}
        priority={priority}
        className="h-auto w-[92px] min-w-[80px] md:w-[114px] md:min-w-[100px] object-contain select-none"
      />
    </span>
  );
}
