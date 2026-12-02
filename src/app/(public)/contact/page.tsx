import type { Metadata } from "next";
import { Clock, Globe2, Mail } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { GlassCard } from "@/components/ui/GlassCard";
import { PROCESS_STEPS } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Kinetic Apex Studios — reach out for software engineering, applied AI, and product design.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="HAVE A PROJECT IN MIND?"
        title={
          <>
            LET&apos;S BUILD{" "}
            <span className="text-ice-gradient">SOMETHING GREAT.</span>
          </>
        }
        description="Share your idea, product roadmap, or technical challenge with us and let's engineer what's next together."
      />

      <section className="bg-[#04060A] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Studio Info */}
          <div className="space-y-6 lg:col-span-5">
            <GlassCard className="p-7">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
                {"// DIRECT CHANNELS"}
              </p>
              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A4CBEC]" />
                  <div>
                    <p className="font-medium text-white">Studio Inquiries</p>
                    <p className="mt-0.5 text-xs text-[#9EA8B8]">
                      hello@kineticapexstudios.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A4CBEC]" />
                  <div>
                    <p className="font-medium text-white">Response Window</p>
                    <p className="mt-0.5 text-xs text-[#9EA8B8]">
                      Within 1–2 business days
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A4CBEC]" />
                  <div>
                    <p className="font-medium text-white">Collaboration</p>
                    <p className="mt-0.5 text-xs text-[#9EA8B8]">
                      Remote-first global product engineering
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-7">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#7EA7CC] uppercase">
                {"// WHAT HAPPENS NEXT"}
              </p>
              <ol className="mt-4 space-y-3">
                {PROCESS_STEPS.slice(0, 3).map((step) => (
                  <li key={step.number} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#E8AA3C]">
                      {step.number}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {step.title}
                      </p>
                      <p className="text-xs text-[#8E9BAC]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </GlassCard>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
