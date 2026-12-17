import React, { useState } from "react";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  ADMIN_BTN_SECONDARY,
  ADMIN_CARD_CLS,
  ADMIN_INPUT_CLS,
  ADMIN_TEXTAREA_CLS,
} from "./adminStyles";
import { AdminImageUploadField } from "./AdminUI";
import { PageBannerContent } from "@/data/site-content";

interface PageSectionCardProps {
  title: string;
  description: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export const PageSectionCard: React.FC<PageSectionCardProps> = ({
  title,
  description,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`${ADMIN_CARD_CLS} overflow-hidden`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors"
      >
        <div>
          <h3 className="text-base font-poppins font-semibold text-secondary">{title}</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{description}</p>
        </div>
        <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
          <ChevronDown
            className={`w-4 h-4 stroke-[1.8] transition-transform duration-200 ${
              open ? "rotate-180 text-primary" : ""
            }`}
          />
        </div>
      </button>

      {open && (
        <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 space-y-5">
          {children}
        </div>
      )}
    </div>
  );
};

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  helper?: string;
}

export const EditorTextField: React.FC<TextFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
  rows = 3,
  helper,
}) => (
  <div className="space-y-1.5">
    <Label className="text-sm font-medium text-secondary block">{label}</Label>
    {multiline ? (
      <Textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={ADMIN_TEXTAREA_CLS}
      />
    ) : (
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={ADMIN_INPUT_CLS}
      />
    )}
    {helper && <p className="text-xs text-slate-500">{helper}</p>}
  </div>
);

interface BannerEditorProps {
  value: PageBannerContent;
  onChange: (next: PageBannerContent) => void;
}

export const BannerEditor: React.FC<BannerEditorProps> = ({ value, onChange }) => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <EditorTextField
        label="Main Headline"
        value={value.title}
        onChange={(v) => onChange({ ...value, title: v })}
      />
      <EditorTextField
        label="Highlighted Word (Green)"
        value={value.highlightWord}
        onChange={(v) => onChange({ ...value, highlightWord: v })}
      />
    </div>
    <EditorTextField
      label="Short Intro Description"
      value={value.description}
      onChange={(v) => onChange({ ...value, description: v })}
      multiline
      rows={2}
    />
    <AdminImageUploadField
      label="Top Banner Photo"
      value={value.image}
      onChange={(v) => onChange({ ...value, image: v })}
    />
  </div>
);

interface HeadingGroupProps {
  eyebrow: string;
  title: string;
  highlightWord?: string;
  subtitle?: string;
  onChange: (patch: {
    eyebrow?: string;
    title?: string;
    highlightWord?: string;
    subtitle?: string;
  }) => void;
  eyebrowLabel?: string;
  titleLabel?: string;
  subtitleLabel?: string;
}

export const SectionHeadingEditor: React.FC<HeadingGroupProps> = ({
  eyebrow,
  title,
  highlightWord,
  subtitle,
  onChange,
  eyebrowLabel = "Small Label Above Title",
  titleLabel = "Main Section Title",
  subtitleLabel = "Short Description Below Title",
}) => (
  <div className="space-y-3.5 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
    <EditorTextField
      label={eyebrowLabel}
      value={eyebrow}
      onChange={(v) => onChange({ eyebrow: v })}
    />
    <div className={`grid grid-cols-1 ${highlightWord !== undefined ? "sm:grid-cols-2" : ""} gap-3.5`}>
      <EditorTextField
        label={titleLabel}
        value={title}
        onChange={(v) => onChange({ title: v })}
      />
      {highlightWord !== undefined && (
        <EditorTextField
          label="Highlighted Word (Green)"
          value={highlightWord}
          onChange={(v) => onChange({ highlightWord: v })}
        />
      )}
    </div>
    {subtitle !== undefined && (
      <EditorTextField
        label={subtitleLabel}
        value={subtitle}
        onChange={(v) => onChange({ subtitle: v })}
        multiline
        rows={2}
      />
    )}
  </div>
);

interface StringListEditorProps {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
  placeholder?: string;
}

export const StringListEditor: React.FC<StringListEditorProps> = ({
  label,
  items,
  onChange,
  addLabel = "Add Item",
  placeholder = "Enter text...",
}) => (
  <div className="space-y-2.5">
    <div className="flex items-center justify-between gap-2">
      <Label className="text-sm font-medium text-secondary">{label}</Label>
      <Button
        type="button"
        variant="outline"
        onClick={() => onChange([...items, ""])}
        className={`${ADMIN_BTN_SECONDARY} h-8 px-3 text-xs`}
      >
        <Plus className="w-3.5 h-3.5 text-primary stroke-[2]" />
        <span>{addLabel}</span>
      </Button>
    </div>

    <div className="space-y-2">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <Input
            value={item}
            onChange={(e) => {
              const next = [...items];
              next[idx] = e.target.value;
              onChange(next);
            }}
            placeholder={placeholder}
            className={ADMIN_INPUT_CLS}
          />
          <button
            type="button"
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
            className="w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-400 hover:text-rose-700 hover:bg-rose-50 flex items-center justify-center shrink-0 transition-colors"
            title="Remove"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4 stroke-[1.7]" />
          </button>
        </div>
      ))}
    </div>
  </div>
);

interface RepeatableListProps<T> {
  title: string;
  items: T[];
  onChange: (next: T[]) => void;
  createEmpty: () => T;
  addLabel: string;
  renderItem: (item: T, update: (nextItem: T) => void, index: number) => React.ReactNode;
}

export function RepeatableListEditor<T>({
  title,
  items,
  onChange,
  createEmpty,
  addLabel,
  renderItem,
}: RepeatableListProps<T>) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <Label className="text-sm font-semibold text-secondary">{title}</Label>
        <Button
          type="button"
          variant="outline"
          onClick={() => onChange([...items, createEmpty()])}
          className={`${ADMIN_BTN_SECONDARY} h-8 px-3 text-xs`}
        >
          <Plus className="w-3.5 h-3.5 text-primary stroke-[2]" />
          <span>{addLabel}</span>
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3 relative"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/60">
              <span className="text-xs font-medium text-slate-500">Item {idx + 1}</span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-xs font-medium text-rose-600 hover:text-rose-700 inline-flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
            {renderItem(
              item,
              (nextItem) => {
                const next = [...items];
                next[idx] = nextItem;
                onChange(next);
              },
              idx
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
