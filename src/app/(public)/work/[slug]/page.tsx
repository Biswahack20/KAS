import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CASE_STUDIES } from "@/data/studio";
import { getProjectBySlug, getPublishedProjects } from "@/lib/queries/public";

export function generateStaticParams() {
  return CASE_STUDIES.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjects(),
  ]);

  if (!project) notFound();

  const currentIndex = allProjects.findIndex((item) => item.slug === slug);
  const nextProject =
    allProjects[(currentIndex + 1 + allProjects.length) % allProjects.length] ??
    project;

  return (
    <>
      <section className="relative overflow-hidden bg-[#04060A] pt-14 pb-16 sm:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[360px] w-[460px] rounded-full bg-[#7EA7CC]/12 blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#9EA8B8] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionEyebrow label={project.category} pill dot />
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-[56px]">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3AEBD]">
                {project.overview}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-[#D7E4F3]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mt-10 aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#070B12]">
            <Image
              src={project.thumbnail}
              alt={`${project.title} showcase`}
              fill
              priority
              unoptimized={project.thumbnail.endsWith(".svg")}
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#04060A]/70 via-transparent to-transparent"
            />
          </div>
        </div>
      </section>

      <section className="relative bg-[#04060A] py-16 lg:py-20">
        <div className="horizon-flare absolute top-0 right-0 left-0" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-10">
          <GlassCard className="p-7 sm:p-9 lg:col-span-6">
            <SectionEyebrow label="THE CHALLENGE" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9EA8B8]">
              {project.challenge}
            </p>
          </GlassCard>

          <GlassCard className="p-7 sm:p-9 lg:col-span-6">
            <SectionEyebrow label="THE SOLUTION" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              Engineering Execution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9EA8B8]">
              {project.solution}
            </p>
          </GlassCard>

          <GlassCard className="p-7 sm:p-9 lg:col-span-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <SectionEyebrow label="ARCHITECTURE" />
                <h2 className="mt-3 font-display text-2xl font-bold text-white">
                  Technical Highlights
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm text-[#D4DCE8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7EA7CC]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#04060A]/70 p-6 lg:min-w-[300px]">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
                  {"// NEXT CASE STUDY"}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {nextProject.title}
                </h3>
                <p className="mt-1 text-xs text-[#9EA8B8]">
                  {nextProject.category}
                </p>
                <div className="mt-5">
                  <PillButton href={`/work/${nextProject.slug}`} size="sm">
                    Read Next
                  </PillButton>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl justify-between px-6 lg:px-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-[#9EA8B8] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Case Studies</span>
          </Link>
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-sm text-[#9EA8B8] transition-colors hover:text-white"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
