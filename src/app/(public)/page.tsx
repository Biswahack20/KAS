import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { StudioSection } from "@/components/sections/StudioSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CareersSection } from "@/components/sections/CareersSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import {
  getFeaturedProjects,
  getHomepageOpenRoles,
  getHomepageServices,
} from "@/lib/queries/public";

export default async function HomePage() {
  const [services, projects, roles] = await Promise.all([
    getHomepageServices(),
    getFeaturedProjects(),
    getHomepageOpenRoles(),
  ]);

  return (
    <>
      <HeroSection />
      <ServicesSection services={services} />
      <SelectedWorkSection projects={projects} />
      <StudioSection />
      <ProcessSection />
      <CareersSection roles={roles} />
      <CtaBanner />
    </>
  );
}
