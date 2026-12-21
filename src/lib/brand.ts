import { safeAssetUrl } from "@/lib/sanitize";

const DEFAULT_BRAND_ALIASES = new Set(["", "suhrid", "chirosuhrid", "chirosuhrid foundation"]);

/**
 * Resolves legacy short default names to the full NGO name while preserving custom admin edits.
 */
export function resolveBrandDisplayName(siteName?: string | null): string {
  const trimmed = (siteName || "").trim();
  if (DEFAULT_BRAND_ALIASES.has(trimmed.toLowerCase())) {
    return "Chirosuhrid Foundation";
  }
  return trimmed;
}

/**
 * Returns a sanitized custom logo URL only when the admin uploaded a non-default override.
 */
export function resolveCustomLogoOverride(siteLogo?: string | null): string {
  const safe = safeAssetUrl(siteLogo, { allowImageDataUrl: true, fallback: "" });
  if (!safe || safe === "/logo.png" || safe === "/header-logo.svg" || safe === "/header-mark.svg") {
    return "";
  }
  return safe;
}

/**
 * Splits a multi-word brand display name into primary title and secondary subtitle.
 */
export function splitBrandWordmark(
  displayName: string,
  explicitSubtitle?: string
): { primary: string; secondary: string } {
  if (explicitSubtitle !== undefined) {
    return { primary: displayName, secondary: explicitSubtitle };
  }
  const parts = displayName.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return {
      primary: parts.slice(0, -1).join(" "),
      secondary: parts[parts.length - 1],
    };
  }
  return { primary: displayName || "Chirosuhrid", secondary: "Foundation" };
}
