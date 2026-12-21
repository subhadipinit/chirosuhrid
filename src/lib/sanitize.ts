/**
 * Sanitizes external or CMS-supplied URLs to block unsafe schemes like `javascript:` or `data:`.
 */
export function safeHref(
  rawUrl: string | undefined | null,
  options: {
    fallback?: string;
    allowMailtoTel?: boolean;
    allowHash?: boolean;
  } = {}
): string {
  const { fallback = "#", allowMailtoTel = false, allowHash = true } = options;
  if (!rawUrl || typeof rawUrl !== "string") return fallback;

  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;

  if (allowHash && trimmed.startsWith("#")) {
    return trimmed;
  }

  // Allow relative app paths (e.g., /programs, /stories/123) but reject protocol-relative //evil.com
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    if (protocol === "https:" || protocol === "http:") {
      return parsed.toString();
    }
    if (allowMailtoTel && (protocol === "mailto:" || protocol === "tel:")) {
      return trimmed;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * Sanitizes image or document asset URLs (allows https/http, relative `/`, or safe base64 image data URLs only when explicitly permitted).
 */
export function safeAssetUrl(
  rawUrl: string | undefined | null,
  options: { allowImageDataUrl?: boolean; fallback?: string } = {}
): string {
  const { allowImageDataUrl = false, fallback = "" } = options;
  if (!rawUrl || typeof rawUrl !== "string") return fallback;

  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  if (
    allowImageDataUrl &&
    /^data:image\/(png|jpeg|jpg|webp|gif|x-icon|vnd\.microsoft\.icon);base64,/i.test(trimmed)
  ) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * Restricts embedded iframe URLs (e.g. Google Maps) to HTTPS origins.
 */
export function safeEmbedUrl(rawUrl: string | undefined | null): string | null {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Sanitizes a phone number for `tel:` links.
 */
export function sanitizeTel(phone: string | undefined | null): string {
  if (!phone || typeof phone !== "string") return "";
  return phone.replace(/[^0-9+]/g, "");
}

/**
 * Formats an Indian or international phone number into a valid `https://wa.me/...` URL.
 */
export function formatWhatsAppUrl(phone: string | undefined | null): string | null {
  if (!phone || typeof phone !== "string") return null;
  const digits = phone.replace(/[^0-9]/g, "");
  if (!digits) return null;

  // Prepend India country code when a standard 10-digit local mobile number is entered
  const normalized =
    digits.length === 10
      ? `91${digits}`
      : digits.length === 11 && digits.startsWith("0")
      ? `91${digits.slice(1)}`
      : digits;

  if (normalized.length < 8 || normalized.length > 15) return null;
  return `https://wa.me/${normalized}`;
}

/**
 * Strips newlines and control characters from header fields used in `mailto:` links.
 */
export function sanitizeEmailAddress(email: string | undefined | null): string {
  if (!email || typeof email !== "string") return "";
  return email.replace(/[\r\n\t\s]/g, "");
}
