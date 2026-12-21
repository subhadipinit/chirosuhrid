import React, { useEffect, useState } from "react";
import { UploadCloud, Link2, AlertTriangle } from "lucide-react";
import { safeAssetUrl } from "@/lib/sanitize";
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
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_SECONDARY,
  ADMIN_INPUT_CLS,
  ADMIN_SELECT_CLS,
  uploadAdminFile,
} from "./adminStyles";

export interface AdminPageHeaderProps {
  title: string;
  description: string;
  countLabel?: string;
  actions?: React.ReactNode;
}

export const AdminPageHeader: React.FC<AdminPageHeaderProps> = ({
  title,
  description,
  countLabel,
  actions,
}) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
    <div>
      <div className="flex items-center gap-2.5 flex-wrap">
        <h1 className="text-xl sm:text-2xl font-poppins font-semibold tracking-tight text-secondary">
          {title}
        </h1>
        {countLabel && (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums bg-emerald-50 text-primary-dark border border-emerald-200/80">
            {countLabel}
          </span>
        )}
      </div>
      <p className="text-sm text-slate-500 mt-1">{description}</p>
    </div>
    {actions && <div className="flex items-center gap-2.5 flex-wrap shrink-0">{actions}</div>}
  </div>
);

interface AdminImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
  previewAspect?: "video" | "square";
  helperText?: string;
}

export const AdminImageUploadField: React.FC<AdminImageUploadFieldProps> = ({
  label,
  value,
  onChange,
  required,
  previewAspect = "video",
  helperText,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setIsUploading(true);
    const res = await uploadAdminFile(file, "image");
    setIsUploading(false);
    if (res?.url) {
      onChange(res.url);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <Label className="text-sm font-medium text-secondary">
          {label} {required && <span className="text-rose-600">*</span>}
        </Label>
        <button
          type="button"
          onClick={() => setShowUrlInput((prev) => !prev)}
          className="text-xs font-medium text-slate-500 hover:text-primary-dark inline-flex items-center gap-1 transition-colors"
        >
          <Link2 className="w-3.5 h-3.5 stroke-[1.6]" />
          <span>{showUrlInput ? "Hide link box" : "Paste image link instead"}</span>
        </button>
      </div>

      <label className="w-full h-11 px-4 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 hover:bg-emerald-50 text-primary-dark font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors">
        <UploadCloud className={`w-4 h-4 stroke-[1.8] ${isUploading ? "animate-bounce" : ""}`} />
        <span>{isUploading ? "Uploading photo..." : "Upload Photo from Computer or Phone"}</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFile}
          className="hidden"
          disabled={isUploading}
        />
      </label>

      {(showUrlInput || (!value && required)) && (
        <Input
          required={required && !value}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Or paste an image web link (optional)"
          className={ADMIN_INPUT_CLS}
        />
      )}

      {helperText && <p className="text-xs text-slate-500">{helperText}</p>}

      {value && safeAssetUrl(value, { allowImageDataUrl: true }) && (
        <div
          className={`rounded-xl overflow-hidden bg-slate-100 border border-slate-200 ${
            previewAspect === "square" ? "w-20 h-20" : "h-32 w-full"
          }`}
        >
          <img
            src={safeAssetUrl(value, { allowImageDataUrl: true })}
            alt="Selected preview"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  );
};

const SITE_PAGE_OPTIONS = [
  { label: "Volunteer Page", value: "/volunteer" },
  { label: "Donate Page", value: "/donate" },
  { label: "About Us Page", value: "/about" },
  { label: "Founding Manifesto", value: "/about/manifesto" },
  { label: "Our Programs Page", value: "/programs" },
  { label: "Program: SUGYAN", value: "/programs#sugyan" },
  { label: "Program: Sricharaneshu", value: "/programs#Sricharaneshu" },
  { label: "Program: UNMESH", value: "/programs#UNMESH" },
  { label: "Program: SUHRID SWANIRBHAR", value: "/programs#SWANIRBHAR" },
  { label: "Learning Centers Page", value: "/centers" },
  { label: "Events & Camps Page", value: "/events" },
  { label: "Stories Page", value: "/stories" },
  { label: "Our Impact Page", value: "/impact" },
  { label: "Photo Gallery Page", value: "/gallery" },
  { label: "Contact Us Page", value: "/contact" },
  { label: "Home Page", value: "/" },
];

interface AdminPageLinkSelectProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  allowEmpty?: boolean;
}

export const AdminPageLinkSelect: React.FC<AdminPageLinkSelectProps> = ({
  label,
  value,
  onChange,
  allowEmpty = false,
}) => {
  const isKnown = SITE_PAGE_OPTIONS.some((opt) => opt.value === value);
  const [customMode, setCustomMode] = useState(Boolean(value) && !isKnown);

  useEffect(() => {
    const known = SITE_PAGE_OPTIONS.some((opt) => opt.value === value);
    setCustomMode(Boolean(value) && !known);
  }, [value]);

  const selectValue = customMode ? "__custom__" : value || (allowEmpty ? "" : "/programs");

  return (
    <div className="space-y-2">
      <Label className="text-xs font-medium text-slate-600 block">{label}</Label>
      <select
        value={selectValue}
        onChange={(e) => {
          const next = e.target.value;
          if (next === "__custom__") {
            setCustomMode(true);
          } else {
            setCustomMode(false);
            onChange(next);
          }
        }}
        className={ADMIN_SELECT_CLS}
      >
        {allowEmpty && <option value="">No link button</option>}
        {SITE_PAGE_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
        <option value="__custom__">Other custom web link...</option>
      </select>

      {customMode && (
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. /programs or https://..."
          className={ADMIN_INPUT_CLS}
        />
      )}
    </div>
  );
};

interface AdminConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: React.ReactNode;
  confirmLabel: string;
  onConfirm: () => void | Promise<void>;
  tone?: "danger" | "warning";
}

export const AdminConfirmDialog: React.FC<AdminConfirmDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
  tone = "danger",
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-w-md bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6">
      <DialogHeader>
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
            tone === "warning" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"
          }`}
        >
          <AlertTriangle className="w-5 h-5 stroke-[1.7]" />
        </div>
        <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
          {title}
        </DialogTitle>
        <div className="text-sm text-slate-600 space-y-2 pt-1 leading-relaxed">{description}</div>
      </DialogHeader>

      <DialogFooter className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
          className={ADMIN_BTN_SECONDARY}
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={onConfirm}
          className={ADMIN_BTN_DANGER}
        >
          {confirmLabel}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
