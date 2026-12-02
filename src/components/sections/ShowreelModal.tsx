"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Layers, Sparkles, X } from "lucide-react";
import { KaLogo } from "@/components/brand/KaLogo";
import { PillButton } from "@/components/ui/PillButton";

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

const STORY_CHAPTERS = [
  {
    id: "engineering",
    label: "01 / Engineering",
    title: "Resilient Systems & Full-Stack Craft",
    description:
      "We architect cloud-native web platforms, APIs, and real-time software engineered for speed, clarity, and scale.",
    icon: Layers,
  },
  {
    id: "ai",
    label: "02 / Applied AI",
    title: "Intelligence Built Into Every Workflow",
    description:
      "From semantic knowledge hubs to decision intelligence, we embed practical machine learning directly into user products.",
    icon: Cpu,
  },
  {
    id: "design",
    label: "03 / Innovation",
    title: "Futuristic Digital Experiences",
    description:
      "Precision design systems, tactile motion, and dark-glass visual craft that make complex software effortless to use.",
    icon: Sparkles,
  },
] as const;

export function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  const [activeChapter, setActiveChapter] = useState<string>("engineering");

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const current =
    STORY_CHAPTERS.find((c) => c.id === activeChapter) ?? STORY_CHAPTERS[0];
  const ActiveIcon = current.icon;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="showreel-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative w-full max-w-3xl overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <KaLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close studio story modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#9EA8B8] transition hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#7EA7CC] uppercase">
                {"// STUDIO STORY REEL"}
              </p>
              <h2
                id="showreel-modal-title"
                className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                Inside Kinetic Apex Studios
              </h2>

              {/* Interactive Visual Reel Preview */}
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#04060A] p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full bg-[#7EA7CC]/18 blur-[90px]"
                />
                <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#A4CBEC]/30 bg-[#7EA7CC]/10 text-[#A4CBEC]">
                    <ActiveIcon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#9EA8B8] uppercase">
                      {current.label}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      {current.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9EA8B8]">
                      {current.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Chapter Switcher */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {STORY_CHAPTERS.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveChapter(chapter.id)}
                    className={`rounded-xl border px-4 py-3 text-left transition ${
                      activeChapter === chapter.id
                        ? "border-[#A4CBEC]/45 bg-[#7EA7CC]/12 text-white"
                        : "border-white/10 bg-white/[0.02] text-[#9EA8B8] hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-80">
                      {chapter.label}
                    </p>
                    <p className="mt-1 text-xs font-medium">{chapter.title}</p>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-xs text-[#7F8B9C]">
                  Ready to build something together?
                </p>
                <PillButton href="/contact" onClick={onClose} size="sm">
                  Start a Project
                </PillButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
