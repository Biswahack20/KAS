"use client";

import Link from "next/link";
import { ArrowUpRight, Box, Code2, Cpu, FlaskConical } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SERVICES_DATA, type ServiceItem } from "@/data/homepage";

const SERVICE_ICONS: Record<ServiceItem["icon"], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  cube: Box,
  flask: FlaskConical,
};

export function ServicesSection({
  services = SERVICES_DATA,
}: {
  services?: ServiceItem[];
}) {
  return (
    <section id="services" className="relative bg-[#04060A] py-20 lg:py-24">
      <div className="horizon-flare absolute top-0 right-0 left-0" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-10">
        {/* Left Intro */}
        <Reveal className="lg:col-span-4">
          <SectionEyebrow label="OUR SERVICES" />
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            End-to-End
            <br />
            Tech Solutions.
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9EA8B8]">
            From concept to launch, we turn ideas into scalable digital
            products.
          </p>
          <div className="mt-6">
            <PillButton variant="ghost" href="/services">
              Explore Services
            </PillButton>
          </div>
        </Reveal>

        {/* Right 4 Glass Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-4">
          {services.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={idx * 0.06}>
                <Link href={service.href} className="block h-full">
                  <GlassCard className="flex h-full min-h-[210px] flex-col justify-between p-6">
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#E6EEF8] transition-colors group-hover:border-[#A4CBEC]/45 group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <h3 className="mt-6 font-display text-[15px] font-semibold leading-snug text-white">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#8E9BAC]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#9EA8B8] transition-all duration-300 group-hover:border-[#A4CBEC]/60 group-hover:bg-[#7EA7CC]/15 group-hover:text-white">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </GlassCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
