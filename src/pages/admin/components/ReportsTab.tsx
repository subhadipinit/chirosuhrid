import React, { useState } from "react";
import { useCMS, TransparencyReport } from "@/context/CMSContext";
import {
  FileText,
  Plus,
  Edit2,
  Trash2,
  Download,
  UploadCloud,
  Check,
  Calendar,
  Link2,
} from "lucide-react";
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
  uploadAdminFile,
} from "./adminStyles";
import { AdminConfirmDialog, AdminPageHeader } from "./AdminUI";
import { safeHref } from "@/lib/sanitize";

export const ReportsTab: React.FC = () => {
  const { reports, addReport, updateReport, deleteReport } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReport, setEditingReport] = useState<TransparencyReport | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);

  const [title, setTitle] = useState("");
  const [year, setYear] = useState("2025-2026");
  const [category, setCategory] = useState<TransparencyReport["category"]>("Annual Impact");
  const [fileUrl, setFileUrl] = useState("");
  const [fileSize, setFileSize] = useState("1.2 MB");
  const [description, setDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [showUrlBox, setShowUrlBox] = useState(false);

  const handleOpenAddModal = () => {
    setEditingReport(null);
    setTitle("");
    setYear("2025-2026");
    setCategory("Annual Impact");
    setFileUrl("");
    setFileSize("");
    setDescription("");
    setShowUrlBox(false);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (report: TransparencyReport) => {
    setEditingReport(report);
    setTitle(report.title);
    setYear(report.year);
    setCategory(report.category);
    setFileUrl(report.fileUrl);
    setFileSize(report.fileSize || "1.0 MB");
    setDescription(report.description || "");
    setShowUrlBox(false);
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setIsUploading(true);
    const result = await uploadAdminFile(file, "document");
    setIsUploading(false);

    if (result) {
      setFileUrl(result.url);
      setFileSize(result.sizeLabel);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedUrl = safeHref(fileUrl, { allowHash: false, fallback: "" });
    if (!title.trim() || !cleanedUrl) {
      toast.error("Please add a Document Title and upload a file or paste a valid https:// or /... link");
      return;
    }

    const ok = editingReport
      ? await updateReport(editingReport.id, {
          title: title.trim(),
          year: year.trim(),
          category,
          fileUrl: cleanedUrl,
          fileSize: fileSize.trim(),
          description: description.trim(),
        })
      : await addReport({
          title: title.trim(),
          year: year.trim(),
          category,
          fileUrl: cleanedUrl,
          fileSize: fileSize.trim(),
          description: description.trim(),
        });
    if (ok) {
      setIsModalOpen(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteReport(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Annual Reports & Documents"
        countLabel={`${reports.length} documents`}
        description="Upload yearly impact reports, audit statements, and 80G tax documents for donors"
        actions={
          <Button onClick={handleOpenAddModal} className={ADMIN_BTN_PRIMARY}>
            <Plus className="w-4 h-4 stroke-[2]" />
            <span>Upload Report</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reports.map((report) => (
          <div
            key={report.id}
            className={`${ADMIN_CARD_CLS} p-5 hover:border-primary/40 transition-colors flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-primary-dark border border-emerald-200/80">
                  {report.category}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1.5 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 stroke-[1.7]" />
                  {report.year}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-primary-dark mb-2.5">
                  <FileText className="w-5 h-5 stroke-[1.7]" />
                </div>
                <h3 className="text-base font-poppins font-semibold text-secondary leading-snug">
                  {report.title}
                </h3>
                {report.description && (
                  <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-3 leading-relaxed">
                    {report.description}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-xs text-slate-400 tabular-nums">
                {report.fileSize || "Document"}
              </span>

              <div className="flex items-center gap-1.5">
                <a
                  href={safeHref(report.fileUrl, { allowHash: false, fallback: "#" })}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium text-xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5 stroke-[1.8]" />
                  <span>Open</span>
                </a>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenEditModal(report)}
                  className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-xs font-medium text-secondary normal-case tracking-normal shadow-none gap-1"
                  title="Edit details"
                >
                  <Edit2 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                  <span>Edit</span>
                </Button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ id: report.id, title: report.title })}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Delete Report"
                  aria-label={`Delete ${report.title}`}
                >
                  <Trash2 className="w-4 h-4 stroke-[1.7]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload / Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingReport ? "Edit Report Details" : "Upload Report or Document"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Document Title <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Annual Activity Report 2025-26"
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Year
                </Label>
                <Input
                  required
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="2025-2026"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Document Type
                </Label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as TransparencyReport["category"])
                  }
                  className={ADMIN_SELECT_CLS}
                >
                  <option value="Annual Impact">Annual Impact</option>
                  <option value="Financial Audit">Financial Audit</option>
                  <option value="Legal & 80G">Legal & 80G</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label className="text-sm font-medium text-secondary">
                  Document File (PDF or Excel) <span className="text-rose-600">*</span>
                </Label>
                <button
                  type="button"
                  onClick={() => setShowUrlBox((prev) => !prev)}
                  className="text-xs font-medium text-slate-500 hover:text-primary-dark inline-flex items-center gap-1"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{showUrlBox ? "Hide file link" : "Paste link instead"}</span>
                </button>
              </div>

              <label className="w-full h-11 px-4 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 hover:bg-emerald-50 text-primary-dark font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors">
                <UploadCloud
                  className={`w-4 h-4 stroke-[1.8] ${isUploading ? "animate-bounce" : ""}`}
                />
                <span>
                  {isUploading ? "Uploading file..." : "Upload PDF, Word, or Excel File"}
                </span>
                <input
                  type="file"
                  accept=".pdf,.xlsx,.xls,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={isUploading}
                />
              </label>

              {showUrlBox && (
                <Input
                  required
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                  placeholder="https://... or /file.pdf"
                  className={ADMIN_INPUT_CLS}
                />
              )}

              {fileUrl && (
                <p className="text-xs text-primary-dark bg-emerald-50/60 px-3 py-2 rounded-lg border border-emerald-200/70 truncate">
                  Attached file: {fileUrl} ({fileSize || "Ready"})
                </p>
              )}
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Short Summary (Optional)
              </Label>
              <Textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write a brief note about what is inside this document..."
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
                <span>{editingReport ? "Save Changes" : "Save Report"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete This Document?"
        description={
          <p>
            Are you sure you want to remove <strong>"{deleteTarget?.title}"</strong>?
          </p>
        }
        confirmLabel="Delete Report"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
