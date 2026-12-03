import { randomUUID } from "node:crypto";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { ValidatedResume } from "@/lib/security/submission";

export const STORAGE_BUCKETS = {
  projectMedia: "project-media",
  insightsMedia: "insights-media",
  resumes: "resumes",
} as const;

export interface UploadedResumeResult {
  path: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
}

export async function uploadPrivateResume(
  resume: ValidatedResume
): Promise<UploadedResumeResult> {
  const admin = createSupabaseAdminClient();
  const now = new Date();
  const year = String(now.getUTCFullYear());
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const objectPath = `applications/${year}/${month}/${randomUUID()}-${resume.safeFilename}`;

  const { error } = await admin.storage
    .from(STORAGE_BUCKETS.resumes)
    .upload(objectPath, resume.buffer, {
      contentType: resume.mimeType,
      upsert: false,
    });

  if (error) {
    throw new Error("Failed to upload resume to private storage.");
  }

  return {
    path: objectPath,
    filename: resume.safeFilename,
    mimeType: resume.mimeType,
    sizeBytes: resume.sizeBytes,
  };
}

export async function deletePrivateResume(objectPath: string): Promise<void> {
  try {
    const admin = createSupabaseAdminClient();
    await admin.storage.from(STORAGE_BUCKETS.resumes).remove([objectPath]);
  } catch {
    // Cleanup failure is non-fatal to caller; avoids masking original error.
  }
}

export async function createAdminResumeSignedUrl(
  objectPath: string,
  expiresInSeconds = 60
): Promise<string> {
  await requireAdmin();
  const admin = createSupabaseAdminClient();

  const { data, error } = await admin.storage
    .from(STORAGE_BUCKETS.resumes)
    .createSignedUrl(objectPath, expiresInSeconds);

  if (error || !data?.signedUrl) {
    throw new Error("Unable to generate signed URL for resume.");
  }

  return data.signedUrl;
}
