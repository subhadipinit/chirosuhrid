import React, { useState } from "react";
import { useCMS } from "@/context/CMSContext";
import { Program } from "@/data/programs";
import { Plus, Edit2, Trash2, GraduationCap, Check } from "lucide-react";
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

export const ProgramsTab: React.FC = () => {
  const { programs, addProgram, updateProgram, deleteProgram } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);

  const [title, setTitle] = useState("");
  const [label, setLabel] = useState("");
  const [metric, setMetric] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [href, setHref] = useState("");

  const handleOpenAddModal = () => {
    setEditingProgram(null);
    setTitle("");
    setLabel("Education");
    setMetric("");
    setDescription("");
    setImage(
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1170&auto=format&fit=crop"
    );
    setHref("/programs");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prog: Program) => {
    setEditingProgram(prog);
    setTitle(prog.title);
    setLabel(prog.label || "Education");
    setMetric(prog.metric || "");
    setDescription(prog.description);
    setImage(prog.image || "");
    setHref(prog.href || "/programs");
    setIsModalOpen(true);
  };

  const handleSaveProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error("Please enter Program Name and Description");
      return;
    }

    const ok =
      editingProgram && editingProgram.id
        ? await updateProgram(editingProgram.id, {
            title: title.trim(),
            label: label.trim(),
            metric: metric.trim(),
            description: description.trim(),
            image: image.trim(),
            href: href.trim(),
            ...(editingProgram.tag ? { tag: editingProgram.tag } : {}),
          })
        : await addProgram({
            title: title.trim(),
            label: label.trim(),
            metric: metric.trim(),
            description: description.trim(),
            image: image.trim(),
            href: href.trim(),
          });
    if (ok) {
      setIsModalOpen(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteProgram(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Our Programs"
        countLabel={`${programs.length} programs`}
        description="Update your main NGO programs, reach numbers, and descriptions shown on the website"
        actions={
          <Button onClick={handleOpenAddModal} className={ADMIN_BTN_PRIMARY}>
            <Plus className="w-4 h-4 stroke-[2]" />
            <span>Add Program</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {programs.map((prog, idx) => (
          <div
            key={prog.id || `prog-${idx}`}
            className={`${ADMIN_CARD_CLS} hover:border-primary/40 transition-colors overflow-hidden flex flex-col justify-between`}
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                {prog.image ? (
                  <img src={prog.image} alt={prog.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-emerald-50/40 text-primary">
                    <GraduationCap className="w-10 h-10 stroke-[1.6]" />
                  </div>
                )}

                <div className="absolute top-3 left-3 flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary text-white shadow-sm">
                    {prog.label || "Program"}
                  </span>
                  {prog.metric && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-secondary border border-slate-200/80">
                      {prog.metric}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 space-y-2.5">
                <h3 className="text-base font-poppins font-semibold text-secondary leading-snug">
                  {prog.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-3 leading-relaxed">
                  {prog.description}
                </p>
              </div>
            </div>

            <div className="p-3.5 px-5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenEditModal(prog)}
                className="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-xs font-medium text-secondary normal-case tracking-normal shadow-none gap-1.5"
              >
                <Edit2 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                <span>Edit Program</span>
              </Button>
              {prog.id && (
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ id: prog.id!, title: prog.title })}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Delete program"
                  aria-label={`Delete ${prog.title}`}
                >
                  <Trash2 className="w-4 h-4 stroke-[1.7]" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingProgram ? "Edit Program" : "Add New Program"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveProgram} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Program Name <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. SUGYAN - Rural Education"
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Category Tag
                </Label>
                <Input
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g. Education"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Key Result / People Helped
                </Label>
                <Input
                  value={metric}
                  onChange={(e) => setMetric(e.target.value)}
                  placeholder="e.g. 350+ Students Supported"
                  className={ADMIN_INPUT_CLS}
                />
              </div>
            </div>

            <AdminImageUploadField label="Program Photo" value={image} onChange={setImage} />

            <AdminPageLinkSelect
              label="Page Opened When Clicked"
              value={href}
              onChange={setHref}
            />

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Description <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe who this program helps and how it works..."
                className={ADMIN_TEXTAREA_CLS}
              />
            </div>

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
                <span>{editingProgram ? "Save Changes" : "Save Program"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete This Program?"
        description={
          <p>
            Are you sure you want to remove <strong>"{deleteTarget?.title}"</strong> from the website?
          </p>
        }
        confirmLabel="Delete Program"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
