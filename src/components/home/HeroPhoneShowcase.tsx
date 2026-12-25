import { IdepAppIcon, PhoneRender } from "@/components/applications/PhoneRender";

/**
 * Hero showcase: 3D smartphone render with the official IDEP app icon.
 */
export function HeroPhoneShowcase() {
  return (
    <div
      style={{ animationDelay: "140ms" }}
      className="animate-hero-rise w-full flex justify-center"
    >
      <div className="animate-hero-float w-full flex justify-center">
        <PhoneRender
          priority
          icon={<IdepAppIcon />}
          className="max-w-[300px] sm:max-w-[420px] lg:max-w-[500px]"
        />
      </div>
    </div>
  );
}
