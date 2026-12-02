"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ShowreelModal } from "@/components/sections/ShowreelModal";
import { STUDIO_METRICS } from "@/data/homepage";
import { cn } from "@/lib/utils";

export function StudioSection() {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section
      id="studio"
      className="relative overflow-hidden bg-[#04060A] py-20 lg:py-24"
    >
      <div className="horizon-flare absolute top-0 right-0 left-0" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Studio Office Visual */}
          <Reveal className="relative min-h-[260px] overflow-hidden rounded-2xl border border-white/10 lg:col-span-5 lg:min-h-[320px]">
            <Image
              src="/images/studio/office-interior.jpg"
              alt="Kinetic Apex Studios dark glass architectural office interior"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#04060A]/85 via-[#04060A]/20 to-transparent"
            />

            <button
              type="button"
              onClick={() => setStoryOpen(true)}
              className="pill-outline group absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs font-medium text-white"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#04060A] transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
              </span>
              <span>About Kinetic Apex</span>
            </button>
          </Reveal>

          {/* Middle Studio Intro */}
          <Reveal
            delay={0.08}
            className="flex flex-col justify-center lg:col-span-4 lg:px-4"
          >
            <SectionEyebrow label="ABOUT THE STUDIO" />
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-[36px]">
              Innovation
              <br />
              in Motion.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9EA8B8]">
              Kinetic Apex Studios is a next-generation technology studio
              focused on building intelligent products, empowering ideas and
              shaping a smarter tomorrow.
            </p>
            <div className="mt-6">
              <PillButton variant="ghost" href="/studio">
                Know More
              </PillButton>
            </div>
          </Reveal>

          {/* Right 2x2 Crosshair KPI Grid (Reference B) */}
          <Reveal
            delay={0.14}
            className="grid grid-cols-2 lg:col-span-3 lg:self-center"
          >
            {STUDIO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={cn(
                  "flex flex-col justify-center px-5 py-6",
                  idx % 2 === 0 && "border-r border-white/10",
                  idx < 2 && "border-b border-white/10"
                )}
              >
                <span className="font-display text-3xl font-bold tracking-tight text-white sm:text-[36px]">
                  {metric.value}
                </span>
                <span className="mt-1.5 text-xs text-[#8E9BAC]">
                  {metric.label}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <ShowreelModal open={storyOpen} onClose={() => setStoryOpen(false)} />
    </section>
  );
}
