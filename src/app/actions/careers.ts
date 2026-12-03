"use server";

import { z } from "zod";
import { isSupabaseAdminConfigured } from "@/lib/env";
import {
  createSubmissionFingerprint,
  getClientIpHash,
  sanitizeText,
  validateResumeFile,
} from "@/lib/security/submission";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  deletePrivateResume,
  uploadPrivateResume,
} from "@/lib/supabase/storage";

const applicationSchema = z.object({
  jobSlug: z.string().trim().min(1, "Please select an open position.").max(120),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long."),
  portfolioUrl: z
    .string()
    .trim()
    .max(300, "Portfolio URL is too long.")
    .refine(
      (val) => !val || val.startsWith("http://") || val.startsWith("https://"),
      "Portfolio or GitHub link must start with http:// or https://"
    )
    .optional(),
  note: z
    .string()
    .trim()
    .min(10, "Please share a short note about your work (at least 10 characters).")
    .max(3000, "Cover note must be under 3,000 characters."),
});

export interface CareerApplicationActionState {
  status: "idle" | "success" | "error";
  message: string;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

export async function submitCareerApplicationAction(
  _prevState: CareerApplicationActionState,
  formData: FormData
): Promise<CareerApplicationActionState> {
  // Honeypot check
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return {
      status: "error",
      message: "Unable to process application.",
    };
  }

  const parsed = applicationSchema.safeParse({
    jobSlug: sanitizeText(String(formData.get("jobSlug") ?? ""), 120),
    name: sanitizeText(String(formData.get("name") ?? ""), 120),
    email: sanitizeText(String(formData.get("email") ?? ""), 180),
    portfolioUrl:
      sanitizeText(String(formData.get("portfolioUrl") ?? ""), 300) || undefined,
    note: sanitizeText(String(formData.get("note") ?? ""), 3000),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check your inputs.",
    };
  }

  if (!isSupabaseAdminConfigured()) {
    return {
      status: "error",
      message:
        "Career application backend is not configured yet. Configure Supabase credentials in .env.local first.",
    };
  }

  // Optional resume validation before touching Storage or DB
  const rawResume = formData.get("resume");
  let validatedResume = null;
  if (rawResume instanceof File && rawResume.size > 0) {
    const fileValidation = await validateResumeFile(rawResume);
    if (!fileValidation.ok) {
      return {
        status: "error",
        message: fileValidation.error,
      };
    }
    validatedResume = fileValidation.data;
  }

  let uploadedResumePath: string | null = null;

  try {
    const supabase = createSupabaseAdminClient();
    const ipHash = await getClientIpHash();
    const fingerprint = createSubmissionFingerprint([
      parsed.data.email,
      parsed.data.jobSlug,
    ]);

    const rateSince = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
    const dedupeSince = new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString();

    const [
      { data: jobRow, error: jobErr },
      { count: recentIpCount, error: rateErr },
      { data: duplicateRow, error: dedupeErr },
    ] = await Promise.all([
      supabase
        .from("job_positions")
        .select("id, slug, title, is_open")
        .eq("slug", parsed.data.jobSlug)
        .maybeSingle(),
      supabase
        .from("job_applications")
        .select("id", { count: "exact", head: true })
        .eq("ip_hash", ipHash)
        .gte("created_at", rateSince),
      supabase
        .from("job_applications")
        .select("id")
        .eq("submission_fingerprint", fingerprint)
        .gte("created_at", dedupeSince)
        .limit(1)
        .maybeSingle(),
    ]);

    if (jobErr || rateErr || dedupeErr) {
      return {
        status: "error",
        message: "Unable to process your application right now. Please try again later.",
      };
    }

    if (!jobRow || !jobRow.is_open) {
      return {
        status: "error",
        message: "This position is no longer accepting applications.",
      };
    }

    if ((recentIpCount ?? 0) >= RATE_LIMIT_MAX_REQUESTS) {
      return {
        status: "error",
        message: "Too many recent applications. Please wait a few minutes and try again.",
      };
    }

    if (duplicateRow) {
      return {
        status: "error",
        message: "You have already submitted an application for this role recently.",
      };
    }

    let uploadedMetadata: {
      path: string | null;
      filename: string | null;
      mimeType: string | null;
      sizeBytes: number | null;
    } = {
      path: null,
      filename: null,
      mimeType: null,
      sizeBytes: null,
    };

    if (validatedResume) {
      const uploaded = await uploadPrivateResume(validatedResume);
      uploadedResumePath = uploaded.path;
      uploadedMetadata = uploaded;
    }

    const { error: insertError } = await supabase.from("job_applications").insert({
      job_id: jobRow.id,
      job_slug: jobRow.slug,
      job_title_snapshot: jobRow.title,
      applicant_name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      portfolio_url: parsed.data.portfolioUrl ?? null,
      resume_path: uploadedMetadata.path,
      resume_filename: uploadedMetadata.filename,
      resume_mime_type: uploadedMetadata.mimeType,
      resume_size_bytes: uploadedMetadata.sizeBytes,
      cover_note: parsed.data.note,
      submission_fingerprint: fingerprint,
      ip_hash: ipHash,
      status: "new",
    });

    if (insertError) {
      if (uploadedResumePath) {
        await deletePrivateResume(uploadedResumePath);
      }
      return {
        status: "error",
        message: "Could not save your application. Please try again.",
      };
    }

    return {
      status: "success",
      message: `Your application for ${jobRow.title} has been submitted.`,
    };
  } catch {
    if (uploadedResumePath) {
      await deletePrivateResume(uploadedResumePath);
    }
    return {
      status: "error",
      message: "An unexpected error occurred while submitting your application.",
    };
  }
}
