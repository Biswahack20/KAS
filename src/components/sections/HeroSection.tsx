"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PillButton } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ShowreelModal } from "@/components/sections/ShowreelModal";

export function HeroSection() {
  const [storyOpen, setStoryOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-[#04060A] py-16 sm:py-20 lg:py-24"
    >
      {/* Background 3D Crystalline KA Sculpture */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/hero-ka-crystal.jpg"
          alt="Crystalline metallic KA 3D monolith with ice-blue orbital light"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] opacity-90 sm:object-right"
        />
        {/* Seamless obsidian dark vignettes */}
        <div className="absolute inset-0 bg-[#04060A]/35 sm:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04060A] via-[#04060A]/80 to-transparent lg:via-[#04060A]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-transparent to-[#04060A]/65" />
        {/* Subtle volumetric ice-blue ambient glow */}
        <div className="absolute top-1/4 right-1/4 h-[380px] w-[380px] rounded-full bg-[#7EA7CC]/12 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <SectionEyebrow label="INNOVATION STUDIO" pill dot />

          <h1 className="mt-7 font-display text-[42px] font-extrabold leading-[1.03] tracking-[-0.03em] text-white uppercase sm:text-[54px] lg:text-[64px]">
            WE BUILD
            <br />
            WHAT&apos;S <span className="text-ice-gradient">NEXT.</span>
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#A3AEBD] sm:text-base">
            A digital-first technology studio combining software engineering,
            AI and innovation.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5 sm:gap-6">
            <button
              type="button"
              onClick={() => setStoryOpen(true)}
              className="group inline-flex items-center gap-3.5 text-sm font-medium text-white transition hover:text-[#A4CBEC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4CBEC]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] backdrop-blur-md transition duration-300 group-hover:border-[#A4CBEC]/60 group-hover:bg-[#7EA7CC]/15 group-hover:shadow-[0_0_24px_-4px_rgba(126,167,204,0.5)]">
                <Play
                  className="ml-0.5 h-4 w-4 fill-white text-white"
                  aria-hidden="true"
                />
              </span>
              <span>Watch Our Story</span>
            </button>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-white/15 sm:block"
            />

            <PillButton variant="ghost" href="/work">
              Explore Our Work
            </PillButton>
          </div>
        </motion.div>
      </div>

      {/* Right-Edge Vertical Scroll Indicator */}
      <a
        href="#services"
        aria-label="Scroll to Services"
        className="absolute right-6 bottom-10 z-10 hidden flex-col items-center gap-3 text-[#7C8798] transition hover:text-white xl:right-10 xl:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.26em] uppercase [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/25 p-1">
          <span
            className={
              prefersReduced
                ? "h-1.5 w-1 rounded-full bg-[#A4CBEC]"
                : "h-1.5 w-1 animate-bounce rounded-full bg-[#A4CBEC]"
            }
          />
        </span>
      </a>

      <ShowreelModal open={storyOpen} onClose={() => setStoryOpen(false)} />
    </section>
  );
}
