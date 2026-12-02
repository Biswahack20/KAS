import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StudioSection } from "@/components/sections/StudioSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { STUDIO_PRINCIPLES } from "@/data/studio";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Inside Kinetic Apex Studios — a digital-first technology studio combining software engineering, AI, and innovation.",
};

export default function StudioPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT THE STUDIO"
        title={
          <>
            INNOVATION <span className="text-ice-gradient">IN MOTION.</span>
          </>
        }
        description="Kinetic Apex Studios is a next-generation technology studio focused on building intelligent products, empowering ideas, and shaping a smarter tomorrow."
      />

      <StudioSection />

      {/* Studio Principles */}
      <section className="relative bg-[#04060A] py-20 lg:py-24">
        <div className="horizon-flare absolute top-0 right-0 left-0" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionEyebrow label="STUDIO PRINCIPLES" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How We Think &amp; Build.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.06}>
                <GlassCard className="h-full p-6">
                  <span className="font-mono text-xs text-[#E8AA3C]">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9EA8B8]">
                    {item.description}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <CtaBanner />
    </>
  );
}
