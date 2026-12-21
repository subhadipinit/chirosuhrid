import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { useCMS } from "@/context/CMSContext";
import { GalleryImage, resolveGallerySlideshow } from "@/data/gallery";
import { safeAssetUrl } from "@/lib/sanitize";

const HERO_SLIDE_INTERVAL_MS = 4500;
const FAN_CARD_LIMIT = 5;

interface LightboxState {
  images: GalleryImage[];
  index: number;
  autoPlay: boolean;
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

const FAN_POSITION_CLASSES: Record<number, string> = {
  [-2]: "z-10 -translate-x-[118px] sm:-translate-x-[196px] lg:-translate-x-[252px] translate-y-5 sm:translate-y-7 -rotate-12 scale-[0.8] opacity-95 shadow-[0_12px_26px_-10px_rgba(15,23,42,0.2)]",
  [-1]: "z-20 -translate-x-[66px] sm:-translate-x-[108px] lg:-translate-x-[136px] translate-y-2 sm:translate-y-2.5 -rotate-6 scale-[0.9] opacity-100 shadow-[0_16px_32px_-10px_rgba(15,23,42,0.22)]",
  0: "z-30 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.3)]",
  1: "z-20 translate-x-[66px] sm:translate-x-[108px] lg:translate-x-[136px] translate-y-2 sm:translate-y-2.5 rotate-6 scale-[0.9] opacity-100 shadow-[0_16px_32px_-10px_rgba(15,23,42,0.22)]",
  2: "z-10 translate-x-[118px] sm:translate-x-[196px] lg:translate-x-[252px] translate-y-5 sm:translate-y-7 rotate-12 scale-[0.8] opacity-95 shadow-[0_12px_26px_-10px_rgba(15,23,42,0.2)]",
};

const Gallery = () => {
  const { gallery, siteContent } = useCMS();
  const gp = siteContent.galleryPage;

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [activeFanIndex, setActiveFanIndex] = useState<number>(0);
  const [isHeroHovered, setIsHeroHovered] = useState<boolean>(false);

  const heroTouchRef = useRef<{ x: number; y: number } | null>(null);

  // Build up to 5 featured cards for the fanned deck slideshow (custom admin list or automatic fallback)
  const fanSlides = useMemo<GalleryImage[]>(
    () => resolveGallerySlideshow(gallery, gp, FAN_CARD_LIMIT).slides,
    [gallery, gp]
  );

  const safeFanIndex =
    fanSlides.length > 0 ? activeFanIndex % fanSlides.length : 0;

  const nextFanSlide = useCallback(() => {
    if (fanSlides.length <= 1) return;
    setActiveFanIndex((prev) => (prev + 1) % fanSlides.length);
  }, [fanSlides.length]);

  const prevFanSlide = useCallback(() => {
    if (fanSlides.length <= 1) return;
    setActiveFanIndex((prev) => (prev - 1 + fanSlides.length) % fanSlides.length);
  }, [fanSlides.length]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced || isHeroHovered || fanSlides.length <= 1 || lightbox !== null) {
      return;
    }
    const timer = window.setInterval(nextFanSlide, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isHeroHovered, fanSlides.length, lightbox, nextFanSlide, safeFanIndex]);

  const { categories, categoryCounts } = useMemo(() => {
    const seen = new Map<string, string>();
    const counts = new Map<string, number>();
    const albumOrder = (gp.albums || []).map((a) => a.trim().toLowerCase());

    gallery.forEach((item) => {
      const cleaned = (item.category || "").trim();
      if (!cleaned) return;
      const key = cleaned.toLowerCase();
      if (key === "all") return;
      if (!seen.has(key)) {
        seen.set(key, cleaned);
      }
      counts.set(key, (counts.get(key) || 0) + 1);
    });

    const ordered = Array.from(seen.values()).sort((a, b) => {
      const ia = albumOrder.indexOf(a.toLowerCase());
      const ib = albumOrder.indexOf(b.toLowerCase());
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return 0;
    });

    const countRecord: Record<string, number> = { All: gallery.length };
    ordered.forEach((cat) => {
      countRecord[cat] = counts.get(cat.toLowerCase()) || 0;
    });

    return {
      categories: ["All", ...ordered],
      categoryCounts: countRecord,
    };
  }, [gallery, gp.albums]);

  const activeCategory = categories.some(
    (c) => c.toLowerCase() === selectedCategory.toLowerCase()
  )
    ? selectedCategory
    : "All";

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return gallery;
    return gallery.filter(
      (img) => (img.category || "").trim().toLowerCase() === activeCategory.toLowerCase()
    );
  }, [gallery, activeCategory]);

  const handleLightboxPrev = () => {
    setLightbox((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.images.length) % prev.images.length,
      };
    });
  };

  const handleLightboxNext = () => {
    setLightbox((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index + 1) % prev.images.length,
      };
    });
  };

  const handleHeroTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    heroTouchRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleHeroTouchEnd = (e: React.TouchEvent) => {
    if (!heroTouchRef.current || fanSlides.length <= 1) {
      heroTouchRef.current = null;
      return;
    }
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - heroTouchRef.current.x;
    const dy = touch.clientY - heroTouchRef.current.y;
    heroTouchRef.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        nextFanSlide();
      } else {
        prevFanSlide();
      }
    }
  };

  const getWallColumnsClass = (count: number) => {
    if (count === 1) return "max-w-4xl mx-auto";
    if (count === 2) return "columns-1 sm:columns-2 gap-2 sm:gap-3";
    if (count <= 6) return "columns-2 md:columns-3 gap-2 sm:gap-3";
    return "columns-2 md:columns-3 xl:columns-4 gap-2 sm:gap-3";
  };

  const leftPillOffset = fanSlides.length >= 5 ? -2 : fanSlides.length >= 3 ? -1 : null;
  const rightPillOffset = fanSlides.length >= 4 ? 2 : fanSlides.length >= 2 ? 1 : null;

  return (
    <div className="flex min-h-screen flex-col bg-white text-secondary">
      <Header />

      <main className="flex-1 bg-white">
        {/* Editorial Centered Header + Fanned Photo Deck Slideshow */}
        <section
          aria-label="Gallery introduction and featured deck"
          className="bg-[#FAF9F6] border-b border-slate-200/70 pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-36 md:pb-20 overflow-x-hidden"
        >
          <div className="container mx-auto px-4 sm:px-6 md:px-10 text-center">
            {/* Editorial Headline (Poppins + Inter matching site typography) */}
            <div className="max-w-2xl mx-auto">
              <h1 className="font-poppins font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-secondary leading-[1.08]">
                {gp.hero.title}{" "}
                <span className="block text-primary-dark mt-0.5">
                  {gp.hero.highlightWord}
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-lg mx-auto mt-4">
                {gp.hero.description}
              </p>
            </div>

            {/* Interactive 5-Card Fanned Slideshow Deck */}
            {fanSlides.length > 0 && (
              <div
                onMouseEnter={() => setIsHeroHovered(true)}
                onMouseLeave={() => setIsHeroHovered(false)}
                onTouchStart={handleHeroTouchStart}
                onTouchEnd={handleHeroTouchEnd}
                className="relative mt-8 sm:mt-10 mx-auto h-[220px] sm:h-[290px] lg:h-[330px] flex items-center justify-center select-none"
              >
                {fanSlides.map((slide, idx) => {
                  const offset = getCircularOffset(idx, safeFanIndex, fanSlides.length);
                  const posClass = FAN_POSITION_CLASSES[offset] || FAN_POSITION_CLASSES[2];
                  const isCenter = offset === 0;
                  const showLeftTag = leftPillOffset !== null && offset === leftPillOffset;
                  const showRightTag = rightPillOffset !== null && offset === rightPillOffset;

                  return (
                    <button
                      key={slide.id || `${slide.src}-${idx}`}
                      type="button"
                      onClick={() => {
                        if (isCenter) {
                          setLightbox({
                            images: fanSlides,
                            index: idx,
                            autoPlay: false,
                          });
                        } else {
                          setActiveFanIndex(idx);
                        }
                      }}
                      aria-label={
                        isCenter
                          ? `Open ${slide.title} fullscreen`
                          : `Focus ${slide.title}`
                      }
                      className={`group absolute w-[138px] h-[184px] sm:w-[184px] sm:h-[246px] lg:w-[214px] lg:h-[286px] rounded-xl sm:rounded-2xl transition-[transform,opacity,box-shadow] duration-500 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${posClass}`}
                    >
                      <div className="w-full h-full rounded-xl sm:rounded-2xl overflow-hidden border-[3px] border-white bg-slate-200">
                        <img
                          src={slide.src}
                          alt={slide.title}
                          loading={isCenter ? "eager" : "lazy"}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          draggable={false}
                        />
                      </div>

                      {showLeftTag && (
                        <span
                          className={`pointer-events-none absolute -left-2 sm:-left-6 top-4 sm:top-6 px-2.5 sm:px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] sm:text-[11px] font-medium shadow-md whitespace-nowrap max-w-[110px] sm:max-w-[150px] truncate ${offset === -2 ? "rotate-12" : "rotate-6"
                            }`}
                        >
                          {slide.category}
                        </span>
                      )}

                      {showRightTag && (
                        <span
                          className={`pointer-events-none absolute -right-2 sm:-right-6 bottom-4 sm:bottom-6 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] sm:text-[11px] font-medium shadow-md whitespace-nowrap max-w-[110px] sm:max-w-[150px] truncate ${offset === 2 ? "-rotate-12" : "-rotate-6"
                            }`}
                        >
                          {slide.category}
                        </span>
                      )}
                    </button>
                  );
                })}

                {fanSlides.length > 1 && (
                  <div className="relative z-40 hidden md:flex items-center justify-between w-full max-w-3xl pointer-events-none px-2">
                    <button
                      type="button"
                      onClick={prevFanSlide}
                      aria-label="Previous highlight card"
                      className="pointer-events-auto h-9 w-9 rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-secondary shadow-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ChevronLeft className="w-4 h-4 stroke-[1.75]" />
                    </button>
                    <button
                      type="button"
                      onClick={nextFanSlide}
                      aria-label="Next highlight card"
                      className="pointer-events-auto h-9 w-9 rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-secondary shadow-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[1.75]" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Centered Dual CTA Row */}
            <div className="mt-7 sm:mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {filteredImages.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      images: filteredImages,
                      index: 0,
                      autoPlay: true,
                    })
                  }
                  className="h-11 px-6 rounded-full bg-[#0F172A] hover:bg-black text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Slideshow</span>
                </button>
              )}

              <a
                href="#gallery-grid"
                className="h-11 px-3 text-xs sm:text-sm font-medium text-secondary hover:text-primary-dark inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Explore Gallery</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.75]" />
              </a>
            </div>
          </div>
        </section>

        {/* White Album Filter Strip */}
        <section
          id="gallery-grid"
          aria-label="Filter gallery by album"
          className="scroll-mt-20 border-b border-slate-100 bg-white"
        >
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 py-3.5 flex items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Gallery albums"
              className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap flex-1 min-w-0"
            >
              {categories.map((category) => {
                const isSelected =
                  category.toLowerCase() === activeCategory.toLowerCase();
                const count = categoryCounts[category] ?? 0;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightbox(null);
                    }}
                    className={`shrink-0 h-8 sm:h-9 px-3.5 sm:px-4 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${isSelected
                      ? "bg-[#0F172A] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-secondary"
                      }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[11px] tabular-nums ${isSelected ? "text-white/70" : "text-slate-400"
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline text-xs text-slate-400 tabular-nums shrink-0">
              {filteredImages.length}{" "}
              {filteredImages.length === 1 ? "photo" : "photos"}
            </span>
          </div>
        </section>

        {/* White-Background Full-Color Masonry Grid */}
        <section className="w-full bg-white px-2 sm:px-4 md:px-6 lg:px-8 py-5 sm:py-8">
          <div className="max-w-[1600px] mx-auto">
            {filteredImages.length === 0 ? (
              <div className="py-24 text-center px-4">
                <p className="text-sm sm:text-base text-slate-500">
                  No photographs found in this album.
                </p>
              </div>
            ) : (
              <div className={getWallColumnsClass(filteredImages.length)}>
                {filteredImages.map((image, index) => {
                  const safeSrc = safeAssetUrl(image.src, { allowImageDataUrl: true });
                  if (!safeSrc) return null;

                  return (
                    <button
                      key={image.id || `${image.src}-${index}`}
                      type="button"
                      onClick={() =>
                        setLightbox({
                          images: filteredImages,
                          index,
                          autoPlay: false,
                        })
                      }
                      aria-label={`${image.title} — ${image.category}`}
                      className="group relative block w-full break-inside-avoid mb-2 sm:mb-3 overflow-hidden rounded-lg sm:rounded-xl bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      <img
                        src={safeSrc}
                        alt={image.title}
                        loading="lazy"
                        className="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />

                      <div className="hidden sm:flex pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pt-14 pb-3.5 px-4 items-end justify-between opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-emerald-300 truncate">
                            {image.category}
                          </p>
                          <h2 className="font-poppins font-medium text-sm text-white leading-snug line-clamp-2 mt-0.5">
                            {image.title}
                          </h2>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Fullscreen Swipe & Zoom Viewer */}
        <GalleryLightbox
          images={lightbox?.images || []}
          selectedIndex={lightbox ? lightbox.index : null}
          subtitle={gp.lightboxSubtitle}
          autoPlay={lightbox?.autoPlay}
          onClose={() => setLightbox(null)}
          onSelectIndex={(index) =>
            setLightbox((prev) => (prev ? { ...prev, index } : null))
          }
          onPrev={handleLightboxPrev}
          onNext={handleLightboxNext}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
