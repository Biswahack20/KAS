import type { ReactNode } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#04060A] pt-16 pb-16 sm:pt-24 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[360px] w-[480px] rounded-full bg-[#7EA7CC]/12 blur-[140px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionEyebrow label={eyebrow} pill dot />
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white uppercase sm:text-5xl lg:text-[56px]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#A3AEBD] sm:text-base">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </div>
      <div className="horizon-flare absolute right-0 bottom-0 left-0" />
    </section>
  );
}
