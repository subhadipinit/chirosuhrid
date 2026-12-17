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

export const TestimonialsTab: React.FC = () => {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<DynamicTestimonial | null>(null);

  // Form State
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState("Education");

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
      toast.error("Please fill in Quote and Author");
      return;
    }

    if (editingTestimonial) {
      await updateTestimonial(editingTestimonial.id, {
        quote: quote.trim(),
        author: author.trim(),
        role: role.trim(),
        category,
      });
    } else {
      await addTestimonial({
        quote: quote.trim(),
        author: author.trim(),
        role: role.trim(),
        category,
      });
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, authorName: string) => {
    if (window.confirm(`Delete testimonial from "${authorName}"?`)) {
      await deleteTestimonial(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">Voices & Testimonials</h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Manage authentic quotes from local teachers, village elders, grassroots leaders, and youth
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          className="h-8 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs shadow-2xs gap-1.5 shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[1.8]" />
          <span>Add Quote</span>
        </Button>
      </div>

      {/* Testimonials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="rounded-lg border border-stone-200/80 bg-white p-4 shadow-2xs hover:border-stone-300 transition-colors flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-6 h-6 rounded bg-stone-100 flex items-center justify-center text-stone-500">
                  <Quote className="w-3 h-3 stroke-[1.6]" />
                </div>
                {t.category && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-stone-50 text-stone-600 border border-stone-200/80">
                    {t.category}
                  </span>
                )}
              </div>

              <p className="text-xs text-stone-700 leading-relaxed">
                "{t.quote}"
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between">
              <div className="min-w-0 pr-2">
                <p className="text-xs font-semibold text-stone-900 truncate">{t.author}</p>
                <p className="text-[11px] text-stone-400 font-mono truncate mt-0.5">{t.role}</p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenEditModal(t)}
                  className="h-7 px-2 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 shadow-none"
                  title="Edit"
                >
                  <Edit2 className="w-3 h-3 stroke-[1.6]" />
                </Button>
                <button
                  type="button"
                  onClick={() => handleDelete(t.id, t.author)}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5 stroke-[1.6]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Add Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md bg-white border border-stone-200/80 text-stone-900 rounded-lg shadow-lg p-5">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-stone-900">
              {editingTestimonial ? "Edit Testimonial" : "Add Testimonial"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Quote Text <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="The coaching program transformed my confidence and learning..."
                className="rounded-md border-stone-200 text-xs p-2.5 focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Author Name <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Anjali Verma"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Category</Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-8.5 px-2.5 rounded-md border border-stone-200 bg-white text-xs text-stone-900 focus:outline-none focus:border-stone-400"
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
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Role / Designation
              </Label>
              <Input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Primary School Teacher, Paschim Medinipur"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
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
                <span>{editingTestimonial ? "Save Changes" : "Save Quote"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
