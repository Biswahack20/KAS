"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, UploadCloud } from "lucide-react";
import {
  submitCareerApplicationAction,
  type CareerApplicationActionState,
} from "@/app/actions/careers";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { CAREER_ROLE_DETAILS, type CareerRoleDetail } from "@/data/studio";
import { cn } from "@/lib/utils";

interface CareersBoardProps {
  roles?: CareerRoleDetail[];
}

const INITIAL_STATE: CareerApplicationActionState = {
  status: "idle",
  message: "",
};

export function CareersBoard({ roles = CAREER_ROLE_DETAILS }: CareersBoardProps) {
  const searchParams = useSearchParams();
  const initialRoleParam = searchParams.get("role");

  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);
  const [resumeName, setResumeName] = useState<string>("");
  const [state, formAction, isPending] = useActionState(
    submitCareerApplicationAction,
    INITIAL_STATE
  );

  const resolvedRoleId =
    selectedRoleId ??
    (initialRoleParam && roles.some((r) => r.id === initialRoleParam)
      ? initialRoleParam
      : roles[0]?.id ?? "");

  const activeRole =
    roles.find((r) => r.id === resolvedRoleId) ?? roles[0];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResumeName(file ? file.name : "");
  };

  if (!activeRole) {
    return null;
  }

  return (
    <section className="bg-[#04060A] py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Role Directory */}
        <div className="space-y-3 lg:col-span-4">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
            {"// OPEN POSITIONS"}
          </p>
          <div className="mt-4 space-y-2.5">
            {roles.map((role) => {
              const isSelected = role.id === activeRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRoleId(role.id)}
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

            {state.status === "success" ? (
              <div className="mt-6 rounded-2xl border border-[#A4CBEC]/30 bg-[#7EA7CC]/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#A4CBEC]" />
                <h4 className="mt-3 font-display text-lg font-semibold text-white">
                  Application Submitted
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#9EA8B8]">
                  {state.message}
                </p>
              </div>
            ) : (
              <form action={formAction} className="mt-6 space-y-4">
                <input type="hidden" name="jobSlug" value={activeRole.id} />

                {/* Hidden Honeypot */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="career-website">Website</label>
                  <input
                    id="career-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {state.status === "error" && state.message && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200"
                  >
                    {state.message}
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
                      name="name"
                      type="text"
                      required
                      disabled={isPending}
                      placeholder="Alex Mercer"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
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
                      name="email"
                      type="email"
                      required
                      disabled={isPending}
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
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
                      name="portfolioUrl"
                      type="url"
                      disabled={isPending}
                      placeholder="https://github.com/username"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="career-resume"
                      className="block text-xs font-medium text-[#C8D3E3]"
                    >
                      Resume (Optional — PDF / DOC / DOCX, max 5 MB)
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
                        name="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        disabled={isPending}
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
                    name="note"
                    rows={3}
                    required
                    disabled={isPending}
                    placeholder="Share a project you're proud of or what excites you about this role..."
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div className="pt-2">
                  <PillButton
                    type="submit"
                    className={isPending ? "pointer-events-none opacity-65" : undefined}
                  >
                    {isPending ? "Submitting Application..." : "Submit Application"}
                  </PillButton>
                </div>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
