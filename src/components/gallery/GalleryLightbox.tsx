import React, { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { toast } from "sonner";
import { GalleryImage } from "@/data/gallery";
import { safeAssetUrl } from "@/lib/sanitize";

const SLIDESHOW_INTERVAL_MS = 4500;

interface GalleryLightboxProps {
  images: GalleryImage[];
  selectedIndex: number | null;
  subtitle: string;
  autoPlay?: boolean;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  images,
  selectedIndex,
  subtitle,
  autoPlay = false,
  onClose,
  onSelectIndex,
  onPrev,
  onNext,
}) => {
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const gestureRef = useRef<{
    startX: number;
    startY: number;
    lastDx: number;
    lastDy: number;
    startTime: number;
    axis: "none" | "horizontal" | "vertical";
    panStartX: number;
    panStartY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const [showChrome, setShowChrome] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const isOpen =
    selectedIndex !== null && selectedIndex >= 0 && selectedIndex < images.length;
  const currentImage = isOpen ? images[selectedIndex] : null;
  const safeCurrentSrc = currentImage
    ? safeAssetUrl(currentImage.src, { allowImageDataUrl: true })
    : "";

  // Reset zoom and drag state whenever the viewer opens or changes photo
  useEffect(() => {
    setIsZoomed(false);
    setPanOffset({ x: 0, y: 0 });
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(false);
  }, [selectedIndex, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setShowChrome(true);
      setIsPlaying(Boolean(autoPlay) && images.length > 1);
    } else {
      setIsPlaying(false);
    }
  }, [isOpen, autoPlay, images.length]);

  // Auto-advance slideshow timer with direct DOM progress bar update
  useEffect(() => {
    if (!isOpen || !isPlaying || images.length <= 1 || isZoomed || isDragging) {
      if (progressBarRef.current) {
        progressBarRef.current.style.width = "0%";
      }
      return;
    }

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / SLIDESHOW_INTERVAL_MS) * 100, 100);
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }
      if (elapsed >= SLIDESHOW_INTERVAL_MS) {
        onNext();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, isPlaying, selectedIndex, images.length, isZoomed, isDragging, onNext]);

  // Preload adjacent photos for instant swiping
  useEffect(() => {
    if (!isOpen || selectedIndex === null || images.length <= 1) return;
    const neighborIndices = [
      (selectedIndex + 1) % images.length,
      (selectedIndex - 1 + images.length) % images.length,
    ];
    neighborIndices.forEach((idx) => {
      const url = safeAssetUrl(images[idx]?.src, { allowImageDataUrl: true });
      if (url) {
        const preloader = new Image();
        preloader.src = url;
      }
    });
  }, [isOpen, selectedIndex, images]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIsPlaying(false);
        onPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setIsPlaying(false);
        onNext();
      } else if (e.key === "Home") {
        e.preventDefault();
        setIsPlaying(false);
        onSelectIndex(0);
      } else if (e.key === "End" && images.length > 0) {
        e.preventDefault();
        setIsPlaying(false);
        onSelectIndex(images.length - 1);
      } else if (e.key === " " && images.length > 1) {
        const target = e.target as HTMLElement | null;
        if (target?.tagName === "BUTTON" || target?.tagName === "A") return;
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, images.length, onNext, onPrev, onSelectIndex]);

  // Keep active thumbnail centered in the filmstrip
  useEffect(() => {
    if (!isOpen || selectedIndex === null) return;
    const activeThumb = thumbRefs.current[selectedIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [isOpen, selectedIndex]);

  const toggleZoom = () => {
    setIsZoomed((prev) => {
      const next = !prev;
      if (next) {
        setIsPlaying(false);
      } else {
        setPanOffset({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const handleShare = async () => {
    if (!currentImage) return;
    try {
      if (navigator.share) {
        await navigator.share({
          title: currentImage.title,
          text: `${currentImage.title} — ${currentImage.category}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Gallery link copied to clipboard");
      }
    } catch {
      // User dismissed share dialog or clipboard unavailable
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    gestureRef.current = {
      startX: t.clientX,
      startY: t.clientY,
      lastDx: 0,
      lastDy: 0,
      startTime: performance.now(),
      axis: "none",
      panStartX: panOffset.x,
      panStartY: panOffset.y,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const g = gestureRef.current;
    if (!g || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - g.startX;
    const dy = t.clientY - g.startY;
    g.lastDx = dx;
    g.lastDy = dy;

    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      g.moved = true;
    }

    if (isZoomed) {
      const limit = 160;
      setPanOffset({
        x: Math.max(-limit, Math.min(limit, g.panStartX + dx)),
        y: Math.max(-limit, Math.min(limit, g.panStartY + dy)),
      });
      return;
    }

    if (g.axis === "none" && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      g.axis = Math.abs(dx) >= Math.abs(dy) ? "horizontal" : "vertical";
    }

    if (g.axis === "horizontal" && images.length > 1) {
      setDragOffset({ x: dx, y: 0 });
    } else if (g.axis === "vertical") {
      setDragOffset({ x: 0, y: dy });
    }
  };

  const handleTouchEnd = () => {
    const g = gestureRef.current;
    gestureRef.current = null;
    setIsDragging(false);

    if (!g) return;
    if (g.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 250);
    }

    if (isZoomed) return;

    const elapsed = performance.now() - g.startTime;

    if (g.axis === "horizontal" && images.length > 1) {
      if (Math.abs(g.lastDx) > 52 || (Math.abs(g.lastDx) > 24 && elapsed < 220)) {
        setIsPlaying(false);
        if (g.lastDx < 0) {
          onNext();
        } else {
          onPrev();
        }
      }
      setDragOffset({ x: 0, y: 0 });
      return;
    }

    if (g.axis === "vertical") {
      if (Math.abs(g.lastDy) > 95 || (Math.abs(g.lastDy) > 45 && elapsed < 220)) {
        setDragOffset({ x: 0, y: 0 });
        onClose();
        return;
      }
      setDragOffset({ x: 0, y: 0 });
    }
  };

  const verticalProgress = Math.min(Math.abs(dragOffset.y) / 280, 1);
  const backdropOpacity = isZoomed ? 0.98 : Math.max(0.45, 0.96 - verticalProgress * 0.5);
  const stageScale = isZoomed ? 2 : 1 - verticalProgress * 0.08;
  const stageTranslateX = isZoomed ? panOffset.x : dragOffset.x;
  const stageTranslateY = isZoomed ? panOffset.y : dragOffset.y;

  const downloadFilename = currentImage
    ? `${currentImage.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "photo"}.jpg`
    : "photo.jpg";

  return (
    <DialogPrimitive.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className="fixed inset-0 z-50 bg-black transition-opacity duration-200"
          style={{ opacity: backdropOpacity }}
        />

        <DialogPrimitive.Content
          aria-describedby="gallery-lightbox-desc"
          className="fixed inset-0 z-50 w-full h-[100dvh] text-white outline-none overflow-hidden select-none"
        >
          {currentImage && (
            <>
              {/* Slideshow Progress Hairline */}
              {isPlaying && (
                <div className="absolute top-0 inset-x-0 z-30 h-[2px] bg-white/10">
                  <div
                    ref={progressBarRef}
                    className="h-full bg-emerald-400"
                    style={{ width: "0%" }}
                  />
                </div>
              )}

              {/* Top Translucent HUD Bar */}
              <header
                onClick={(e) => e.stopPropagation()}
                className={`absolute top-0 inset-x-0 z-20 bg-gradient-to-b from-black/85 via-black/45 to-transparent px-4 sm:px-6 pt-4 pb-10 flex items-center justify-between gap-3 transition-opacity duration-200 ${
                  showChrome ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-xs sm:text-sm font-medium text-emerald-300 truncate">
                    {currentImage.category}
                  </span>
                  {selectedIndex !== null && (
                    <>
                      <span className="text-white/30" aria-hidden="true">
                        &middot;
                      </span>
                      <span className="text-xs font-mono text-white/75 tabular-nums shrink-0">
                        {selectedIndex + 1} / {images.length}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                      className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 stroke-[1.75]" />
                      ) : (
                        <Play className="w-4 h-4 stroke-[1.75] translate-x-[1px]" />
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={toggleZoom}
                    aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                    className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    {isZoomed ? (
                      <ZoomOut className="w-4 h-4 stroke-[1.75]" />
                    ) : (
                      <ZoomIn className="w-4 h-4 stroke-[1.75]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share photo"
                    className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <Share2 className="w-4 h-4 stroke-[1.75]" />
                  </button>

                  {safeCurrentSrc && (
                    <a
                      href={safeCurrentSrc}
                      download={downloadFilename}
                      aria-label="Download photo"
                      className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <Download className="w-4 h-4 stroke-[1.75]" />
                    </a>
                  )}

                  <DialogPrimitive.Close asChild>
                    <button
                      type="button"
                      aria-label="Close photo viewer"
                      className="h-10 w-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <X className="w-5 h-5 stroke-[1.75]" />
                    </button>
                  </DialogPrimitive.Close>
                </div>
              </header>

              {/* Center Interactive Photo Stage */}
              <div
                className="relative w-full h-full flex items-center justify-center px-2 sm:px-14 py-14 sm:py-16 touch-none"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onClick={() => {
                  if (suppressClickRef.current) return;
                  setShowChrome((prev) => !prev);
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  toggleZoom();
                }}
              >
                {images.length > 1 && !isZoomed && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPlaying(false);
                      onPrev();
                    }}
                    aria-label="Previous photo"
                    className={`hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 text-white items-center justify-center transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      showChrome ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <ChevronLeft className="w-5 h-5 stroke-[1.75]" />
                  </button>
                )}

                <div
                  className={`flex items-center justify-center max-w-full max-h-full ${
                    isDragging ? "transition-none" : "transition-transform duration-200 ease-out"
                  }`}
                  style={{
                    transform: `translate3d(${stageTranslateX}px, ${stageTranslateY}px, 0) scale(${stageScale})`,
                  }}
                >
                  {safeCurrentSrc ? (
                    <img
                      src={safeCurrentSrc}
                      alt={currentImage.title}
                      className={`max-h-[82dvh] max-w-full w-auto h-auto object-contain rounded-sm ${
                        isZoomed ? "cursor-grab" : "cursor-zoom-in"
                      }`}
                      draggable={false}
                    />
                  ) : (
                    <div className="text-sm text-white/50">Photo unavailable</div>
                  )}
                </div>

                {images.length > 1 && !isZoomed && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPlaying(false);
                      onNext();
                    }}
                    aria-label="Next photo"
                    className={`hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 text-white items-center justify-center transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      showChrome ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <ChevronRight className="w-5 h-5 stroke-[1.75]" />
                  </button>
                )}
              </div>

              {/* Bottom Translucent Caption & Filmstrip */}
              <footer
                onClick={(e) => e.stopPropagation()}
                className={`absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 sm:px-6 pt-12 pb-4 sm:pb-5 transition-opacity duration-200 ${
                  showChrome ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="max-w-5xl mx-auto space-y-3">
                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <DialogPrimitive.Title className="font-poppins font-medium text-base sm:text-lg text-white leading-snug">
                        {currentImage.title}
                      </DialogPrimitive.Title>
                      <DialogPrimitive.Description
                        id="gallery-lightbox-desc"
                        className="text-xs text-white/65 mt-0.5 truncate"
                      >
                        {subtitle}
                      </DialogPrimitive.Description>
                    </div>

                    {images.length > 1 && (
                      <div className="flex sm:hidden items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            onPrev();
                          }}
                          aria-label="Previous photo"
                          className="h-10 w-10 rounded-full bg-white/15 active:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-colors"
                        >
                          <ChevronLeft className="w-5 h-5 stroke-[1.75]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            onNext();
                          }}
                          aria-label="Next photo"
                          className="h-10 w-10 rounded-full bg-white/15 active:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-colors"
                        >
                          <ChevronRight className="w-5 h-5 stroke-[1.75]" />
                        </button>
                      </div>
                    )}
                  </div>

                  {images.length > 1 && (
                    <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pt-0.5">
                      {images.map((img, idx) => {
                        const thumbSrc = safeAssetUrl(img.src, { allowImageDataUrl: true });
                        const isActive = idx === selectedIndex;
                        return (
                          <button
                            key={img.id || `${img.src}-${idx}`}
                            ref={(el) => {
                              thumbRefs.current[idx] = el;
                            }}
                            type="button"
                            onClick={() => {
                              setIsPlaying(false);
                              onSelectIndex(idx);
                            }}
                            aria-label={`View photo ${idx + 1}: ${img.title}`}
                            aria-current={isActive ? "true" : undefined}
                            className={`relative h-11 w-14 sm:h-12 sm:w-16 rounded-md overflow-hidden shrink-0 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                              isActive
                                ? "ring-2 ring-white opacity-100"
                                : "opacity-45 hover:opacity-85"
                            }`}
                          >
                            {thumbSrc && (
                              <img
                                src={thumbSrc}
                                alt=""
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </footer>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
