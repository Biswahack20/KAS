import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { StudioSection } from "@/components/sections/StudioSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CareersSection } from "@/components/sections/CareersSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      {/* Hero Section: WE BUILD WHAT'S NEXT. */}
      <HeroSection />

      {/* Services — Four Glassmorphism Cards */}
      <ServicesSection />

      {/* Selected Work — Featured Carousel */}
      <SelectedWorkSection />

      {/* Studio Introduction & KPI Statistics */}
      <StudioSection />

      {/* Our Process — Five Connected Steps */}
      <ProcessSection />

      {/* Careers Section */}
      <CareersSection />

      {/* Final Project CTA */}
      <CtaBanner />
    </>
  );
}
