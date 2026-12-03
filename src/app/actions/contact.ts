"use server";

import { z } from "zod";
import { isSupabaseAdminConfigured } from "@/lib/env";
import {
  createSubmissionFingerprint,
  getClientIpHash,
  sanitizeText,
} from "@/lib/security/submission";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email.")
    .max(180, "Email address is too long."),
  company: z.string().trim().max(150, "Company name is too long.").optional(),
  service: z.string().trim().min(1, "Please select a capability.").max(100),
  budget: z.string().trim().min(1, "Please select an estimated scope.").max(100),
  message: z
    .string()
    .trim()
    .min(12, "Please describe your project goals (at least 12 characters).")
    .max(4000, "Message must be under 4,000 characters."),
});

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message: string;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

export async function submitContactInquiryAction(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  // Honeypot anti-bot field
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return {
      status: "error",
      message: "Unable to process submission.",
    };
  }

  const parsed = contactSchema.safeParse({
    name: sanitizeText(String(formData.get("name") ?? ""), 120),
    email: sanitizeText(String(formData.get("email") ?? ""), 180),
    company: sanitizeText(String(formData.get("company") ?? ""), 150) || undefined,
    service: sanitizeText(String(formData.get("service") ?? ""), 100),
    budget: sanitizeText(String(formData.get("budget") ?? ""), 100),
    message: sanitizeText(String(formData.get("message") ?? ""), 4000),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please review your inputs.",
    };
  }

  if (!isSupabaseAdminConfigured()) {
    return {
      status: "error",
      message:
        "Contact submission backend is not configured yet. Configure Supabase credentials in .env.local first.",
    };
  }

  try {
    const supabase = createSupabaseAdminClient();
    const ipHash = await getClientIpHash();
    const fingerprint = createSubmissionFingerprint([
      parsed.data.email,
      parsed.data.service,
      parsed.data.message,
    ]);

    const rateSince = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
    const dedupeSince = new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString();

    const [{ count: recentIpCount, error: rateErr }, { data: duplicateRow, error: dedupeErr }] =
      await Promise.all([
        supabase
          .from("contact_inquiries")
          .select("id", { count: "exact", head: true })
          .eq("ip_hash", ipHash)
          .gte("created_at", rateSince),
        supabase
          .from("contact_inquiries")
          .select("id")
          .eq("submission_fingerprint", fingerprint)
          .gte("created_at", dedupeSince)
          .limit(1)
          .maybeSingle(),
      ]);

    if (rateErr || dedupeErr) {
      return {
        status: "error",
        message: "Unable to submit your inquiry right now. Please try again shortly.",
      };
    }

    if ((recentIpCount ?? 0) >= RATE_LIMIT_MAX_REQUESTS) {
      return {
        status: "error",
        message: "Too many recent inquiries. Please wait a few minutes before trying again.",
      };
    }

    if (duplicateRow) {
      return {
        status: "error",
        message: "This project brief was already received recently.",
      };
    }

    const { error: insertError } = await supabase.from("contact_inquiries").insert({
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      company: parsed.data.company ?? null,
      service_interest: parsed.data.service,
      budget_range: parsed.data.budget,
      message: parsed.data.message,
      submission_fingerprint: fingerprint,
      ip_hash: ipHash,
      status: "new",
    });

    if (insertError) {
      return {
        status: "error",
        message: "We could not save your inquiry right now. Please try again later.",
      };
    }

    return {
      status: "success",
      message: "Your inquiry has been received. Our studio team will respond within 1–2 business days.",
    };
  } catch {
    return {
      status: "error",
      message: "An unexpected error occurred while submitting your inquiry.",
    };
  }
}
