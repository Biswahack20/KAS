import type { Metadata } from "next";
import { Box, CheckCircle2, Code2, Cpu, FlaskConical } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/MotionPrimitives";
import type { ServiceDetail } from "@/data/studio";
import { getActiveServices } from "@/lib/queries/public";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end software development, AI & machine learning, product engineering, and R&D capabilities from Kinetic Apex Studios.",
};

const ICONS: Record<ServiceDetail["icon"], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  cube: Box,
  flask: FlaskConical,
};

export default async function ServicesPage() {
  const services = await getActiveServices();

  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title={
          <>
            END-TO-END{" "}
            <span className="text-ice-gradient">TECH SOLUTIONS.</span>
          </>
        }
        description="From concept to launch, we partner with ambitious teams to architect scalable software, practical AI systems, and tactile digital products."
      >
        <div className="flex flex-wrap gap-3">
          <PillButton href="/contact">Start a Project</PillButton>
          <PillButton variant="ghost" href="/work">
            View Shipped Work
          </PillButton>
        </div>
      </PageHero>

      <section className="bg-[#04060A] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-2 lg:px-10">
          {services.map((service, idx) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={idx * 0.06}>
                <GlassCard
                  id={service.id}
                  className="flex h-full scroll-mt-24 flex-col justify-between p-7 sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#A4CBEC]">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#6F7B8C] uppercase">
                        0{idx + 1}
                      </span>
                    </div>

                    <h2 className="mt-6 font-display text-2xl font-bold text-white">
                      {service.title}
                    </h2>
                    <p className="mt-1 font-mono text-xs text-[#7EA7CC]">
                      {service.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#9EA8B8]">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-[#D4DCE8]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7EA7CC]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 pt-2">
                    {service.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-[#C8D3E3]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ProcessSection />
      <CtaBanner />
    </>
  );
}
