import React from "react";
import { Link } from "react-router-dom";
import { useCMS } from "@/context/CMSContext";
import { RefreshCw, ExternalLink, Menu, ChevronRight } from "lucide-react";

interface AdminHeaderProps {
  activeTabTitle: string;
  onNavigateHome?: () => void;
  onOpenMobileMenu?: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  activeTabTitle,
  onNavigateHome,
  onOpenMobileMenu,
}) => {
  const { isSyncing, syncWithCloud } = useCMS();

  return (
    <header className="h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 px-4 sm:px-6 md:px-8 sticky top-0 z-30 shrink-0">
      <div className="max-w-6xl w-full h-full mx-auto flex items-center justify-between gap-4">
        {/* Left: Mobile menu trigger + clean breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          {onOpenMobileMenu && (
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open menu"
              className="md:hidden h-9 w-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-secondary flex items-center justify-center shrink-0 transition-colors"
            >
              <Menu className="w-4 h-4 stroke-[1.8]" />
            </button>
          )}

          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
            {onNavigateHome ? (
              <button
                type="button"
                onClick={onNavigateHome}
                className="hidden sm:inline text-slate-500 hover:text-primary-dark font-medium transition-colors"
              >
                Staff Portal
              </button>
            ) : (
              <span className="hidden sm:inline text-slate-500 font-medium">Staff Portal</span>
            )}
            <ChevronRight className="hidden sm:inline w-4 h-4 text-slate-300 shrink-0" />
            <span className="font-poppins font-semibold text-secondary text-sm sm:text-base truncate">
              {activeTabTitle}
            </span>
          </nav>
        </div>

        {/* Right: Quiet Refresh + Clear Emerald Open Website CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => syncWithCloud()}
            disabled={isSyncing}
            className="h-9 px-3 sm:px-3.5 rounded-xl text-slate-600 hover:text-secondary hover:bg-slate-100 text-sm font-medium inline-flex items-center gap-2 transition-colors disabled:opacity-50"
            title="Check for new messages or website updates"
          >
            <RefreshCw
              className={`w-4 h-4 stroke-[1.7] ${
                isSyncing ? "animate-spin text-primary" : "text-slate-500"
              }`}
            />
            <span className="hidden sm:inline">
              {isSyncing ? "Refreshing..." : "Refresh"}
            </span>
          </button>

          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-3.5 sm:px-4 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/80 text-primary-dark text-sm font-medium inline-flex items-center gap-2 transition-colors"
          >
            <span>Open Website</span>
            <ExternalLink className="w-3.5 h-3.5 stroke-[1.9]" />
          </Link>
        </div>
      </div>
    </header>
  );
};
