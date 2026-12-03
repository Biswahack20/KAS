"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CASE_STUDIES, type CaseStudy } from "@/data/studio";
import { cn } from "@/lib/utils";

const FILTER_OPTIONS: Array<"All" | CaseStudy["filterGroup"]> = [
  "All",
  "Technology",
  "AI & Knowledge",
  "Systems & Web",
];

export function WorkCatalog({
  projects = CASE_STUDIES,
}: {
  projects?: CaseStudy[];
}) {
  const [activeFilter, setActiveFilter] = useState<
    "All" | CaseStudy["filterGroup"]
  >("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((item) => item.filterGroup === activeFilter);

  return (
    <section className="bg-[#04060A] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2.5"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-200",
                  isActive
                    ? "border-[#A4CBEC]/60 bg-[#7EA7CC]/15 text-white shadow-[0_0_20px_-6px_rgba(126,167,204,0.45)]"
                    : "border-white/12 bg-white/[0.03] text-[#9EA8B8] hover:border-white/25 hover:text-white"
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Case Study Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <Link
                href={`/work/${project.slug}`}
                className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4CBEC]"
              >
                <GlassCard
                  withLightStreak={false}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} — ${project.category}`}
                      fill
                      unoptimized={project.thumbnail.endsWith(".svg")}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070B12] via-transparent to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#6F7B8C]">
                          {project.year}
                        </span>
                      </div>
                      <h2 className="mt-2 font-display text-xl font-bold text-white">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#9EA8B8]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#C8D3E3]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition group-hover:border-[#A4CBEC]/60 group-hover:bg-[#7EA7CC]/20">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
