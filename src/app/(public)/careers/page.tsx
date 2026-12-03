import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CareersBoard } from "@/components/careers/CareersBoard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getOpenJobs } from "@/lib/queries/public";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Kinetic Apex Studios — open positions in software engineering, AI/ML, product design, and open collaboration.",
};

export default async function CareersPage() {
  const roles = await getOpenJobs();

  return (
    <>
      <PageHero
        eyebrow="JOIN OUR TEAM"
        title={
          <>
            DON&apos;T JUST BUILD WITH US.{" "}
            <span className="text-ice-gradient">BUILD WITH PURPOSE.</span>
          </>
        }
        description="We're looking for curious minds, creative thinkers, and passionate developers ready to ship high-craft software and applied AI."
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-20 font-mono text-xs text-[#7B8798] lg:px-10">
            Loading open positions...
          </div>
        }
      >
        <CareersBoard roles={roles} />
      </Suspense>

      <CtaBanner />
    </>
  );
}
