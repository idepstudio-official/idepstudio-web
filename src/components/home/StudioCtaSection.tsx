import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialGrid } from "@/components/layout/EditorialGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function StudioCtaSection() {
  return (
    <section className="border-t border-border bg-bg-secondary/45 py-[72px] lg:py-[104px]">
      <Container>
        <EditorialGrid className="items-center gap-y-[32px]">
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:pr-[32px]">
            <SectionLabel index="04" withAccentSquare>
              COLLABORATION &amp; INQUIRIES
            </SectionLabel>
            <h2 className="type-page-title mt-[16px] text-text-primary">
              Have an idea in mind?
            </h2>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:border-l lg:border-border lg:pl-[40px]">
            <p className="type-body-large text-text-secondary">
              Let&apos;s create something meaningful.
            </p>
            <div className="mt-[24px] flex flex-wrap items-center gap-[16px]">
              <ButtonLink href="/contact" variant="primary">
                <span>Get in touch</span>
                <ArrowRight
                  className="h-[16px] w-[16px] transition-transform duration-200 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </ButtonLink>
              <a
                href="mailto:indradwiky@idep.studio"
                className="font-mono text-[12px] text-text-muted transition-colors duration-200 hover:text-text-primary"
              >
                indradwiky@idep.studio
              </a>
            </div>
          </div>
        </EditorialGrid>
      </Container>
    </section>
  );
}
