import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function CtaBanner() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#04060A] py-20 lg:py-24"
    >
      <div className="horizon-flare absolute top-0 right-0 left-0" />

      {/* Crystalline Ambient Edge Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 -translate-y-1/2 rotate-12 bg-gradient-to-tr from-[#7EA7CC]/18 via-[#A4CBEC]/8 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-24 h-72 w-72 -translate-y-1/2 -rotate-12 bg-gradient-to-tl from-[#7EA7CC]/20 via-[#A4CBEC]/10 to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="glass-card flex flex-col items-start justify-between gap-8 rounded-3xl px-7 py-10 sm:px-12 sm:py-12 md:flex-row md:items-center">
          <div>
            <SectionEyebrow label="HAVE A PROJECT IN MIND?" />
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s Build Something Great.
            </h2>
            <p className="mt-2.5 text-sm text-[#9EA8B8]">
              Share your idea with us and let&apos;s create together.
            </p>
          </div>

          <PillButton href="/contact">Start a Project</PillButton>
        </Reveal>
      </div>
    </section>
  );
}
