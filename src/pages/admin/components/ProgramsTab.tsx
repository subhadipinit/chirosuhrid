import React, { useState } from "react";
import { useCMS } from "@/context/CMSContext";
import { Program } from "@/data/programs";
import { uploadMediaToSupabase } from "@/lib/supabase";
import { Plus, Edit2, Trash2, GraduationCap, Check, UploadCloud } from "lucide-react";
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

export const ProgramsTab: React.FC = () => {
  const { programs, addProgram, updateProgram, deleteProgram } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [label, setLabel] = useState("");
  const [metric, setMetric] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [href, setHref] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleOpenAddModal = () => {
    setEditingProgram(null);
    setTitle("");
    setLabel("EDUCATION");
    setMetric("");
    setDescription("");
    setImage("https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1170&auto=format&fit=crop");
    setHref("/programs");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prog: Program) => {
    setEditingProgram(prog);
    setTitle(prog.title);
    setLabel(prog.label || "EDUCATION");
    setMetric(prog.metric || "");
    setDescription(prog.description);
    setImage(prog.image || "");
    setHref(prog.href || "/programs");
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const uploadedUrl = await uploadMediaToSupabase(file);
    setIsUploading(false);

    if (uploadedUrl) {
      setImage(uploadedUrl);
      toast.success("Image uploaded successfully");
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImage(reader.result);
          toast.info("Image loaded locally");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error("Please provide Title and Description");
      return;
    }

    if (editingProgram && editingProgram.id) {
      await updateProgram(editingProgram.id, {
        title: title.trim(),
        label: label.trim(),
        metric: metric.trim(),
        description: description.trim(),
        image: image.trim(),
        href: href.trim(),
      });
    } else {
      await addProgram({
        title: title.trim(),
        label: label.trim(),
        metric: metric.trim(),
        description: description.trim(),
        image: image.trim(),
        href: href.trim(),
      });
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, progTitle: string) => {
    if (window.confirm(`Delete program "${progTitle}"?`)) {
      await deleteProgram(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">Programs & Pillars</h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Flagship welfare initiatives, reach metrics, and community program descriptions
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          className="h-8 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs shadow-2xs gap-1.5 shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[1.8]" />
          <span>Add Program</span>
        </Button>
      </div>

      {/* Programs Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {programs.map((prog, idx) => (
          <div
            key={prog.id || `prog-${idx}`}
            className="rounded-lg border border-stone-200/80 bg-white shadow-2xs hover:border-stone-300 transition-colors overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                {prog.image ? (
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-stone-100 text-stone-400">
                    <GraduationCap className="w-10 h-10 stroke-[1.6]" />
                  </div>
                )}

                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-stone-900 text-white">
                    {prog.label || "PROGRAM"}
                  </span>
                  {prog.metric && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-white text-stone-800 border border-stone-200">
                      {prog.metric}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="text-sm font-semibold text-stone-900 leading-snug">
                  {prog.title}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                  {prog.description}
                </p>
                {prog.href && (
                  <span className="text-[11px] font-mono text-stone-400 block pt-1">
                    Route: {prog.href}
                  </span>
                )}
              </div>
            </div>

            <div className="p-2.5 px-4 bg-stone-50/60 border-t border-stone-100 flex items-center justify-end gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEditModal(prog)}
                className="h-7.5 px-2.5 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 shadow-none gap-1.5"
              >
                <Edit2 className="w-3 h-3 stroke-[1.6]" />
                Edit
              </Button>
              {prog.id && (
                <button
                  type="button"
                  onClick={() => handleDelete(prog.id!, prog.title)}
                  className="w-7.5 h-7.5 rounded-md flex items-center justify-center text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Delete program"
                >
                  <Trash2 className="w-3.5 h-3.5 stroke-[1.6]" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Add Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-stone-200/80 text-stone-900 rounded-lg shadow-lg p-5 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-stone-900">
              {editingProgram ? "Edit Program Details" : "Add New Program"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveProgram} className="space-y-4 pt-2">
            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Program Title <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. SUGYAN - Rural Education"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Category Tag</Label>
                <Input
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="EDUCATION"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs uppercase focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400 font-mono"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Impact Metric</Label>
                <Input
                  value={metric}
                  onChange={(e) => setMetric(e.target.value)}
                  placeholder="e.g. 350+ Students Supported"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <Label className="text-xs font-medium text-stone-700">Cover Photo</Label>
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
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://..."
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs font-mono focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
              {image && (
                <div className="mt-2 h-24 rounded-md overflow-hidden bg-stone-100 border border-stone-200/80">
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">Target Link</Label>
              <Input
                value={href}
                onChange={(e) => setHref(e.target.value)}
                placeholder="/programs#sugyan"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs font-mono focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Description <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Program mission, target communities, and core activities..."
                className="rounded-md border-stone-200 text-xs p-2.5 focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <DialogFooter className="pt-3 border-t border-stone-100 gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                className="h-8 px-3 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50 shadow-none"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-8 px-3.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium gap-1.5 shadow-2xs"
              >
                <Check className="w-3.5 h-3.5 stroke-[1.8]" />
                {editingProgram ? "Save Changes" : "Save Program"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
