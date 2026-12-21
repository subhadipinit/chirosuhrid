import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
  "https://lkugausdmubnluspvpgr.supabase.co";
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxrdWdhdXNkbXVibmx1c3B2cGdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE5NjMwMjcsImV4cCI6MjEwNzUzOTAyN30.rU0KLFJG-QToKaWabca19qqSUK6J6aj7Ucg-sMyPnqc";

export const isSupabaseConfigured = (): boolean => {
  if (!supabaseUrl || !supabaseAnonKey) return false;
  if (
    supabaseUrl.includes("placeholder-project-id") ||
    supabaseUrl.includes("your-project-id") ||
    supabaseAnonKey.includes("placeholder-anon-key") ||
    supabaseAnonKey.includes("your-anon-public-key")
  ) {
    return false;
  }
  return true;
};

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

const ALLOWED_IMAGE_EXTS = new Set(["jpg", "jpeg", "png", "webp", "gif", "ico"]);
const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/x-icon",
  "image/vnd.microsoft.icon",
]);
const ALLOWED_DOC_EXTS = new Set(["pdf", "xlsx", "xls", "doc", "docx"]);
const ALLOWED_DOC_MIMES = new Set([
  "application/pdf",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_DOC_BYTES = 10 * 1024 * 1024;

export interface UploadMediaResult {
  url: string | null;
  error?: string;
}

/**
 * Validates and uploads an image or document to Supabase Storage bucket 'suhrid-media'.
 */
export async function uploadMediaToSupabase(
  file: File,
  kind: "image" | "document" = "image"
): Promise<UploadMediaResult> {
  if (!supabase || !isSupabaseConfigured()) {
    return { url: null, error: "Cloud storage is not configured." };
  }

  const ext = (file.name.split(".").pop() || "").toLowerCase();
  const allowedExts = kind === "image" ? ALLOWED_IMAGE_EXTS : ALLOWED_DOC_EXTS;
  const allowedMimes = kind === "image" ? ALLOWED_IMAGE_MIMES : ALLOWED_DOC_MIMES;
  const maxBytes = kind === "image" ? MAX_IMAGE_BYTES : MAX_DOC_BYTES;

  if (!allowedExts.has(ext) || (file.type && !allowedMimes.has(file.type.toLowerCase()))) {
    return {
      url: null,
      error:
        kind === "image"
          ? "Unsupported image format. Use JPG, PNG, WebP, GIF, or ICO."
          : "Unsupported document format. Use PDF, Excel (.xlsx/.xls), or Word (.doc/.docx).",
    };
  }

  if (file.size > maxBytes) {
    return {
      url: null,
      error: `File exceeds the ${kind === "image" ? "5 MB" : "10 MB"} size limit.`,
    };
  }

  try {
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${ext}`;
    const filePath = `uploads/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("suhrid-media")
      .upload(filePath, file, {
        cacheControl: "3600",
        contentType: file.type || undefined,
        upsert: false,
      });

    if (uploadError) {
      console.error("Supabase storage upload error:", uploadError);
      return { url: null, error: uploadError.message };
    }

    const { data } = supabase.storage
      .from("suhrid-media")
      .getPublicUrl(filePath);

    return { url: data.publicUrl };
  } catch (err) {
    console.error("Failed to upload file to Supabase:", err);
    return {
      url: null,
      error: err instanceof Error ? err.message : "Upload failed.",
    };
  }
}
