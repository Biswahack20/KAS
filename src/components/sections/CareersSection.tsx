"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { OPEN_ROLES, type OpenRoleItem } from "@/data/homepage";

export function CareersSection({
  roles = OPEN_ROLES,
}: {
  roles?: OpenRoleItem[];
}) {
  return (
    <section
      id="careers"
      className="relative overflow-hidden bg-[#04060A] py-20 lg:py-24"
    >
      <div className="horizon-flare absolute top-0 right-0 left-0" />

      {/* Atmospheric Developer Workstation Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/studio/careers-devs.svg"
          alt="Software engineers collaborating at dual-monitor dark studio workstations"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04060A] via-[#04060A]/75 to-[#04060A]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-transparent to-[#04060A]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Headline & CTA */}
        <Reveal className="lg:col-span-6">
          <SectionEyebrow label="JOIN OUR TEAM" />
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white uppercase sm:text-[42px]">
            DON&apos;T JUST BUILD
            <br />
            WITH US.{" "}
            <span className="text-ice-gradient">
              BUILD
              <br />
              WITH PURPOSE.
            </span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A3AEBD]">
            We&apos;re looking for curious minds, creative thinkers and
            passionate developers.
          </p>
          <div className="mt-7">
            <PillButton href="/careers">View Open Positions</PillButton>
          </div>
        </Reveal>

        {/* Right Arrow-Prefixed Open Roles Directory (Reference B) */}
        <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
          <ul className="space-y-3">
            {roles.map((role) => (
              <li key={role.id}>
                <Link
                  href={`/careers?role=${role.id}`}
                  className="group flex w-full items-center gap-3 py-1 text-left text-sm font-medium text-[#D6DFEC] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4CBEC]"
                >
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#7EA7CC] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white"
                    aria-hidden="true"
                  />
                  <span>{role.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
