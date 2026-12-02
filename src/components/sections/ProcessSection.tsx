"use client";

import {
  ArrowRight,
  Compass,
  Cpu,
  PenTool,
  Rocket,
  Target,
} from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROCESS_STEPS, type ProcessStepItem } from "@/data/homepage";

const PROCESS_ICONS: Record<ProcessStepItem["icon"], typeof Compass> = {
  discover: Compass,
  strategize: Target,
  design: PenTool,
  engineer: Cpu,
  launch: Rocket,
};

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#04060A] py-20 lg:py-24"
    >
      <div className="horizon-flare absolute top-0 right-0 left-0" />

      {/* Subtle Ambient Ice-Blue Glow on Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#7EA7CC]/10 blur-[120px]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-10">
        {/* Left Intro */}
        <Reveal className="lg:col-span-4">
          <SectionEyebrow label="OUR PROCESS" />
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            From Idea
            <br />
            to Impact.
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9EA8B8]">
            A streamlined process to turn bold ideas into powerful digital
            solutions.
          </p>
          <div className="mt-6">
            <PillButton variant="ghost" href="/services#process">
              Learn More
            </PillButton>
          </div>
        </Reveal>

        {/* Right 5 Connected Steps */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8 lg:grid-cols-5 lg:gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = PROCESS_ICONS[step.icon];
            const isLast = idx === PROCESS_STEPS.length - 1;
            return (
              <Reveal
                key={step.number}
                delay={idx * 0.06}
                className="relative flex flex-col"
              >
                {/* Node + Connector Arrow */}
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8AA3C]/55 bg-[#E8AA3C]/10 text-[#E8AA3C] shadow-[0_0_20px_-6px_rgba(232,170,60,0.45)]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden flex-1 items-center lg:flex"
                    >
                      <div className="h-px flex-1 bg-gradient-to-r from-white/25 to-white/10" />
                      <ArrowRight className="-ml-1 h-3 w-3 text-white/30" />
                    </div>
                  )}
                </div>

                {/* Step Number & Copy */}
                <div className="mt-5">
                  <span className="font-mono text-[11px] font-medium text-[#8E9BAC]">
                    {step.number}
                  </span>
                  <h3 className="mt-1 font-display text-[15px] font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8E9BAC]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
