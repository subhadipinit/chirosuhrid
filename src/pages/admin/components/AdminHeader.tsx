import React from "react";
import { Link } from "react-router-dom";
import { useCMS } from "@/context/CMSContext";
import { RefreshCw, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AdminHeaderProps {
  activeTabTitle: string;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ activeTabTitle }) => {
  const { isCloudConnected, isSyncing, syncWithCloud } = useCMS();

  return (
    <header className="h-14 bg-white border-b border-stone-200/80 px-6 md:px-8 flex items-center justify-between sticky top-0 z-30">
      {/* Breadcrumb Title */}
      <div className="flex items-center gap-2 text-xs">
        <span className="font-mono text-stone-400">Admin</span>
        <span className="text-stone-300">/</span>
        <h1 className="font-medium text-stone-900 text-sm">{activeTabTitle}</h1>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Cloud Connection Status Badge */}
        <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-normal bg-stone-50 border border-stone-200/80 text-stone-600">
          <span className={`w-1.5 h-1.5 rounded-full ${isCloudConnected ? "bg-emerald-600" : "bg-amber-600"}`} />
          <span>{isCloudConnected ? "Supabase live" : "Local mode"}</span>
        </div>

        {/* Sync Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => syncWithCloud()}
          disabled={isSyncing}
          className="h-8 px-2.5 rounded-md border-stone-200 text-xs font-medium gap-1.5 bg-white hover:bg-stone-50 text-stone-700 shadow-none"
          title="Refresh content from database"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-stone-400 ${isSyncing ? "animate-spin" : ""}`} />
          <span>{isSyncing ? "Syncing..." : "Sync"}</span>
        </Button>

        {/* View Public Website */}
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-stone-950 h-8 px-2.5 rounded-md border border-stone-200 bg-white hover:bg-stone-50 transition-colors"
        >
          <span>View Site</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
        </Link>
      </div>
    </header>
  );
};
