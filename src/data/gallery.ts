import { safeAssetUrl } from "@/lib/sanitize";
import educationProgram from "@/assets/education-program.jpg";
import healthProgram from "@/assets/health-program.jpg";
import foodProgram from "@/assets/food-program.jpg";
import livelihoodsProgram from "@/assets/livelihoods-program.jpg";
import scholarshipProgram from "@/assets/scholarship-program.jpg";
import counsellingProgram from "@/assets/counselling-program.jpg";
import marketplaceProgram from "@/assets/marketplace-program.jpg";
import heroEducation from "@/assets/hero-education.jpg";
import heroHealth from "@/assets/hero-health.jpg";
import heroLivelihood from "@/assets/hero-livelihood.jpg";
import impactHero from "@/assets/impact-hero.jpg";

export interface GalleryImage {
  id?: string;
  src: string;
  title: string;
  category: string;
  size?: "small" | "medium" | "large";
}

export interface GallerySlideshowItem {
  id: string;
  src: string;
  title: string;
  category: string;
  galleryId?: string;
}

export const MAX_GALLERY_SLIDESHOW_PHOTOS = 5;

export const galleryImages: GalleryImage[] = [
  { id: "gal-1", src: educationProgram, title: "UNMESH - Child Development", category: "UNMESH", size: "large" },
  { id: "gal-2", src: healthProgram, title: "SRICHARANESHU - Elderly Support", category: "SRICHARANESHU", size: "medium" },
  { id: "gal-3", src: foodProgram, title: "SRICHARANESHU - Food Distribution", category: "SRICHARANESHU", size: "medium" },
  { id: "gal-4", src: livelihoodsProgram, title: "SUHRID SWANIRBHAR - Skills Training", category: "SUHRID SWANIRBHAR", size: "large" },
  { id: "gal-5", src: scholarshipProgram, title: "SUGYAN - Scholarship Program", category: "SUGYAN", size: "medium" },
  { id: "gal-6", src: counsellingProgram, title: "UNMESH - Holistic Development", category: "UNMESH", size: "medium" },
  { id: "gal-7", src: marketplaceProgram, title: "SUHRID SWANIRBHAR - Entrepreneurship", category: "SUHRID SWANIRBHAR", size: "large" },
  { id: "gal-8", src: heroEducation, title: "SUGYAN - Empowering Students", category: "SUGYAN", size: "medium" },
  { id: "gal-9", src: heroHealth, title: "SRICHARANESHU - Care & Support", category: "SRICHARANESHU", size: "medium" },
  { id: "gal-10", src: heroLivelihood, title: "SUHRID SWANIRBHAR - Self-Reliance", category: "SUHRID SWANIRBHAR", size: "large" },
  { id: "gal-11", src: impactHero, title: "Creating Lasting Impact", category: "SUGYAN", size: "large" },
];

export const galleryCategories = ["All", "SUGYAN", "SRICHARANESHU", "UNMESH", "SUHRID SWANIRBHAR"];

/** Resolves up to 5 ordered header slideshow items, preferring custom admin selections with automatic fallback. */
export function resolveGallerySlideshow(
  gallery: GalleryImage[],
  galleryPage: {
    hero: { title: string; highlightWord: string; image: string };
    slideshowPhotos?: GallerySlideshowItem[];
  },
  limit: number = MAX_GALLERY_SLIDESHOW_PHOTOS
): { slides: GallerySlideshowItem[]; isCustom: boolean } {
  const customRaw = Array.isArray(galleryPage.slideshowPhotos)
    ? galleryPage.slideshowPhotos
    : [];

  const validCustom: GallerySlideshowItem[] = [];
  for (let i = 0; i < customRaw.length && validCustom.length < limit; i++) {
    const item = customRaw[i];
    if (!item) continue;
    const linked = item.galleryId
      ? gallery.find((g) => g.id && g.id === item.galleryId)
      : undefined;
    const src = safeAssetUrl(linked?.src || item.src, { allowImageDataUrl: true });
    if (!src) continue;
    validCustom.push({
      id: item.id || `slide-custom-${i}`,
      src,
      title: (linked?.title || item.title || "Featured Moment").trim(),
      category: (linked?.category || item.category || "Featured").trim(),
      ...(item.galleryId ? { galleryId: item.galleryId } : {}),
    });
  }

  if (validCustom.length > 0) {
    return { slides: validCustom, isCustom: true };
  }

  const autoSlides: GallerySlideshowItem[] = [];
  const seenSrc = new Set<string>();

  const pushUnique = (item: GalleryImage, fallbackId: string) => {
    const safe = safeAssetUrl(item.src, { allowImageDataUrl: true });
    if (!safe || seenSrc.has(safe) || autoSlides.length >= limit) return;
    seenSrc.add(safe);
    autoSlides.push({
      id: item.id || fallbackId,
      src: safe,
      title: item.title,
      category: item.category,
      ...(item.id ? { galleryId: item.id } : {}),
    });
  };

  const safeHeroBanner = safeAssetUrl(galleryPage.hero.image, {
    allowImageDataUrl: true,
  });
  if (safeHeroBanner) {
    const matchingItem = gallery.find(
      (g) => safeAssetUrl(g.src, { allowImageDataUrl: true }) === safeHeroBanner
    );
    if (matchingItem) {
      pushUnique(matchingItem, "hero-banner");
    } else {
      pushUnique(
        {
          id: "hero-banner",
          src: safeHeroBanner,
          title:
            `${galleryPage.hero.title} ${galleryPage.hero.highlightWord}`.trim() ||
            "Featured Moment",
          category: "Featured",
        },
        "hero-banner"
      );
    }
  }

  gallery
    .filter((g) => g.size === "large")
    .forEach((g, idx) => pushUnique(g, `auto-large-${idx}`));

  gallery.forEach((g, idx) => pushUnique(g, `auto-${idx}`));

  return { slides: autoSlides, isCustom: false };
}
