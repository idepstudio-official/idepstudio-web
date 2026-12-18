import { IdepAppIcon, PhoneRender } from "@/components/applications/PhoneRender";

/**
 * Hero showcase: 3D smartphone render with the official IDEP app icon.
 */
export function HeroPhoneShowcase() {
  return (
    <PhoneRender
      priority
      icon={<IdepAppIcon />}
      className="max-w-[300px] sm:max-w-[420px] lg:max-w-[500px]"
    />
  );
}
