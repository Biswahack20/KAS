"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { FEATURED_PROJECTS, type FeaturedProject } from "@/data/homepage";
import { cn } from "@/lib/utils";

export function SelectedWorkSection({
  projects = FEATURED_PROJECTS,
}: {
  projects?: FeaturedProject[];
}) {
  const [startIndex, setStartIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const total = projects.length;
  const visibleCount = Math.min(3, total);

  const visibleProjects = Array.from({ length: visibleCount }, (_, offset) => {
    const index = (startIndex + offset) % total;
    return projects[index];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="work" className="relative bg-[#04060A] py-20 lg:py-24">
      <div className="horizon-flare absolute top-0 right-0 left-0" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-10">
        {/* Left Intro Column (Reference B) */}
        <Reveal className="lg:col-span-4 lg:pt-2">
          <SectionEyebrow label="SELECTED WORK" />
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            Crafting
            <br />
            Digital Experiences.
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9EA8B8]">
            Explore our latest projects built with passion and purpose.
          </p>
          <div className="mt-6">
            <PillButton variant="ghost" href="/work">
              View All Projects
            </PillButton>
          </div>

          {/* Carousel Controls (Reference A) */}
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#9EA8B8] transition hover:border-[#A4CBEC]/60 hover:bg-[#7EA7CC]/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A4CBEC]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#9EA8B8] transition hover:border-[#A4CBEC]/60 hover:bg-[#7EA7CC]/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A4CBEC]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="ml-2 font-mono text-[11px] tracking-[0.14em] text-[#6F7B8C]">
              {String(startIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>
        </Reveal>

        {/* Right 3-Card Interactive Carousel (Reference B Cards + Reference A Controls) */}
        <div className="lg:col-span-8">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured Projects"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
          >
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={`${project.id}-${startIndex}`}
                initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.32,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  idx === 1 && "hidden sm:block",
                  idx === 2 && "hidden md:block"
                )}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="block w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4CBEC]"
                >
                  <GlassCard
                    withLightStreak={false}
                    className="relative aspect-[4/3] w-full"
                  >
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} — ${project.category}`}
                      fill
                      unoptimized={project.thumbnail.endsWith(".svg")}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-[#04060A]/40 to-transparent"
                    />

                    <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-3 p-5">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-lg font-semibold text-white">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[#9EA8B8]">
                          {project.category}
                        </p>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#04060A]/70 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[#A4CBEC]/70 group-hover:bg-[#7EA7CC]/25">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </GlassCard>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Carousel Pagination Dashes (Reference A) */}
          <div
            className="mt-6 flex items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Project slides"
          >
            {projects.map((proj, index) => {
              const isActive = index === startIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${proj.title} first`}
                  onClick={() => setStartIndex(index)}
                  className={cn(
                    "h-1 rounded-full transition-all duration-300",
                    isActive
                      ? "w-8 bg-[#A4CBEC] shadow-[0_0_10px_rgba(164,203,236,0.6)]"
                      : "w-4 bg-white/15 hover:bg-white/30"
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
