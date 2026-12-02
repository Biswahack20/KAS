"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, UploadCloud } from "lucide-react";
import { z } from "zod";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { CAREER_ROLE_DETAILS } from "@/data/studio";
import { cn } from "@/lib/utils";

const applicationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  portfolioUrl: z
    .string()
    .trim()
    .refine(
      (val) => !val || val.startsWith("http://") || val.startsWith("https://"),
      "Portfolio or GitHub link must start with http:// or https://"
    ),
  note: z.string().trim().min(10, "Please share a short note about your work."),
});

export function CareersBoard() {
  const searchParams = useSearchParams();
  const initialRoleParam = searchParams.get("role");

  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [note, setNote] = useState("");
  const [resumeName, setResumeName] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const resolvedRoleId =
    selectedRoleId ??
    (initialRoleParam &&
    CAREER_ROLE_DETAILS.some((r) => r.id === initialRoleParam)
      ? initialRoleParam
      : CAREER_ROLE_DETAILS[0].id);

  const activeRole =
    CAREER_ROLE_DETAILS.find((r) => r.id === resolvedRoleId) ??
    CAREER_ROLE_DETAILS[0];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResumeName(file ? file.name : "");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = applicationSchema.safeParse({
      name,
      email,
      portfolioUrl,
      note,
    });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check your inputs.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section className="bg-[#04060A] py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Role Directory */}
        <div className="space-y-3 lg:col-span-4">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
            {"// OPEN POSITIONS"}
          </p>
          <div className="mt-4 space-y-2.5">
            {CAREER_ROLE_DETAILS.map((role) => {
              const isSelected = role.id === activeRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => {
                    setSelectedRoleId(role.id);
                    setSubmitted(false);
                    setError(null);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-200",
                    isSelected
                      ? "border-[#A4CBEC]/55 bg-[#7EA7CC]/12 text-white shadow-[0_0_24px_-8px_rgba(126,167,204,0.45)]"
                      : "border-white/10 bg-white/[0.02] text-[#9EA8B8] hover:border-white/25 hover:text-white"
                  )}
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {role.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#7B8798]">
                      {role.team} • {role.type}
                    </p>
                  </div>
                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      isSelected ? "translate-x-0.5 text-[#A4CBEC]" : "text-[#6F7B8C]"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Role Detail + Application Form */}
        <div className="space-y-8 lg:col-span-8">
          <GlassCard className="p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
                  {`// ${activeRole.team}`}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeRole.title}
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#D4DCE8]">
                  {activeRole.type}
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#D4DCE8]">
                  {activeRole.location}
                </span>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#9EA8B8]">
              {activeRole.summary}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] tracking-[0.14em] text-white uppercase">
                  Responsibilities
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#9EA8B8]">
                  {activeRole.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7EA7CC]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] tracking-[0.14em] text-white uppercase">
                  What We Look For
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#9EA8B8]">
                  {activeRole.requirements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8AA3C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Application Form */}
          <GlassCard className="p-7 sm:p-9">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
              {"// APPLY FOR THIS ROLE"}
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Apply for {activeRole.title}
            </h3>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#A4CBEC]/30 bg-[#7EA7CC]/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#A4CBEC]" />
                <h4 className="mt-3 font-display text-lg font-semibold text-white">
                  Application Prepared
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#9EA8B8]">
                  Your application for <strong>{activeRole.title}</strong> has
                  been validated. Live Supabase Storage resume upload and
                  database persistence will be connected in Phase 4.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="block text-xs font-medium text-[#C8D3E3]"
                    >
                      Full Name
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Alex Mercer"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-email"
                      className="block text-xs font-medium text-[#C8D3E3]"
                    >
                      Email Address
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-portfolio"
                      className="block text-xs font-medium text-[#C8D3E3]"
                    >
                      Portfolio / GitHub URL
                    </label>
                    <input
                      id="career-portfolio"
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://github.com/username"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-resume"
                      className="block text-xs font-medium text-[#C8D3E3]"
                    >
                      Resume (PDF / DOCX)
                    </label>
                    <label
                      htmlFor="career-resume"
                      className="mt-1.5 flex cursor-pointer items-center gap-2.5 rounded-xl border border-dashed border-white/20 bg-[#04060A]/60 px-4 py-2.5 text-xs text-[#9EA8B8] transition hover:border-[#A4CBEC]/50 hover:text-white"
                    >
                      <UploadCloud className="h-4 w-4 shrink-0 text-[#7EA7CC]" />
                      <span className="truncate">
                        {resumeName || "Attach resume file"}
                      </span>
                      <input
                        id="career-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-note"
                    className="block text-xs font-medium text-[#C8D3E3]"
                  >
                    Why Kinetic Apex Studios?
                  </label>
                  <textarea
                    id="career-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    required
                    placeholder="Share a project you're proud of or what excites you about this role..."
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <PillButton type="submit">Submit Application</PillButton>
                </div>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
