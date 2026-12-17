import React, { useMemo, useState } from "react";
import { useCMS } from "@/context/CMSContext";
import { GalleryImage } from "@/data/gallery";
import { Plus, Trash2, Edit2, Check, FolderPlus, X } from "lucide-react";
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

    if (editingIndex !== null) {
      await updateGalleryImage(editingIndex, {
        title: title.trim(),
        category,
        src: src.trim(),
        size,
      });
    } else {
      await addGalleryImage({
        title: title.trim(),
        category,
        src: src.trim(),
        size,
      });
    }
    setIsModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteGalleryImage(deleteTarget.index);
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
        {filteredGallery.map(({ img, originalIndex }) => (
          <div
            key={`${img.src}-${originalIndex}`}
            className={`${ADMIN_CARD_CLS} hover:border-primary/40 transition-colors overflow-hidden flex flex-col justify-between`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-secondary border border-slate-200/80">
                {img.category}
              </span>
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
        ))}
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
