import React, { useState } from "react";
import { useCMS, DynamicTestimonial } from "@/context/CMSContext";
import { Plus, Edit2, Trash2, Quote, Check } from "lucide-react";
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
  ADMIN_SELECT_CLS,
  ADMIN_TEXTAREA_CLS,
} from "./adminStyles";
import { AdminConfirmDialog, AdminPageHeader } from "./AdminUI";

export const TestimonialsTab: React.FC = () => {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<DynamicTestimonial | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; author: string } | null>(null);

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState("Education");
  const [isSaving, setIsSaving] = useState(false);

  const handleOpenAddModal = () => {
    setEditingTestimonial(null);
    setQuote("");
    setAuthor("");
    setRole("");
    setCategory("Education");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (t: DynamicTestimonial) => {
    setEditingTestimonial(t);
    setQuote(t.quote);
    setAuthor(t.author);
    setRole(t.role);
    setCategory(t.category || "Education");
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quote.trim() || !author.trim()) {
      toast.error("Please enter both the quote and the person's name");
      return;
    }

    setIsSaving(true);
    try {
      const ok = editingTestimonial
        ? await updateTestimonial(editingTestimonial.id, {
            quote: quote.trim(),
            author: author.trim(),
            role: role.trim(),
            category,
          })
        : await addTestimonial({
            quote: quote.trim(),
            author: author.trim(),
            role: role.trim(),
            category,
          });
      if (ok) {
        setIsModalOpen(false);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteTestimonial(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Community Voices & Quotes"
        countLabel={`${testimonials.length} quotes`}
        description="Share feedback from teachers, elders, parents, and community leaders"
        actions={
          <Button onClick={handleOpenAddModal} className={ADMIN_BTN_PRIMARY}>
            <Plus className="w-4 h-4 stroke-[2]" />
            <span>Add Quote</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className={`${ADMIN_CARD_CLS} p-5 hover:border-primary/40 transition-colors flex flex-col justify-between`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-primary-dark flex items-center justify-center">
                  <Quote className="w-4 h-4 stroke-[1.7]" />
                </div>
                {t.category && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80">
                    {t.category}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">"{t.quote}"</p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <div className="min-w-0 pr-2">
                <p className="text-sm font-semibold text-secondary truncate">{t.author}</p>
                {t.role && <p className="text-xs text-slate-500 truncate mt-0.5">{t.role}</p>}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenEditModal(t)}
                  className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-xs font-medium text-secondary normal-case tracking-normal shadow-none gap-1"
                >
                  <Edit2 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                  <span>Edit</span>
                </Button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ id: t.id, author: t.author })}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Delete quote"
                  aria-label={`Delete quote from ${t.author}`}
                >
                  <Trash2 className="w-4 h-4 stroke-[1.7]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingTestimonial ? "Edit Quote" : "Add New Quote"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Quote Text <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Write what this community member shared..."
                className={ADMIN_TEXTAREA_CLS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Person's Name <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Anjali Verma"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Program Area
                </Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={ADMIN_SELECT_CLS}
                >
                  <option value="Education">Education</option>
                  <option value="Health">Health</option>
                  <option value="Livelihoods">Livelihoods</option>
                  <option value="Community">Community</option>
                  <option value="General">General</option>
                </select>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Role or Village / Town
              </Label>
              <Input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Primary School Teacher, Paschim Medinipur"
                className={ADMIN_INPUT_CLS}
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
              <Button type="submit" disabled={isSaving} className={ADMIN_BTN_PRIMARY}>
                <Check className="w-4 h-4 stroke-[2]" />
                <span>{isSaving ? "Saving..." : editingTestimonial ? "Save Changes" : "Save Quote"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete This Quote?"
        description={
          <p>
            Are you sure you want to remove the quote from <strong>{deleteTarget?.author}</strong>?
          </p>
        }
        confirmLabel="Delete Quote"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
