import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Application } from "@/types/product";

export interface ProjectIndexSectionProps {
  applications: Application[];
}

export function ProjectIndexSection({
  applications,
}: ProjectIndexSectionProps) {
  return (
    <section className="border-t border-border bg-bg-primary py-[72px] lg:py-[104px]">
      <Container>
        <div className="flex flex-col justify-between gap-[16px] md:flex-row md:items-end">
          <div>
            <SectionLabel index="03">PROJECT INDEX</SectionLabel>
            <h2 className="type-section-title mt-[12px] text-text-primary">
              Published archive.
            </h2>
          </div>
          <p className="type-technical text-text-muted">
            {String(applications.length).padStart(2, "0")} ENTRIES CATALOGED
          </p>
        </div>

        <div className="mt-[36px] border-t border-border">
          {/* Desktop Table Header */}
          <div
            aria-hidden="true"
            className="hidden grid-cols-12 items-center gap-[20px] border-b border-border py-[14px] type-technical text-text-muted md:grid"
          >
            <span className="col-span-1">INDEX</span>
            <span className="col-span-5">APPLICATION</span>
            <span className="col-span-2">CATEGORY</span>
            <span className="col-span-2">STATUS</span>
            <span className="col-span-1">YEAR</span>
            <span className="col-span-1 text-right">OPEN</span>
          </div>

          {/* Index Rows */}
          <ul>
            {applications.map((app) => (
              <li key={app.id} className="border-b border-border">
                <Link
                  href={`/applications/${app.slug}`}
                  className="group block py-[20px] transition-colors duration-200 hover:bg-bg-secondary/70 md:px-[16px] md:-mx-[16px] md:rounded-sm"
                >
                  {/* Desktop Row */}
                  <div className="hidden grid-cols-12 items-center gap-[20px] md:grid">
                    <span className="col-span-1 type-technical text-text-muted">
                      {app.indexLabel}
                    </span>

                    <div className="col-span-5 pr-[16px]">
                      <p className="font-sans text-[19px] font-medium tracking-[-0.02em] text-text-primary transition-colors duration-200 group-hover:text-white">
                        {app.name}
                      </p>
                      <p className="mt-[3px] hidden truncate font-sans text-[13px] text-text-muted lg:block">
                        {app.shortDescription}
                      </p>
                    </div>

                    <span className="col-span-2 font-sans text-[14px] text-text-secondary">
                      {app.categoryName}
                    </span>

                    <div className="col-span-2">
                      <StatusBadge status={app.status} />
                    </div>

                    <span className="col-span-1 font-mono text-[12px] text-text-muted">
                      {app.releaseYear}
                    </span>

                    <div className="col-span-1 flex justify-end">
                      <span className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-sm border border-border bg-bg-secondary text-text-secondary transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                        <ArrowRight
                          className="h-[15px] w-[15px] transition-transform duration-200 group-hover:translate-x-[1px]"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>

                  {/* Mobile Recomposition */}
                  <div className="flex min-h-[48px] flex-col gap-[10px] md:hidden">
                    <div className="flex items-center justify-between gap-[12px]">
                      <div className="flex items-baseline gap-[12px]">
                        <span className="type-technical text-text-muted">
                          {app.indexLabel}
                        </span>
                        <span className="font-sans text-[20px] font-medium tracking-[-0.02em] text-text-primary">
                          {app.name}
                        </span>
                      </div>
                      <span className="inline-flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-sm border border-border bg-bg-secondary text-text-secondary">
                        <ArrowRight className="h-[14px] w-[14px]" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-[8px] pl-[30px]">
                      <span className="font-sans text-[13px] text-text-secondary">
                        {app.categoryName} · {app.releaseYear}
                      </span>
                      <StatusBadge status={app.status} />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
