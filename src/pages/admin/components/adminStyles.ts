import { uploadMediaToSupabase } from "@/lib/supabase";
import { toast } from "sonner";

export const ADMIN_CARD_CLS =
  "rounded-2xl border border-slate-200/90 bg-white shadow-sm";

export const ADMIN_INPUT_CLS =
  "h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-secondary placeholder:text-slate-400 focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/15 focus-visible:ring-offset-0";

export const ADMIN_SELECT_CLS =
  "w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-secondary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";

export const ADMIN_TEXTAREA_CLS =
  "rounded-xl border border-slate-200 bg-white text-sm p-3 text-secondary placeholder:text-slate-400 focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/15 focus-visible:ring-offset-0";

export const ADMIN_BTN_PRIMARY =
  "h-9 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-medium text-sm normal-case tracking-normal shadow-sm gap-2 transition-colors";

export const ADMIN_BTN_SECONDARY =
  "h-9 px-3.5 rounded-xl border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-secondary font-medium text-sm normal-case tracking-normal shadow-none gap-2 transition-colors";

export const ADMIN_BTN_DANGER =
  "h-9 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-medium text-sm normal-case tracking-normal shadow-sm gap-2 transition-colors";

export async function uploadAdminFile(
  file: File,
  kind: "image" | "document" = "image"
): Promise<{ url: string; sizeLabel: string } | null> {
  const sizeLabel =
    file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`;

  const { url, error } = await uploadMediaToSupabase(file, kind);
  if (url) {
    toast.success(kind === "image" ? "Photo uploaded" : "Document uploaded");
    return { url, sizeLabel };
  }

  toast.error(kind === "image" ? "Photo upload failed" : "Document upload failed", {
    description:
      error ||
      "Cloud storage upload is unavailable. Paste a hosted https:// URL instead.",
  });
  return null;
}
