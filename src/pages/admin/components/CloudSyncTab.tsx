import React, { useState } from "react";
import { useCMS } from "@/context/CMSContext";
import {
  Download,
  Upload,
  RotateCcw,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_CARD_CLS,
} from "./adminStyles";
import { AdminConfirmDialog, AdminPageHeader } from "./AdminUI";

export const CloudSyncTab: React.FC = () => {
  const {
    exportDataJSON,
    importDataJSON,
    resetToDefaults,
    syncWithCloud,
    isSyncing,
    isCloudConnected,
  } = useCMS();

  const [showResetModal, setShowResetModal] = useState(false);

  const handleExport = () => {
    const jsonStr = exportDataJSON();
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `suhrid-website-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Backup file saved to your downloads folder");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        await importDataJSON(content);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Backup & Restore"
        description="Download a safety copy of your website or restore from an earlier backup file"
      />

      {/* Auto-Save Status Card */}
      <div className={`${ADMIN_CARD_CLS} p-6`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
                isCloudConnected
                  ? "bg-emerald-50 text-primary-dark border-emerald-200"
                  : "bg-amber-50 text-amber-800 border-amber-200"
              }`}
            >
              <CheckCircle2 className="w-5 h-5 stroke-[1.8]" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  {isCloudConnected
                    ? "Automatic Online Saving is On"
                    : "Saved on This Computer"}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    isCloudConnected
                      ? "bg-emerald-50 text-primary-dark border-emerald-200"
                      : "bg-amber-50 text-amber-800 border-amber-200"
                  }`}
                >
                  {isCloudConnected ? "Live & Protected" : "Offline Mode"}
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1">
                {isCloudConnected
                  ? "Every story, photo, event, and setting you edit is saved automatically to your live website."
                  : "Your edits are saved on this device until online access is available."}
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={() => syncWithCloud()}
            disabled={isSyncing}
            className={ADMIN_BTN_PRIMARY}
          >
            <RefreshCw className={`w-4 h-4 stroke-[1.8] ${isSyncing ? "animate-spin" : ""}`} />
            <span>{isSyncing ? "Refreshing..." : "Refresh Website Data"}</span>
          </Button>
        </div>
      </div>

      {/* Backup & Restore Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Download Backup */}
        <div className={`${ADMIN_CARD_CLS} p-6 flex flex-col justify-between`}>
          <div className="space-y-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-primary-dark flex items-center justify-center">
              <Download className="w-5 h-5 stroke-[1.7]" />
            </div>
            <h4 className="text-base font-poppins font-semibold text-secondary">
              Download a Backup Copy
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Save a full copy of your stories, centers, events, team members, and settings to your computer.
            </p>
          </div>
          <Button type="button" onClick={handleExport} className={`w-full ${ADMIN_BTN_PRIMARY}`}>
            <Download className="w-4 h-4 stroke-[1.8]" />
            <span>Download Backup File</span>
          </Button>
        </div>

        {/* Restore Backup */}
        <div className={`${ADMIN_CARD_CLS} p-6 flex flex-col justify-between`}>
          <div className="space-y-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-primary-dark flex items-center justify-center">
              <Upload className="w-5 h-5 stroke-[1.7]" />
            </div>
            <h4 className="text-base font-poppins font-semibold text-secondary">
              Restore from a Backup File
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Choose a backup file you downloaded earlier to restore your website content.
            </p>
          </div>
          <label
            className={`w-full ${ADMIN_BTN_SECONDARY} inline-flex items-center justify-center cursor-pointer`}
          >
            <Upload className="w-4 h-4 text-primary stroke-[1.8]" />
            <span>Choose Backup File</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>
        </div>

        {/* Reset to Sample Website */}
        <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <RotateCcw className="w-5 h-5 stroke-[1.7]" />
            </div>
            <h4 className="text-base font-poppins font-semibold text-rose-950">
              Reset to Sample Website
            </h4>
            <p className="text-sm text-rose-800/80 leading-relaxed">
              Remove your custom edits on this device and return to the original sample stories and settings.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowResetModal(true)}
            className="w-full h-9 rounded-xl border border-rose-300 bg-white text-rose-700 hover:bg-rose-100 text-sm font-medium normal-case tracking-normal gap-2 shadow-none"
          >
            <RotateCcw className="w-4 h-4 stroke-[1.7]" />
            <span>Reset Sample Content</span>
          </Button>
        </div>
      </div>

      {/* Reassuring Tip Card */}
      <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-5 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5 stroke-[1.8]" />
        <p className="text-sm text-slate-700 leading-relaxed">
          <strong className="font-semibold text-secondary">Good habit:</strong> Download a backup copy once a month or before making large changes so you always have a safe copy on your computer.
        </p>
      </div>

      <AdminConfirmDialog
        open={showResetModal}
        onOpenChange={setShowResetModal}
        title="Reset Website to Sample Content?"
        description="Are you sure? This will clear your custom edits on this device and restore the original sample stories, photos, and settings."
        confirmLabel="Yes, Reset Content"
        onConfirm={async () => {
          await resetToDefaults();
          setShowResetModal(false);
        }}
      />
    </div>
  );
};
