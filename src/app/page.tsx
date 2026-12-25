import { HeroSection } from "@/components/home/HeroSection";
import { SelectedApplicationsSection } from "@/components/home/SelectedApplicationsSection";
import { StudioServicesSection } from "@/components/home/StudioServicesSection";
import { StudioHighlightsSection } from "@/components/home/StudioHighlightsSection";
import { fetchPublishedApplications } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const publishedApplications = await fetchPublishedApplications();
  const featuredApplications = publishedApplications.filter((a) => a.isFeatured);

  return (
    <>
      <HeroSection />
      <SelectedApplicationsSection applications={featuredApplications} />
      <StudioServicesSection />
      <StudioHighlightsSection applications={publishedApplications} />
    </>
  );
}
