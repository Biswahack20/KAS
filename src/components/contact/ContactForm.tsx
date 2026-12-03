"use client";

import { useActionState, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  submitContactInquiryAction,
  type ContactActionState,
} from "@/app/actions/contact";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";

const SERVICE_OPTIONS = [
  "Software Development",
  "AI & Machine Learning",
  "Product Engineering",
  "Research & Innovation",
  "General Partnership",
];

const BUDGET_OPTIONS = [
  "Exploring / Discovery",
  "$10k – $25k",
  "$25k – $60k",
  "$60k+",
];

const INITIAL_STATE: ContactActionState = {
  status: "idle",
  message: "",
};

export function ContactForm() {
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState(
    submitContactInquiryAction,
    INITIAL_STATE
  );

  return (
    <GlassCard className="p-7 sm:p-10">
      <p className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
        {"// PROJECT BRIEF"}
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-white">
        Start a Conversation
      </h2>

      {state.status === "success" ? (
        <div className="mt-6 rounded-2xl border border-[#A4CBEC]/30 bg-[#7EA7CC]/10 p-7 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#A4CBEC]" />
          <h3 className="mt-3 font-display text-xl font-semibold text-white">
            Inquiry Received
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#9EA8B8]">
            {state.message}
          </p>
          <div className="mt-6">
            <PillButton
              onClick={() => setFormKey((prev) => prev + 1)}
              size="sm"
            >
              Send Another Brief
            </PillButton>
          </div>
        </div>
      ) : (
        <form key={formKey} action={formAction} className="mt-6 space-y-5">
          {/* Hidden Honeypot */}
          <div aria-hidden="true" className="hidden">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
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
                htmlFor="contact-name"
                className="block text-xs font-medium text-[#C8D3E3]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={isPending}
                placeholder="Full name"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium text-[#C8D3E3]"
              >
                Work Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={isPending}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-company"
              className="block text-xs font-medium text-[#C8D3E3]"
            >
              Company / Organization (Optional)
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              disabled={isPending}
              placeholder="Acme Labs"
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-service"
                className="block text-xs font-medium text-[#C8D3E3]"
              >
                Primary Capability
              </label>
              <select
                id="contact-service"
                name="service"
                defaultValue={SERVICE_OPTIONS[0]}
                disabled={isPending}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A] px-4 py-2.5 text-sm text-white focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-budget"
                className="block text-xs font-medium text-[#C8D3E3]"
              >
                Estimated Scope
              </label>
              <select
                id="contact-budget"
                name="budget"
                defaultValue={BUDGET_OPTIONS[1]}
                disabled={isPending}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A] px-4 py-2.5 text-sm text-white focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-[#C8D3E3]"
            >
              Project Details
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              disabled={isPending}
              placeholder="Tell us what you're building, target timeline, and key engineering or AI challenges..."
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none disabled:opacity-60"
            />
          </div>

          <PillButton
            type="submit"
            className={isPending ? "pointer-events-none opacity-65" : undefined}
          >
            {isPending ? "Sending Inquiry..." : "Send Project Inquiry"}
          </PillButton>
        </form>
      )}
    </GlassCard>
  );
}
