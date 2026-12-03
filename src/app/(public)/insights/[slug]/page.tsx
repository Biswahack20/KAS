import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { INSIGHTS_ARTICLES } from "@/data/studio";
import { getInsightBySlug } from "@/lib/queries/public";

export function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getInsightBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <article className="bg-[#04060A] pt-14 pb-20 sm:pt-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#9EA8B8] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Insights</span>
          </Link>

          <div className="mt-8">
            <SectionEyebrow label={article.topic} pill dot />
            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              {article.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs text-[#7B8798]">
              <span>{article.author}</span>
              <span aria-hidden="true">•</span>
              <span>{article.publishedAt}</span>
              <span aria-hidden="true">•</span>
              <span className="text-[#A4CBEC]">{article.readTime}</span>
            </div>
          </div>

          <GlassCard className="mt-10 p-7 sm:p-10">
            <p className="border-b border-white/10 pb-6 text-base leading-relaxed text-[#D4DCE8]">
              {article.excerpt}
            </p>

            <div className="mt-8 space-y-8">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-sm leading-relaxed text-[#9EA8B8] sm:text-base">
                    {section.body.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </GlassCard>
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
