import { createHash } from "node:crypto";
import { headers } from "next/headers";

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_RESUME_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);
const ALLOWED_RESUME_MIMES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export function sanitizeText(input: string, maxLength: number): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export async function getClientIpHash(): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for");
  const realIp = hdrs.get("x-real-ip");
  const rawIp = (forwarded?.split(",")[0] ?? realIp ?? "unknown").trim();

  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY?.slice(0, 12) ?? "kas-salt";
  return createHash("sha256").update(`${salt}:${rawIp}`).digest("hex");
}

export function createSubmissionFingerprint(parts: string[]): string {
  const normalized = parts.map((p) => p.trim().toLowerCase()).join("|");
  return createHash("sha256").update(normalized).digest("hex");
}

export interface ValidatedResume {
  buffer: Buffer;
  safeFilename: string;
  mimeType: string;
  sizeBytes: number;
}

function hasValidMagicBytes(bytes: Uint8Array, ext: string): boolean {
  if (bytes.length < 4) return false;

  // PDF: %PDF
  if (ext === ".pdf") {
    return (
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46
    );
  }

  // DOCX (ZIP): PK\x03\x04
  if (ext === ".docx") {
    return (
      bytes[0] === 0x50 &&
      bytes[1] === 0x4b &&
      bytes[2] === 0x03 &&
      bytes[3] === 0x04
    );
  }

  // Legacy DOC (OLE2 Compound File): D0 CF 11 E0
  if (ext === ".doc") {
    return (
      bytes[0] === 0xd0 &&
      bytes[1] === 0xcf &&
      bytes[2] === 0x11 &&
      bytes[3] === 0xe0
    );
  }

  return false;
}

export async function validateResumeFile(
  file: File
): Promise<{ ok: true; data: ValidatedResume } | { ok: false; error: string }> {
  if (file.size <= 0) {
    return { ok: false, error: "Attached resume file is empty." };
  }

  if (file.size > MAX_RESUME_BYTES) {
    return { ok: false, error: "Resume file must be 5 MB or smaller." };
  }

  const lowerName = file.name.toLowerCase();
  const dotIdx = lowerName.lastIndexOf(".");
  const ext = dotIdx >= 0 ? lowerName.slice(dotIdx) : "";

  if (!ALLOWED_RESUME_EXTENSIONS.has(ext)) {
    return {
      ok: false,
      error: "Resume must be a PDF, DOC, or DOCX file.",
    };
  }

  if (file.type && !ALLOWED_RESUME_MIMES.has(file.type)) {
    return {
      ok: false,
      error: "Unsupported resume MIME type. Upload PDF, DOC, or DOCX.",
    };
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!hasValidMagicBytes(buffer, ext)) {
    return {
      ok: false,
      error: "Resume file contents do not match its file extension.",
    };
  }

  const baseName = file.name
    .slice(0, dotIdx >= 0 ? dotIdx : file.name.length)
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

  const safeFilename = `${baseName || "resume"}${ext}`;
  const mimeType =
    file.type ||
    (ext === ".pdf"
      ? "application/pdf"
      : ext === ".docx"
        ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        : "application/msword");

  return {
    ok: true,
    data: {
      buffer,
      safeFilename,
      mimeType,
      sizeBytes: file.size,
    },
  };
}
