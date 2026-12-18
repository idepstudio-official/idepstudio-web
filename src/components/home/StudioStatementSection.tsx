import { Container } from "@/components/layout/Container";
import { EditorialGrid } from "@/components/layout/EditorialGrid";
import { SectionLabel } from "@/components/ui/SectionLabel";

const STUDIO_PILLARS = [
  {
    code: "01",
    title: "Applications",
    description:
      "Developing focused applications designed for everyday utility and calm usability.",
  },
  {
    code: "02",
    title: "Digital Products",
    description:
      "Crafting self-contained digital products built around clear function and lasting value.",
  },
  {
    code: "03",
    title: "Experiments",
    description:
      "Exploring new ideas, interfaces, and software technologies at independent scale.",
  },
] as const;

export function StudioStatementSection() {
  return (
    <section className="border-t border-border bg-bg-primary py-[72px] lg:py-[112px]">
      <Container>
        <div className="border-b border-border/70 pb-[16px]">
          <SectionLabel index="02">STUDIO PHILOSOPHY</SectionLabel>
        </div>

        <EditorialGrid className="mt-[32px] items-end gap-y-[24px] lg:mt-[40px]">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2 className="type-page-title text-text-primary">
              Good ideas deserve useful products.
            </h2>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:pl-[24px]">
            <p className="type-body-large text-text-secondary">
              At IDEP Studio, every project starts with an idea and grows
              through exploration, design, and development.
            </p>
          </div>
        </EditorialGrid>

        {/* Structured 3-column architectural hairline grid */}
        <div className="mt-[48px] grid grid-cols-1 divide-y divide-border rounded-sm border border-border bg-bg-secondary/40 md:grid-cols-3 md:divide-x md:divide-y-0 lg:mt-[56px]">
          {STUDIO_PILLARS.map((pillar) => (
            <div key={pillar.code} className="p-[24px] lg:p-[32px]">
              <div className="flex items-center justify-between">
                <span className="type-technical text-text-muted">
                  DISCIPLINE {pillar.code}
                </span>
                <span
                  aria-hidden="true"
                  className="h-[5px] w-[5px] bg-border-hover"
                />
              </div>
              <h3 className="mt-[18px] font-sans text-[19px] font-medium tracking-[-0.02em] text-text-primary">
                {pillar.title}
              </h3>
              <p className="type-body mt-[8px] text-text-secondary">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
