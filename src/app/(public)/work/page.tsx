import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { WorkCatalog } from "@/components/work/WorkCatalog";
import { getPublishedProjects } from "@/lib/queries/public";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore featured software engineering, AI, and digital product case studies built by Kinetic Apex Studios.",
};

export default async function WorkPage() {
  const projects = await getPublishedProjects();

  return (
    <>
      <PageHero
        eyebrow="SELECTED WORK"
        title={
          <>
            CRAFTING DIGITAL{" "}
            <span className="text-ice-gradient">EXPERIENCES.</span>
          </>
        }
        description="Explore our shipped platforms, AI systems, and custom operational tools built with precision engineering and restrained visual craft."
      />
      <WorkCatalog projects={projects} />
      <CtaBanner />
    </>
  );
}
