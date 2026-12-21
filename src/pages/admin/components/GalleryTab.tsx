import React, { useMemo, useState } from "react";
import { useCMS } from "@/context/CMSContext";
import {
  GalleryImage,
  GallerySlideshowItem,
  MAX_GALLERY_SLIDESHOW_PHOTOS,
  resolveGallerySlideshow,
} from "@/data/gallery";
import { safeAssetUrl } from "@/lib/sanitize";
import {
  Plus,
  Trash2,
  Edit2,
  Check,
  FolderPlus,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Star,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_CARD_CLS,
  ADMIN_INPUT_CLS,
  ADMIN_SELECT_CLS,
} from "./adminStyles";
import {
  AdminConfirmDialog,
  AdminImageUploadField,
  AdminPageHeader,
} from "./AdminUI";

const SIZE_LABELS: Record<string, string> = {
  small: "Regular size",
  medium: "Medium size",
  large: "Large highlight",
};

export const GalleryTab: React.FC = () => {
  const {
    gallery,
    programs,
    siteContent,
    updateSiteContent,
    addGalleryImage,
    updateGalleryImage,
    deleteGalleryImage,
  } = useCMS();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ index: number; title: string } | null>(null);

  const [isAddingFilterCategory, setIsAddingFilterCategory] = useState(false);
  const [newFilterCategory, setNewFilterCategory] = useState("");

  const [isAddingModalCategory, setIsAddingModalCategory] = useState(false);
  const [newModalCategory, setNewModalCategory] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("SUGYAN");
  const [src, setSrc] = useState("");
  const [size, setSize] = useState<"small" | "medium" | "large">("medium");

  // Header slideshow custom slide modal state
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);
  const [editingSlideIdx, setEditingSlideIdx] = useState<number | null>(null);
  const [slideTitle, setSlideTitle] = useState("");
  const [slideCategory, setSlideCategory] = useState("SUGYAN");
  const [slideSrc, setSlideSrc] = useState("");

  const albumCategories = useMemo(() => {
    const seen = new Map<string, string>();
    const addName = (raw?: string | null) => {
      const cleaned = (raw || "").trim();
      if (!cleaned) return;
      const key = cleaned.toLowerCase();
      if (key === "all") return;
      if (!seen.has(key)) {
        seen.set(key, cleaned);
      }
    };

    (siteContent.galleryPage.albums || []).forEach(addName);
    (programs || []).forEach((p) => addName(p.title));
    (siteContent.programsPage.secondaryPrograms || []).forEach((p) => addName(p.title));
    gallery.forEach((img) => addName(img.category));

    return Array.from(seen.values());
  }, [
    siteContent.galleryPage.albums,
    siteContent.programsPage.secondaryPrograms,
    programs,
    gallery,
  ]);

  const categories = useMemo(() => ["All", ...albumCategories], [albumCategories]);

  const { slides: headerSlides, isCustom: isCustomSlideshow } = useMemo(
    () =>
      resolveGallerySlideshow(
        gallery,
        siteContent.galleryPage,
        MAX_GALLERY_SLIDESHOW_PHOTOS
      ),
    [gallery, siteContent.galleryPage]
  );

  const persistSlideshow = async (nextSlides: GallerySlideshowItem[]) => {
    return updateSiteContent({
      ...siteContent,
      galleryPage: {
        ...siteContent.galleryPage,
        slideshowPhotos: nextSlides.slice(0, MAX_GALLERY_SLIDESHOW_PHOTOS),
      },
    });
  };

  const isInCustomOrAutoSlideshow = (img: GalleryImage) => {
    const safeImgSrc = safeAssetUrl(img.src, { allowImageDataUrl: true });
    return headerSlides.some(
      (s) =>
        (img.id && s.galleryId === img.id) ||
        (safeImgSrc && safeAssetUrl(s.src, { allowImageDataUrl: true }) === safeImgSrc)
    );
  };

  const handleTogglePhotoInSlideshow = async (img: GalleryImage) => {
    const safeImgSrc = safeAssetUrl(img.src, { allowImageDataUrl: true });
    if (!safeImgSrc) return;

    if (!isCustomSlideshow) {
      const next: GallerySlideshowItem[] = [
        {
          id: img.id ? `slide-${img.id}` : `slide-${Date.now()}`,
          src: img.src,
          title: img.title,
          category: img.category,
          ...(img.id ? { galleryId: img.id } : {}),
        },
      ];
      const ok = await persistSlideshow(next);
      if (ok) {
        toast.success(`Custom slideshow started with "${img.title}" (1/${MAX_GALLERY_SLIDESHOW_PHOTOS})`);
      }
      return;
    }

    const existsIdx = headerSlides.findIndex(
      (s) =>
        (img.id && s.galleryId === img.id) ||
        safeAssetUrl(s.src, { allowImageDataUrl: true }) === safeImgSrc
    );

    if (existsIdx !== -1) {
      const next = headerSlides.filter((_, i) => i !== existsIdx);
      const ok = await persistSlideshow(next);
      if (ok) {
        toast.success(
          next.length === 0
            ? "Switched slideshow back to automatic highlights"
            : `Removed "${img.title}" from header slideshow`
        );
      }
      return;
    }

    if (headerSlides.length >= MAX_GALLERY_SLIDESHOW_PHOTOS) {
      toast.info(`Header slideshow supports up to ${MAX_GALLERY_SLIDESHOW_PHOTOS} photos. Remove one above first.`);
      return;
    }

    const next: GallerySlideshowItem[] = [
      ...headerSlides,
      {
        id: img.id ? `slide-${img.id}` : `slide-${Date.now()}`,
        src: img.src,
        title: img.title,
        category: img.category,
        ...(img.id ? { galleryId: img.id } : {}),
      },
    ];
    const ok = await persistSlideshow(next);
    if (ok) {
      toast.success(`Added "${img.title}" to header slideshow`);
    }
  };

  const handleMoveSlide = async (idx: number, direction: -1 | 1) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= headerSlides.length) return;
    const next = [...headerSlides];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    await persistSlideshow(next);
  };

  const handleRemoveSlide = async (idx: number) => {
    const next = headerSlides.filter((_, i) => i !== idx);
    const ok = await persistSlideshow(next);
    if (ok) {
      toast.success(
        next.length === 0
          ? "Switched slideshow back to automatic highlights"
          : "Removed slide from header slideshow"
      );
    }
  };

  const handleResetSlideshow = async () => {
    const ok = await persistSlideshow([]);
    if (ok) {
      toast.success("Header slideshow reset to automatic highlights");
    }
  };

  const handleOpenAddSlideModal = () => {
    if (isCustomSlideshow && headerSlides.length >= MAX_GALLERY_SLIDESHOW_PHOTOS) {
      toast.info(`Header slideshow already has ${MAX_GALLERY_SLIDESHOW_PHOTOS} photos. Remove or edit one first.`);
      return;
    }
    setEditingSlideIdx(null);
    setSlideTitle("");
    setSlideCategory(albumCategories[0] || "SUGYAN");
    setSlideSrc("");
    setIsSlideModalOpen(true);
  };

  const handleOpenEditSlideModal = (slide: GallerySlideshowItem, idx: number) => {
    setEditingSlideIdx(idx);
    setSlideTitle(slide.title);
    setSlideCategory(slide.category || albumCategories[0] || "SUGYAN");
    setSlideSrc(slide.src);
    setIsSlideModalOpen(true);
  };

  const handleSaveCustomSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slideSrc.trim() || !slideTitle.trim()) {
      toast.error("Please add a slide photo and caption");
      return;
    }

    const cleanSlide: GallerySlideshowItem = {
      id:
        editingSlideIdx !== null && headerSlides[editingSlideIdx]?.id
          ? headerSlides[editingSlideIdx].id
          : `slide-custom-${Date.now()}`,
      src: slideSrc.trim(),
      title: slideTitle.trim(),
      category: slideCategory.trim() || "Featured",
    };

    const baseList = isCustomSlideshow ? [...headerSlides] : [];
    const next =
      editingSlideIdx !== null
        ? headerSlides.map((item, i) => (i === editingSlideIdx ? cleanSlide : item))
        : [...baseList, cleanSlide];

    const ok = await persistSlideshow(next);
    if (ok) {
      toast.success(
        editingSlideIdx !== null
          ? "Slideshow photo updated"
          : !isCustomSlideshow
          ? `Started custom slideshow with "${cleanSlide.title}" (1/${MAX_GALLERY_SLIDESHOW_PHOTOS})`
          : "Added photo to header slideshow"
      );
      setIsSlideModalOpen(false);
    }
  };

  const getCategoryCount = (cat: string) => {
    if (cat === "All") return gallery.length;
    const lower = cat.toLowerCase();
    return gallery.filter((img) => (img.category || "").toLowerCase() === lower).length;
  };

  const handleCreateCategory = async (rawName: string, selectInModal: boolean) => {
    const cleaned = rawName.trim();
    if (!cleaned) {
      toast.error("Please enter a category name");
      return;
    }

    const existing = albumCategories.find(
      (c) => c.toLowerCase() === cleaned.toLowerCase()
    );

    if (existing) {
      if (selectInModal) {
        setCategory(existing);
        setIsAddingModalCategory(false);
        setNewModalCategory("");
      } else {
        setSelectedCategory(existing);
        setIsAddingFilterCategory(false);
        setNewFilterCategory("");
      }
      toast.info(`"${existing}" already exists and has been selected`);
      return;
    }

    const nextAlbums = [...(siteContent.galleryPage.albums || []), cleaned];
    await updateSiteContent({
      ...siteContent,
      galleryPage: {
        ...siteContent.galleryPage,
        albums: nextAlbums,
      },
    });

    if (selectInModal) {
      setCategory(cleaned);
      setIsAddingModalCategory(false);
      setNewModalCategory("");
    } else {
      setSelectedCategory(cleaned);
      setIsAddingFilterCategory(false);
      setNewFilterCategory("");
    }
    toast.success(`Category "${cleaned}" added`);
  };

  const isSavedCustomEmptyAlbum = (cat: string) => {
    if (cat === "All" || getCategoryCount(cat) > 0) return false;
    const lower = cat.toLowerCase();
    const isProgram =
      (programs || []).some((p) => p.title.trim().toLowerCase() === lower) ||
      (siteContent.programsPage.secondaryPrograms || []).some(
        (p) => p.title.trim().toLowerCase() === lower
      );
    if (isProgram) return false;
    return (siteContent.galleryPage.albums || []).some(
      (a) => a.trim().toLowerCase() === lower
    );
  };

  const handleRemoveEmptyCategory = async (cat: string) => {
    const lower = cat.toLowerCase();
    const nextAlbums = (siteContent.galleryPage.albums || []).filter(
      (a) => a.trim().toLowerCase() !== lower
    );
    await updateSiteContent({
      ...siteContent,
      galleryPage: {
        ...siteContent.galleryPage,
        albums: nextAlbums,
      },
    });
    setSelectedCategory("All");
    toast.success(`Removed empty category "${cat}"`);
  };

  const filteredGallery = gallery
    .map((img, index) => ({ img, originalIndex: index }))
    .filter(({ img }) => {
      if (selectedCategory === "All") return true;
      return (img.category || "").toLowerCase() === selectedCategory.toLowerCase();
    });

  const handleOpenAddModal = () => {
    setEditingIndex(null);
    setTitle("");
    const defaultCat =
      selectedCategory !== "All"
        ? selectedCategory
        : albumCategories[0] || "SUGYAN";
    setCategory(defaultCat);
    setIsAddingModalCategory(false);
    setNewModalCategory("");
    setSrc("");
    setSize("medium");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (img: GalleryImage, originalIndex: number) => {
    setEditingIndex(originalIndex);
    setTitle(img.title);
    const matched = albumCategories.find(
      (c) => c.toLowerCase() === (img.category || "").trim().toLowerCase()
    );
    setCategory(matched || img.category || albumCategories[0] || "SUGYAN");
    setIsAddingModalCategory(false);
    setNewModalCategory("");
    setSrc(img.src);
    setSize(img.size || "medium");
    setIsModalOpen(true);
  };

  const handleSaveImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!src.trim() || !title.trim()) {
      toast.error("Please add a photo and a short title");
      return;
    }

    const ok =
      editingIndex !== null
        ? await updateGalleryImage(editingIndex, {
            title: title.trim(),
            category,
            src: src.trim(),
            size,
          })
        : await addGalleryImage({
            title: title.trim(),
            category,
            src: src.trim(),
            size,
          });
    if (ok) {
      if (editingIndex !== null && isCustomSlideshow) {
        const editedItem = gallery[editingIndex];
        const linkedSlideExists = headerSlides.some(
          (s) => editedItem?.id && s.galleryId === editedItem.id
        );
        if (linkedSlideExists && editedItem?.id) {
          await persistSlideshow(
            headerSlides.map((s) =>
              s.galleryId === editedItem.id
                ? { ...s, title: title.trim(), category, src: src.trim() }
                : s
            )
          );
        }
      }
      setIsModalOpen(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const target = gallery[deleteTarget.index];
    const ok = await deleteGalleryImage(deleteTarget.index);
    if (ok && isCustomSlideshow && target) {
      const targetSafeSrc = safeAssetUrl(target.src, { allowImageDataUrl: true });
      const nextSlides = headerSlides.filter(
        (s) =>
          !(target.id && s.galleryId === target.id) &&
          !(targetSafeSrc && safeAssetUrl(s.src, { allowImageDataUrl: true }) === targetSafeSrc)
      );
      if (nextSlides.length !== headerSlides.length) {
        await persistSlideshow(nextSlides);
      }
    }
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Photo Gallery"
        countLabel={`${gallery.length} photos`}
        description="Add photos from your health camps, classrooms, and community activities"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsAddingFilterCategory((v) => !v)}
              className={ADMIN_BTN_SECONDARY}
            >
              <FolderPlus className="w-4 h-4 text-primary stroke-[2]" />
              <span>New Category</span>
            </Button>
            <Button onClick={handleOpenAddModal} className={ADMIN_BTN_PRIMARY}>
              <Plus className="w-4 h-4 stroke-[2]" />
              <span>Add Photo</span>
            </Button>
          </div>
        }
      />

      {/* Gallery Header Slideshow Manager */}
      <div className={`${ADMIN_CARD_CLS} p-4 sm:p-5 space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <Layers className="w-4 h-4 text-primary stroke-[1.8]" />
              <h3 className="text-sm sm:text-base font-poppins font-semibold text-secondary">
                Gallery Header Slideshow
              </h3>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                  isCustomSlideshow
                    ? "bg-emerald-50 text-primary-dark border-emerald-200"
                    : "bg-slate-100 text-slate-600 border-slate-200"
                }`}
              >
                {isCustomSlideshow
                  ? `Custom (${headerSlides.length}/${MAX_GALLERY_SLIDESHOW_PHOTOS})`
                  : `Auto (${headerSlides.length}/${MAX_GALLERY_SLIDESHOW_PHOTOS})`}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Up to {MAX_GALLERY_SLIDESHOW_PHOTOS} photos shown in the fanned slideshow at the top of the Gallery page. Star photos below or upload custom slides.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {isCustomSlideshow && (
              <Button
                type="button"
                variant="outline"
                onClick={handleResetSlideshow}
                className={ADMIN_BTN_SECONDARY}
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-500 stroke-[1.8]" />
                <span>Reset to Auto</span>
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              onClick={handleOpenAddSlideModal}
              className={ADMIN_BTN_SECONDARY}
            >
              <Plus className="w-4 h-4 text-primary stroke-[2]" />
              <span>Upload Slide</span>
            </Button>
          </div>
        </div>

        {headerSlides.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {headerSlides.map((slide, idx) => (
              <div
                key={slide.id || `${slide.src}-${idx}`}
                className="rounded-xl border border-slate-200/90 bg-slate-50/50 overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={slide.src}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-secondary/90 text-white">
                    {idx === 0 ? "#1 Center" : `#${idx + 1}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSlide(idx)}
                    aria-label={`Remove ${slide.title} from slideshow`}
                    title="Remove from slideshow"
                    className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/95 hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 flex items-center justify-center transition-colors"
                  >
                    <X className="w-3.5 h-3.5 stroke-[2]" />
                  </button>
                </div>

                <div className="p-2.5 space-y-2">
                  <div>
                    <p className="text-xs font-medium text-secondary truncate">
                      {slide.title}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{slide.category}</p>
                  </div>

                  <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-200/70">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveSlide(idx, -1)}
                        aria-label="Move slide left"
                        className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-35 flex items-center justify-center text-slate-600"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === headerSlides.length - 1}
                        onClick={() => handleMoveSlide(idx, 1)}
                        aria-label="Move slide right"
                        className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-35 flex items-center justify-center text-slate-600"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenEditSlideModal(slide, idx)}
                      aria-label={`Edit slide ${slide.title}`}
                      className="h-7 px-2 rounded-lg border border-slate-200 bg-white hover:border-primary/40 text-[11px] font-medium text-secondary"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <p className="text-xs sm:text-sm text-slate-500">
              No slideshow photos yet. Upload a slide or add photos to the gallery below.
            </p>
          </div>
        )}
      </div>

      {/* Inline Category Adder */}
      {isAddingFilterCategory && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCreateCategory(newFilterCategory, false);
          }}
          className="bg-white border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-end gap-3 shadow-sm"
        >
          <div className="flex-1">
            <Label className="text-sm font-medium text-secondary block mb-1.5">
              New Photo Category / Album Name
            </Label>
            <Input
              autoFocus
              value={newFilterCategory}
              onChange={(e) => setNewFilterCategory(e.target.value)}
              placeholder="e.g. Health Camp, Winter Relief, Annual Day"
              className={ADMIN_INPUT_CLS}
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsAddingFilterCategory(false);
                setNewFilterCategory("");
              }}
              className={ADMIN_BTN_SECONDARY}
            >
              Cancel
            </Button>
            <Button type="submit" className={ADMIN_BTN_PRIMARY}>
              <Plus className="w-4 h-4 stroke-[2]" />
              <span>Add Category</span>
            </Button>
          </div>
        </form>
      )}

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const count = getCategoryCount(cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${
                selectedCategory === cat
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-slate-600 hover:text-primary-dark hover:border-primary/40 border border-slate-200"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full ${
                  selectedCategory === cat
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredGallery.map(({ img, originalIndex }) => {
          const inSlideshow = isInCustomOrAutoSlideshow(img);
          const showActiveSlideshowBadge = isCustomSlideshow && inSlideshow;

          return (
            <div
              key={`${img.src}-${originalIndex}`}
              className={`${ADMIN_CARD_CLS} hover:border-primary/40 transition-colors overflow-hidden flex flex-col justify-between`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-secondary border border-slate-200/80">
                  {img.category}
                </span>

                <button
                  type="button"
                  onClick={() => handleTogglePhotoInSlideshow(img)}
                  title={
                    showActiveSlideshowBadge
                      ? "Remove from header slideshow"
                      : "Use in header slideshow"
                  }
                  className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 border transition-colors ${
                    showActiveSlideshowBadge
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-white/95 text-slate-700 border-slate-200/80 hover:border-primary/50 hover:text-primary-dark"
                  }`}
                >
                  <Star
                    className={`w-3 h-3 ${
                      showActiveSlideshowBadge ? "fill-white" : ""
                    }`}
                  />
                  <span>{showActiveSlideshowBadge ? "In Slideshow" : "Slideshow"}</span>
                </button>
              </div>

              <div className="p-4 space-y-3">
                <h4 className="text-sm font-semibold text-secondary truncate">{img.title}</h4>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {SIZE_LABELS[img.size || "medium"] || "Medium size"}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleOpenEditModal(img, originalIndex)}
                      className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-xs font-medium text-secondary normal-case tracking-normal shadow-none gap-1"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                      <span>Edit</span>
                    </Button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget({ index: originalIndex, title: img.title })}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                      title="Remove photo"
                      aria-label={`Remove ${img.title}`}
                    >
                      <Trash2 className="w-4 h-4 stroke-[1.7]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredGallery.length === 0 && (
        <div className="text-center py-12 border border-dashed border-slate-300 rounded-2xl bg-white p-6 space-y-3">
          <p className="text-sm font-medium text-secondary">
            No photos in "{selectedCategory}" yet
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button onClick={handleOpenAddModal} className={ADMIN_BTN_PRIMARY}>
              <Plus className="w-4 h-4 stroke-[2]" />
              <span>Add Photo Here</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setSelectedCategory("All")}
              className={ADMIN_BTN_SECONDARY}
            >
              Show All Photos
            </Button>
            {isSavedCustomEmptyAlbum(selectedCategory) && (
              <Button
                type="button"
                variant="outline"
                onClick={() => handleRemoveEmptyCategory(selectedCategory)}
                className="h-10 px-4 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs sm:text-sm font-medium normal-case tracking-normal shadow-none gap-1.5"
              >
                <X className="w-4 h-4 stroke-[2]" />
                <span>Remove Empty Category</span>
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Photo Add / Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingIndex !== null ? "Edit Photo" : "Add Photo to Gallery"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveImage} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Photo Title / Caption <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Free Eye Camp at Gopiballavpur"
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <Label className="text-sm font-medium text-secondary">
                    Program Album
                  </Label>
                  <button
                    type="button"
                    onClick={() => setIsAddingModalCategory((v) => !v)}
                    className="text-xs font-medium text-primary-dark hover:underline inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAddingModalCategory ? "Close" : "New category"}</span>
                  </button>
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={ADMIN_SELECT_CLS}
                >
                  {albumCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {isAddingModalCategory && (
                  <div className="mt-2 flex items-center gap-2">
                    <Input
                      value={newModalCategory}
                      onChange={(e) => setNewModalCategory(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleCreateCategory(newModalCategory, true);
                        }
                      }}
                      placeholder="New category name"
                      className="h-9 rounded-lg border-slate-200 text-xs sm:text-sm"
                    />
                    <Button
                      type="button"
                      onClick={() => handleCreateCategory(newModalCategory, true)}
                      className="h-9 px-3 rounded-lg bg-primary hover:bg-primary-dark text-white text-xs font-semibold shrink-0"
                    >
                      Add
                    </Button>
                  </div>
                )}
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Display Size on Page
                </Label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value as "small" | "medium" | "large")}
                  className={ADMIN_SELECT_CLS}
                >
                  <option value="small">Regular size</option>
                  <option value="medium">Medium size</option>
                  <option value="large">Large highlight</option>
                </select>
              </div>
            </div>

            <AdminImageUploadField label="Choose Photo" value={src} onChange={setSrc} required />

            <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                className={ADMIN_BTN_SECONDARY}
              >
                Cancel
              </Button>
              <Button type="submit" className={ADMIN_BTN_PRIMARY}>
                <Check className="w-4 h-4 stroke-[2]" />
                <span>{editingIndex !== null ? "Save Changes" : "Add Photo"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Header Slideshow Add / Edit Modal */}
      <Dialog open={isSlideModalOpen} onOpenChange={setIsSlideModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingSlideIdx !== null
                ? "Edit Header Slideshow Photo"
                : "Add Header Slideshow Photo"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveCustomSlide} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Slide Caption <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={slideTitle}
                onChange={(e) => setSlideTitle(e.target.value)}
                placeholder="e.g. Community Learning Session"
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Album Tag Label
              </Label>
              <select
                value={slideCategory}
                onChange={(e) => setSlideCategory(e.target.value)}
                className={ADMIN_SELECT_CLS}
              >
                {albumCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                {!albumCategories.includes("Featured") && (
                  <option value="Featured">Featured</option>
                )}
                {slideCategory &&
                  slideCategory !== "Featured" &&
                  !albumCategories.includes(slideCategory) && (
                    <option value={slideCategory}>{slideCategory}</option>
                  )}
              </select>
            </div>

            <AdminImageUploadField
              label="Slideshow Photo"
              value={slideSrc}
              onChange={setSlideSrc}
              required
            />

            <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsSlideModalOpen(false)}
                className={ADMIN_BTN_SECONDARY}
              >
                Cancel
              </Button>
              <Button type="submit" className={ADMIN_BTN_PRIMARY}>
                <Check className="w-4 h-4 stroke-[2]" />
                <span>{editingSlideIdx !== null ? "Save Slide" : "Add to Slideshow"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Remove This Photo?"
        description={
          <p>
            Are you sure you want to remove <strong>"{deleteTarget?.title}"</strong> from the gallery?
          </p>
        }
        confirmLabel="Remove Photo"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
