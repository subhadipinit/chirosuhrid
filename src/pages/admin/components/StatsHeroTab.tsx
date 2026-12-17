import React, { useState } from "react";
import { useCMS, DynamicImpactStat } from "@/context/CMSContext";
import { uploadMediaToSupabase } from "@/lib/supabase";
import { TrendingUp, Edit2, Check, UploadCloud, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export interface StatsHeroTabProps {
  onNavigateHero?: () => void;
}

export const StatsHeroTab: React.FC<StatsHeroTabProps> = ({ onNavigateHero }) => {
  const { impactStats, updateImpactStat, homepageHero, updateHomepageHero } = useCMS();

  // Impact Stat Edit Modal
  const [editingStat, setEditingStat] = useState<DynamicImpactStat | null>(null);
  const [statValue, setStatValue] = useState("");
  const [statLabel, setStatLabel] = useState("");

  // Hero Slide Modal
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);
  const [slideTitle, setSlideTitle] = useState("");
  const [slideHighlight, setSlideHighlight] = useState("");
  const [slideDescription, setSlideDescription] = useState("");
  const [slideImage, setSlideImage] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Impact Stat Handlers
  const handleOpenStatModal = (stat: DynamicImpactStat) => {
    setEditingStat(stat);
    setStatValue(stat.value);
    setStatLabel(stat.label);
  };

  const handleSaveStat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStat) return;
    await updateImpactStat(editingStat.id, {
      value: statValue.trim(),
      label: statLabel.trim(),
    });
    setEditingStat(null);
  };

  // Hero Slide Handlers
  const handleOpenEditSlideModal = () => {
    if (onNavigateHero) {
      onNavigateHero();
      return;
    }
    setSlideTitle(homepageHero.title);
    setSlideHighlight(homepageHero.highlightWord);
    setSlideDescription(homepageHero.description);
    setSlideImage(homepageHero.image);
    setIsSlideModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const uploadedUrl = await uploadMediaToSupabase(file);
    setIsUploading(false);

    if (uploadedUrl) {
      setSlideImage(uploadedUrl);
      toast.success("Image uploaded successfully");
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setSlideImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slideTitle.trim() || !slideDescription.trim() || !slideImage.trim()) {
      toast.error("Please fill in Title, Description, and Image");
      return;
    }

    await updateHomepageHero({
      title: slideTitle.trim(),
      highlightWord: slideHighlight.trim(),
      description: slideDescription.trim(),
      image: slideImage.trim(),
    });
    setIsSlideModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. Key Impact Statistics Section */}
      <section className="space-y-3.5">
        <div className="pb-3.5 border-b border-stone-200/80">
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">Impact Metrics & Disclosures</h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Verified metric counters displayed on the homepage, impact disclosures, and annual filings
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {impactStats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-lg border border-stone-200/80 bg-white p-4 shadow-2xs hover:border-stone-300 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-7 h-7 rounded-md bg-stone-100 border border-stone-200 text-stone-700 flex items-center justify-center font-medium">
                  <TrendingUp className="w-3.5 h-3.5 stroke-[1.6]" />
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenStatModal(stat)}
                  className="w-7 h-7 rounded-md border border-stone-200 bg-white hover:bg-stone-50 text-stone-500 flex items-center justify-center transition-colors"
                  title="Edit Stat"
                >
                  <Edit2 className="w-3 h-3 stroke-[1.6]" />
                </button>
              </div>

              <div>
                <div className="text-2xl font-semibold text-stone-900 font-mono tabular-nums tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-stone-500 mt-1 leading-snug">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Hero Banner Quick View */}
      <section className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3.5 border-b border-stone-200/80">
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-stone-900">
              Homepage Cover Showcase
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Primary split cover photo and mission motto
            </p>
          </div>

          <Button
            onClick={handleOpenEditSlideModal}
            className="h-8 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs shadow-2xs gap-1.5 shrink-0"
          >
            <Edit2 className="w-3.5 h-3.5 stroke-[1.6]" />
            <span>Edit Cover Banner</span>
          </Button>
        </div>

        <div className="rounded-lg border border-stone-200/80 bg-white shadow-2xs overflow-hidden flex flex-col lg:flex-row">
          <div className="relative h-52 lg:h-auto lg:w-5/12 bg-stone-100 overflow-hidden shrink-0">
            <img
              src={homepageHero.image}
              alt={homepageHero.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2.5 left-2.5">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-stone-900/90 text-white">
                Active Cover
              </span>
            </div>
          </div>

          <div className="p-5 lg:p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-stone-100 text-stone-800 border border-stone-200">
                  Homepage Section
                </span>
              </div>

              <h3 className="text-base font-semibold text-stone-900 leading-snug mb-2">
                {homepageHero.highlightWord && (
                  <span className="text-emerald-800 font-semibold">{homepageHero.highlightWord} </span>
                )}
                {homepageHero.title}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed max-w-xl">
                {homepageHero.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-[11px] text-stone-400 font-mono">
                Primary headline for all website visitors
              </span>

              <Button
                variant="outline"
                size="sm"
                onClick={handleOpenEditSlideModal}
                className="h-7.5 px-2.5 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 shadow-none gap-1.5"
              >
                <span>Edit in Full Form</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.6]" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Edit Stat Modal */}
      <Dialog open={!!editingStat} onOpenChange={(open) => !open && setEditingStat(null)}>
        <DialogContent className="max-w-md bg-white border border-stone-200/80 text-stone-900 rounded-lg shadow-lg p-5">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-stone-900">
              Edit Metric Counter
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveStat} className="space-y-4 pt-2">
            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Metric Value (e.g. 2,000+ or 15+) <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={statValue}
                onChange={(e) => setStatValue(e.target.value)}
                placeholder="2,000+"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs font-mono font-semibold focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Label / Description <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={statLabel}
                onChange={(e) => setStatLabel(e.target.value)}
                placeholder="Youth Mentored & Educated"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <DialogFooter className="pt-3 border-t border-stone-100 gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingStat(null)}
                className="h-8 px-3 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50 shadow-none"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-8 px-3.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium gap-1.5 shadow-2xs"
              >
                <Check className="w-3.5 h-3.5 stroke-[1.8]" />
                Save Metric
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Hero Slide Modal */}
      <Dialog open={isSlideModalOpen} onOpenChange={setIsSlideModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-stone-200/80 text-stone-900 rounded-lg shadow-lg p-5">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-stone-900">
              Edit Homepage Hero Banner
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveSlide} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Accent Word</Label>
                <Input
                  value={slideHighlight}
                  onChange={(e) => setSlideHighlight(e.target.value)}
                  placeholder="Intentional"
                  className="h-8.5 px-3 rounded-md border-stone-200 bg-stone-50 text-xs font-semibold text-emerald-800 focus:border-stone-400 focus:ring-0"
                />
              </div>

              <div className="sm:col-span-2">
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Headline Remainder <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={slideTitle}
                  onChange={(e) => setSlideTitle(e.target.value)}
                  placeholder="Living."
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs font-semibold focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <Label className="text-xs font-medium text-stone-700">Cover Photo <span className="text-rose-600">*</span></Label>
                <label className="text-xs font-medium text-stone-600 hover:text-stone-900 cursor-pointer flex items-center gap-1">
                  <UploadCloud className="w-3.5 h-3.5 stroke-[1.6]" />
                  {isUploading ? "Uploading..." : "Upload photo"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                </label>
              </div>
              <Input
                required
                value={slideImage}
                onChange={(e) => setSlideImage(e.target.value)}
                placeholder="https://..."
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs font-mono focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
              {slideImage && (
                <div className="mt-2 h-24 rounded-md overflow-hidden bg-stone-100 border border-stone-200/80">
                  <img src={slideImage} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Description / Mission Statement <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={3}
                value={slideDescription}
                onChange={(e) => setSlideDescription(e.target.value)}
                placeholder="Hero mission paragraph..."
                className="rounded-md border-stone-200 text-xs p-2.5 focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <DialogFooter className="pt-3 border-t border-stone-100 gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsSlideModalOpen(false)}
                className="h-8 px-3 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50 shadow-none"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-8 px-3.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium gap-1.5 shadow-2xs"
              >
                <Check className="w-3.5 h-3.5 stroke-[1.8]" />
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
