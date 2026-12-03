import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { InsightsFeed } from "@/components/insights/InsightsFeed";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getPublishedInsights } from "@/lib/queries/public";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Engineering notes, AI architecture essays, and design system perspectives from Kinetic Apex Studios.",
};

export default async function InsightsPage() {
  const articles = await getPublishedInsights();

  return (
    <>
      <PageHero
        eyebrow="INSIGHTS"
        title={
          <>
            ENGINEERING &amp;{" "}
            <span className="text-ice-gradient">AI NOTES.</span>
          </>
        }
        description="Deep dives into software architecture, applied machine learning, dark-mode design systems, and lessons from shipping modern products."
      />
      <InsightsFeed items={articles} />
      <CtaBanner />
    </>
  );
}
