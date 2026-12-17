import React, { useState } from "react";
import { useCMS, TransparencyReport } from "@/context/CMSContext";
import { uploadMediaToSupabase } from "@/lib/supabase";
import {
  FileText,
  Plus,
  Edit2,
  Trash2,
  Download,
  UploadCloud,
  Check,
  Calendar,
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

export const ReportsTab: React.FC = () => {
  const { reports, addReport, updateReport, deleteReport } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReport, setEditingReport] = useState<TransparencyReport | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("2023-2024");
  const [category, setCategory] = useState<"Annual Impact" | "Financial Audit" | "Legal & 80G">("Annual Impact");
  const [fileUrl, setFileUrl] = useState("");
  const [fileSize, setFileSize] = useState("1.2 MB");
  const [description, setDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleOpenAddModal = () => {
    setEditingReport(null);
    setTitle("");
    setYear("2023-2024");
    setCategory("Annual Impact");
    setFileUrl("/suhrid-impact-report.xlsx");
    setFileSize("1.2 MB");
    setDescription("");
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
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const uploadedUrl = await uploadMediaToSupabase(file);
    setIsUploading(false);

    if (uploadedUrl) {
      setFileUrl(uploadedUrl);
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setFileSize(`${sizeMb} MB`);
      toast.success("Document uploaded successfully");
    } else {
      setFileUrl(URL.createObjectURL(file));
      setFileSize(`${(file.size / 1024).toFixed(0)} KB`);
      toast.info("Document loaded locally");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !fileUrl.trim()) {
      toast.error("Please provide Document Title and File URL");
      return;
    }

    if (editingReport) {
      await updateReport(editingReport.id, {
        title: title.trim(),
        year: year.trim(),
        category,
        fileUrl: fileUrl.trim(),
        fileSize: fileSize.trim(),
        description: description.trim(),
      });
    } else {
      await addReport({
        title: title.trim(),
        year: year.trim(),
        category,
        fileUrl: fileUrl.trim(),
        fileSize: fileSize.trim(),
        description: description.trim(),
      });
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, reportTitle: string) => {
    if (window.confirm(`Are you sure you want to delete "${reportTitle}"?`)) {
      await deleteReport(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">Annual Filings & Audits</h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Public downloadable impact reports, audited balance sheets, and 80G filings
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          className="h-8 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs shadow-2xs gap-1.5 shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[1.8]" />
          <span>Upload Report</span>
        </Button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="rounded-lg border border-stone-200/80 bg-white p-4 shadow-2xs hover:border-stone-300 transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Category & Year Tag */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-stone-50 text-stone-700 border border-stone-200/80">
                  {report.category}
                </span>
                <span className="text-xs text-stone-500 font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
                  {report.year}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-1.5 mb-3">
                <div className="w-8 h-8 rounded-md bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-700 mb-2">
                  <FileText className="w-4 h-4 stroke-[1.6]" />
                </div>
                <h3 className="text-sm font-semibold text-stone-900 leading-snug">
                  {report.title}
                </h3>
                {report.description && (
                  <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                    {report.description}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom File Actions */}
            <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
              <span className="text-[11px] text-stone-400 font-mono">
                {report.fileSize || "PDF"}
              </span>

              <div className="flex items-center gap-1.5">
                <a
                  href={report.fileUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 h-7.5 px-2.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs transition-colors"
                >
                  <Download className="w-3 h-3 stroke-[1.6]" />
                  Download
                </a>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenEditModal(report)}
                  className="h-7.5 px-2 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 shadow-none"
                  title="Edit details"
                >
                  <Edit2 className="w-3 h-3 stroke-[1.6]" />
                </Button>
                <button
                  type="button"
                  onClick={() => handleDelete(report.id, report.title)}
                  className="w-7.5 h-7.5 rounded-md flex items-center justify-center text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Delete Report"
                >
                  <Trash2 className="w-3.5 h-3.5 stroke-[1.6]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload / Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-stone-200/80 text-stone-900 rounded-lg shadow-lg p-5 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-stone-900">
              {editingReport ? "Edit Document Details" : "Upload Compliance Report"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Document Title <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Annual Activity Report 2023-24"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Financial Year</Label>
                <Input
                  required
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="2023-2024"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Category</Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TransparencyReport["category"])}
                  className="w-full h-8.5 px-2.5 rounded-md border border-stone-200 bg-white text-xs text-stone-900 focus:outline-none focus:border-stone-400"
                >
                  <option value="Annual Impact">Annual Impact</option>
                  <option value="Financial Audit">Financial Audit</option>
                  <option value="Legal & 80G">Legal & 80G</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <Label className="text-xs font-medium text-stone-700">Document URL / File</Label>
                <label className="text-xs font-medium text-stone-600 hover:text-stone-900 cursor-pointer flex items-center gap-1">
                  <UploadCloud className="w-3.5 h-3.5 stroke-[1.6]" />
                  {isUploading ? "Uploading..." : "Upload file (PDF/XLS)"}
                  <input
                    type="file"
                    accept=".pdf,.xlsx,.xls,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                </label>
              </div>
              <Input
                required
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="/suhrid-impact-report.xlsx or https://..."
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs font-mono focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">File Size Display</Label>
              <Input
                value={fileSize}
                onChange={(e) => setFileSize(e.target.value)}
                placeholder="e.g. 1.2 MB"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">Description (Optional)</Label>
              <Textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary of audited disclosures or auditor sign-off..."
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
                {editingReport ? "Save Changes" : "Save Report"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
