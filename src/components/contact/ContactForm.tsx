"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid work email."),
  company: z.string().trim().optional(),
  service: z.string().min(1),
  budget: z.string().min(1),
  message: z
    .string()
    .trim()
    .min(12, "Please describe your project goals (at least 12 characters)."),
});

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

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = inquirySchema.safeParse({
      name,
      email,
      company,
      service,
      budget,
      message,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please review the form.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <GlassCard className="p-7 sm:p-10">
      <p className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
        {"// PROJECT BRIEF"}
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-white">
        Start a Conversation
      </h2>

      {submitted ? (
        <div className="mt-6 rounded-2xl border border-[#A4CBEC]/30 bg-[#7EA7CC]/10 p-7 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#A4CBEC]" />
          <h3 className="mt-3 font-display text-xl font-semibold text-white">
            Inquiry Validated
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#9EA8B8]">
            Thanks, <strong>{name}</strong>. Your inquiry for{" "}
            <strong>{service}</strong> is ready—live Supabase database storage
            and admin inbox triage will be wired in Phase 4.
          </p>
          <div className="mt-6">
            <PillButton
              onClick={() => {
                setSubmitted(false);
                setMessage("");
              }}
              size="sm"
            >
              Send Another Brief
            </PillButton>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
                htmlFor="contact-name"
                className="block text-xs font-medium text-[#C8D3E3]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none"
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
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none"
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
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Labs"
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none"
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
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A] px-4 py-2.5 text-sm text-white focus:border-[#A4CBEC]/60 focus:outline-none"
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
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A] px-4 py-2.5 text-sm text-white focus:border-[#A4CBEC]/60 focus:outline-none"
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
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you're building, target timeline, and key engineering or AI challenges..."
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#04060A]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#5B6678] focus:border-[#A4CBEC]/60 focus:outline-none"
            />
          </div>

          <PillButton type="submit">Send Project Inquiry</PillButton>
        </form>
      )}
    </GlassCard>
  );
}
