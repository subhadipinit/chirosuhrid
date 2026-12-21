import React, { useState, useEffect } from "react";
import { useCMS, defaultHomepageHero, HomepageHero } from "@/context/CMSContext";
import {
  Save,
  Check,
  RotateCcw,
  Eye,
  Image as ImageIcon,
  Type,
  MousePointerClick,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_CARD_CLS,
  ADMIN_INPUT_CLS,
  ADMIN_TEXTAREA_CLS,
} from "./adminStyles";
import {
  AdminConfirmDialog,
  AdminImageUploadField,
  AdminPageHeader,
  AdminPageLinkSelect,
} from "./AdminUI";

const PRESET_PHOTOS = [
  {
    name: "Rural Child (Default)",
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
  },
  {
    name: "Volunteer Teaching",
    url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop",
  },
  {
    name: "Health Camp",
    url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=2070&auto=format&fit=crop",
  },
  {
    name: "Community Gathering",
    url: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop",
  },
];

export const HomepageHeroTab: React.FC = () => {
  const { homepageHero, updateHomepageHero } = useCMS();

  const [formData, setFormData] = useState<HomepageHero>({ ...homepageHero });
  const [isSaving, setIsSaving] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  useEffect(() => {
    setFormData({ ...homepageHero });
  }, [homepageHero]);

  const handleChange = (field: keyof HomepageHero, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image.trim()) {
      toast.error("Please upload or choose a cover photo");
      return;
    }
    if (!formData.title.trim()) {
      toast.error("Please enter a main headline");
      return;
    }

    setIsSaving(true);
    try {
      await updateHomepageHero(formData);
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmReset = async () => {
    setFormData({ ...defaultHomepageHero });
    await updateHomepageHero(defaultHomepageHero);
    setShowResetModal(false);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Home Banner"
        description="Update the main photo, headline, and buttons shown at the top of your website"
        actions={
          <>
            <Link to="/" target="_blank" rel="noopener noreferrer" className={ADMIN_BTN_SECONDARY}>
              <Eye className="w-4 h-4 text-primary stroke-[1.7]" />
              <span>Preview Live Site</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 stroke-[1.7]" />
            </Link>
            <Button onClick={handleSave} disabled={isSaving} className={ADMIN_BTN_PRIMARY}>
              <Save className="w-4 h-4 stroke-[1.8]" />
              <span>{isSaving ? "Saving..." : "Save Changes"}</span>
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Editor Form */}
        <form onSubmit={handleSave} className="xl:col-span-7 space-y-5">
          {/* 1. Photo Selection */}
          <div className={`${ADMIN_CARD_CLS} p-5 sm:p-6 space-y-4`}>
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-primary-dark flex items-center justify-center">
                <ImageIcon className="w-4 h-4 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Main Cover Photo
                </h3>
                <p className="text-xs text-slate-500">
                  The large welcoming photo visitors see first on the home page
                </p>
              </div>
            </div>

            <AdminImageUploadField
              label="Cover Photo"
              value={formData.image}
              onChange={(val) => handleChange("image", val)}
              required
            />

            <div>
              <span className="text-xs font-medium text-slate-600 block mb-2">
                Or choose from ready-to-use sample photos:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PRESET_PHOTOS.map((preset) => {
                  const isSelected = formData.image === preset.url;
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => handleChange("image", preset.url)}
                      className={`p-2 rounded-xl border text-left transition-colors ${
                        isSelected
                          ? "border-primary bg-emerald-50/60 ring-1 ring-primary"
                          : "border-slate-200 hover:border-primary/40 bg-slate-50/70"
                      }`}
                    >
                      <div className="h-14 rounded-lg overflow-hidden mb-1.5 bg-slate-200">
                        <img
                          src={preset.url}
                          alt={preset.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-xs font-medium text-secondary block truncate">
                        {preset.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Headline & Intro */}
          <div className={`${ADMIN_CARD_CLS} p-5 sm:p-6 space-y-4`}>
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-primary-dark flex items-center justify-center">
                <Type className="w-4 h-4 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Headline & Short Message
                </h3>
                <p className="text-xs text-slate-500">
                  The big greeting title and short introduction next to your cover photo
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary mb-1.5 block">
                  Green Accent Word
                </Label>
                <Input
                  value={formData.highlightWord}
                  onChange={(e) => handleChange("highlightWord", e.target.value)}
                  placeholder="e.g. Intentional"
                  className={`${ADMIN_INPUT_CLS} text-primary-dark font-medium`}
                />
              </div>

              <div className="sm:col-span-2">
                <Label className="text-sm font-medium text-secondary mb-1.5 block">
                  Main Headline <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={formData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="e.g. Living."
                  className={ADMIN_INPUT_CLS}
                />
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary mb-1.5 block">
                Short Introduction <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={3}
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Write a warm sentence describing your mission..."
                className={ADMIN_TEXTAREA_CLS}
              />
            </div>
          </div>

          {/* 3. Action Buttons */}
          <div className={`${ADMIN_CARD_CLS} p-5 sm:p-6 space-y-4`}>
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-primary-dark flex items-center justify-center">
                <MousePointerClick className="w-4 h-4 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Homepage Buttons
                </h3>
                <p className="text-xs text-slate-500">
                  Choose the wording and which page opens when visitors click these buttons
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                <span className="text-sm font-semibold text-secondary block">
                  Main Green Button
                </span>
                <div>
                  <Label className="text-xs font-medium text-slate-600 mb-1.5 block">
                    Button Text
                  </Label>
                  <Input
                    value={formData.primaryActionText}
                    onChange={(e) => handleChange("primaryActionText", e.target.value)}
                    placeholder="Join the Movement"
                    className={ADMIN_INPUT_CLS}
                  />
                </div>
                <AdminPageLinkSelect
                  label="Where This Button Goes"
                  value={formData.primaryActionHref}
                  onChange={(val) => handleChange("primaryActionHref", val)}
                />
              </div>

              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                <span className="text-sm font-semibold text-secondary block">
                  Second Button
                </span>
                <div>
                  <Label className="text-xs font-medium text-slate-600 mb-1.5 block">
                    Button Text
                  </Label>
                  <Input
                    value={formData.secondaryActionText}
                    onChange={(e) => handleChange("secondaryActionText", e.target.value)}
                    placeholder="Learn Our Story"
                    className={ADMIN_INPUT_CLS}
                  />
                </div>
                <AdminPageLinkSelect
                  label="Where This Button Goes"
                  value={formData.secondaryActionHref}
                  onChange={(val) => handleChange("secondaryActionHref", val)}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowResetModal(true)}
              className={ADMIN_BTN_SECONDARY}
            >
              <RotateCcw className="w-4 h-4 text-slate-500 stroke-[1.7]" />
              <span>Restore Original Banner</span>
            </Button>

            <Button type="submit" disabled={isSaving} className={ADMIN_BTN_PRIMARY}>
              <Check className="w-4 h-4 stroke-[2]" />
              <span>{isSaving ? "Saving..." : "Save Changes"}</span>
            </Button>
          </div>
        </form>

        {/* Live Preview */}
        <div className="xl:col-span-5 xl:sticky xl:top-24">
          <div className={`${ADMIN_CARD_CLS} p-5 space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-sm font-poppins font-semibold text-secondary">
                Website Preview
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full border border-emerald-200 text-primary-dark bg-emerald-50 font-medium">
                Home Page Top
              </span>
            </div>

            <div className="space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={formData.image || defaultHomepageHero.image}
                  alt="Home banner preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-poppins font-bold text-secondary tracking-tight leading-tight">
                  {formData.highlightWord && (
                    <span className="text-primary-dark">{formData.highlightWord} </span>
                  )}
                  {formData.title || "Living."}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {formData.description ||
                    "A group of young people who believe in sharing happiness with others."}
                </p>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <span className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold">
                    {formData.primaryActionText || "Join the Movement"}
                  </span>
                  <span className="px-5 py-2.5 rounded-full border border-slate-300 text-secondary text-xs font-semibold">
                    {formData.secondaryActionText || "Learn Our Story"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdminConfirmDialog
        open={showResetModal}
        onOpenChange={setShowResetModal}
        title="Restore Original Home Banner?"
        description="This will replace your current home banner photo and headline with the original default banner."
        confirmLabel="Restore Original"
        tone="warning"
        onConfirm={handleConfirmReset}
      />
    </div>
  );
};
