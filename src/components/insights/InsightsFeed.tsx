"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { INSIGHTS_ARTICLES, type InsightArticle } from "@/data/studio";
import { cn } from "@/lib/utils";

const TOPICS: Array<"All" | InsightArticle["topic"]> = [
  "All",
  "Engineering",
  "Applied AI",
  "Architecture",
  "Design Systems",
];

export function InsightsFeed({
  items = INSIGHTS_ARTICLES,
}: {
  items?: InsightArticle[];
}) {
  const [topic, setTopic] = useState<"All" | InsightArticle["topic"]>("All");

  const articles =
    topic === "All"
      ? items
      : items.filter((a) => a.topic === topic);

  return (
    <section className="bg-[#04060A] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Topic Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter insights by topic"
          className="flex flex-wrap items-center gap-2.5"
        >
          {TOPICS.map((item) => {
            const isActive = topic === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setTopic(item)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-200",
                  isActive
                    ? "border-[#A4CBEC]/60 bg-[#7EA7CC]/15 text-white shadow-[0_0_20px_-6px_rgba(126,167,204,0.45)]"
                    : "border-white/12 bg-white/[0.03] text-[#9EA8B8] hover:border-white/25 hover:text-white"
                )}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {articles.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.05}>
              <Link
                href={`/insights/${article.slug}`}
                className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4CBEC]"
              >
                <GlassCard className="flex h-full flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] uppercase">
                      <span className="text-[#7EA7CC]">{`// ${article.topic}`}</span>
                      <span className="text-[#6F7B8C]">{article.readTime}</span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-white transition-colors group-hover:text-[#D5E7F7]">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#9EA8B8]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <div className="text-xs text-[#7B8798]">
                      <span>{article.author}</span>
                      <span className="mx-2" aria-hidden="true">
                        •
                      </span>
                      <span>{article.publishedAt}</span>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#9EA8B8] transition group-hover:border-[#A4CBEC]/60 group-hover:bg-[#7EA7CC]/15 group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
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
