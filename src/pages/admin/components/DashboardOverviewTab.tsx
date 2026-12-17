import React from "react";
import { useCMS } from "@/context/CMSContext";
import { AdminTab } from "./AdminSidebar";
import {
  BookOpen,
  Image as ImageIcon,
  GraduationCap,
  Inbox,
  Plus,
  Settings,
  Cloud,
  ArrowRight,
  Clock,
  MapPin,
  Calendar,
  Users,
  FileText,
  Sliders,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardOverviewTabProps {
  onNavigateTab: (tab: AdminTab) => void;
}

export const DashboardOverviewTab: React.FC<DashboardOverviewTabProps> = ({ onNavigateTab }) => {
  const { stories, gallery, programs, inquiries, centers, teamMembers, reports, events, isCloudConnected } = useCMS();

  const newInquiries = inquiries.filter((i) => i.status === "new");
  const featuredStories = stories.filter((s) => s.featured);

  return (
    <div className="space-y-6">
      {/* Page Title & Context Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <h2 className="text-xl font-semibold text-stone-900 tracking-tight">Overview</h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Chirosuhrid Trust operations, learning center metrics, and community inquiries
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            onClick={() => onNavigateTab("stories")}
            className="h-8 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs gap-1.5 shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5 stroke-[1.8]" />
            <span>New Story</span>
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onNavigateTab("events")}
            className="h-8 px-3 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-medium text-xs gap-1.5 shadow-none"
          >
            <Calendar className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
            <span>New Camp</span>
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onNavigateTab("hero")}
            className="h-8 px-3 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-medium text-xs gap-1.5 shadow-none"
          >
            <Sliders className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
            <span>Cover Photo</span>
          </Button>
        </div>
      </div>

      {/* Primary Operational Metrics: 4 Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Inquiries */}
        <div
          onClick={() => onNavigateTab("inquiries")}
          className="bg-white rounded-lg border border-stone-200/80 p-4.5 hover:border-stone-300 transition-colors cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Inbound inquiries</span>
            {newInquiries.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-amber-500" title={`${newInquiries.length} pending response`} />
            )}
          </div>
          <div className="mt-3">
            <div className="text-2xl font-semibold text-stone-900 font-mono tabular-nums">
              {inquiries.length}
            </div>
            <p className="text-xs text-stone-500 mt-1">
              <span className={`font-mono tabular-nums ${newInquiries.length > 0 ? "text-amber-800 font-medium" : "text-stone-500"}`}>
                {newInquiries.length}
              </span>{" "}
              pending response
            </p>
          </div>
        </div>

        {/* Learning Centers */}
        <div
          onClick={() => onNavigateTab("centers")}
          className="bg-white rounded-lg border border-stone-200/80 p-4.5 hover:border-stone-300 transition-colors cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Learning centers</span>
            <MapPin className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-semibold text-stone-900 font-mono tabular-nums">
              {centers.length}
            </div>
            <p className="text-xs text-stone-500 mt-1">Midnapore · Nasra · Gama</p>
          </div>
        </div>

        {/* Camps & Events */}
        <div
          onClick={() => onNavigateTab("events")}
          className="bg-white rounded-lg border border-stone-200/80 p-4.5 hover:border-stone-300 transition-colors cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Camps & drives</span>
            <Calendar className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-semibold text-stone-900 font-mono tabular-nums">
              {events.length}
            </div>
            <p className="text-xs text-stone-500 mt-1">Health camps & field summits</p>
          </div>
        </div>

        {/* Stories */}
        <div
          onClick={() => onNavigateTab("stories")}
          className="bg-white rounded-lg border border-stone-200/80 p-4.5 hover:border-stone-300 transition-colors cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Field stories</span>
            <BookOpen className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-semibold text-stone-900 font-mono tabular-nums">
              {stories.length}
            </div>
            <p className="text-xs text-stone-500 mt-1">
              <span className="font-mono tabular-nums text-stone-700 font-medium">{featuredStories.length}</span> featured on home
            </p>
          </div>
        </div>
      </div>

      {/* Secondary Catalog Ledger: Compact Strip */}
      <div className="bg-white rounded-lg border border-stone-200/80 p-3.5 grid grid-cols-2 md:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigateTab("team")}
          className="flex items-center gap-2.5 p-2 rounded-md hover:bg-stone-50 text-left transition-colors"
        >
          <Users className="w-4 h-4 text-stone-400 shrink-0 stroke-[1.6]" />
          <div className="min-w-0">
            <div className="text-xs font-medium text-stone-900 truncate">Trustees & mentors</div>
            <div className="text-[11px] text-stone-500 font-mono tabular-nums">{teamMembers.length} active</div>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab("reports")}
          className="flex items-center gap-2.5 p-2 rounded-md hover:bg-stone-50 text-left transition-colors"
        >
          <FileText className="w-4 h-4 text-stone-400 shrink-0 stroke-[1.6]" />
          <div className="min-w-0">
            <div className="text-xs font-medium text-stone-900 truncate">Annual filings</div>
            <div className="text-[11px] text-stone-500 font-mono tabular-nums">{reports.length} records</div>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab("gallery")}
          className="flex items-center gap-2.5 p-2 rounded-md hover:bg-stone-50 text-left transition-colors"
        >
          <ImageIcon className="w-4 h-4 text-stone-400 shrink-0 stroke-[1.6]" />
          <div className="min-w-0">
            <div className="text-xs font-medium text-stone-900 truncate">Field photographs</div>
            <div className="text-[11px] text-stone-500 font-mono tabular-nums">{gallery.length} archived</div>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab("programs")}
          className="flex items-center gap-2.5 p-2 rounded-md hover:bg-stone-50 text-left transition-colors"
        >
          <GraduationCap className="w-4 h-4 text-stone-400 shrink-0 stroke-[1.6]" />
          <div className="min-w-0">
            <div className="text-xs font-medium text-stone-900 truncate">Pillar programs</div>
            <div className="text-[11px] text-stone-500 font-mono tabular-nums">{programs.length} active</div>
          </div>
        </button>
      </div>

      {/* Two Columns: Recent Inquiries Ledger + System Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Inquiries Ledger */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-stone-200/80 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-2">
              <div>
                <h3 className="text-sm font-semibold text-stone-900">Inbound Community Inquiries</h3>
                <p className="text-xs text-stone-500 mt-0.5">Submissions from volunteer and outreach contact forms</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigateTab("inquiries")}
                className="text-xs font-medium text-stone-600 hover:text-stone-950 gap-1 h-7 px-2"
              >
                <span>View all</span>
                <ArrowRight className="w-3 h-3 stroke-[1.6]" />
              </Button>
            </div>

            {inquiries.length === 0 ? (
              <div className="text-center py-10 text-stone-400">
                <Inbox className="w-7 h-7 mx-auto mb-2 opacity-40 stroke-[1.5]" />
                <p className="text-xs font-medium text-stone-600">No inquiries recorded</p>
                <p className="text-[11px] text-stone-400 mt-0.5">Incoming contact messages will appear here</p>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {inquiries.slice(0, 5).map((inq) => (
                  <div
                    key={inq.id}
                    onClick={() => onNavigateTab("inquiries")}
                    className="py-2.5 flex items-center justify-between gap-3 hover:bg-stone-50/70 rounded-md px-2 -mx-2 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-stone-900 truncate">{inq.name}</span>
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                            inq.status === "new"
                              ? "bg-amber-50 text-amber-900 border-amber-200"
                              : inq.status === "in_progress"
                              ? "bg-stone-100 text-stone-800 border-stone-200"
                              : "bg-emerald-50 text-emerald-900 border-emerald-200"
                          }`}
                        >
                          {inq.status.replace("_", " ")}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-stone-200/70 bg-stone-50 text-stone-500 capitalize">
                          {inq.type}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 truncate mt-0.5">
                        {inq.type === "volunteer"
                          ? ((inq.data?.note as string) || (inq.message?.replace(/^\[Volunteer Application\].*?Note:\s*/is, "").trim()) || inq.message || "Volunteer application submitted")
                          : (inq.message?.replace(/^\[Subject:\s*[^\]]+\]\s*/i, "").trim() || inq.email || inq.phone || "No message body")}
                      </p>
                    </div>

                    <span className="text-xs text-stone-400 shrink-0 font-mono tabular-nums flex items-center gap-1">
                      <Clock className="w-3 h-3 stroke-[1.6]" />
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Database & System Ledger */}
        <div className="bg-white rounded-lg border border-stone-200/80 p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-stone-900 pb-3 border-b border-stone-100 mb-3">
              Registry & Ledger
            </h3>

            <div className="space-y-3">
              <div className="p-3 rounded-md bg-stone-50 border border-stone-200/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-500">Database Engine</span>
                  <span className="font-mono text-[11px] font-medium text-stone-800">PostgreSQL (Supabase)</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-500">Cloud Status</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-stone-800 text-xs">
                    <span className={`w-1.5 h-1.5 rounded-full ${isCloudConnected ? "bg-emerald-600" : "bg-amber-600"}`} />
                    {isCloudConnected ? "Connected" : "Local mode"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-500">Storage Bucket</span>
                  <span className="font-mono text-[11px] text-stone-700">suhrid-media</span>
                </div>
              </div>

              <p className="text-xs text-stone-500 leading-relaxed">
                Changes made in the console synchronize directly to Supabase and cache locally for offline continuity.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 mt-4 space-y-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigateTab("settings")}
              className="w-full h-8 rounded-md text-xs font-medium justify-between text-stone-700 hover:text-stone-950 border-stone-200 bg-white hover:bg-stone-50 shadow-none"
            >
              <span>Site Registry</span>
              <Settings className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigateTab("sync")}
              className="w-full h-8 rounded-md text-xs font-medium justify-between text-stone-700 hover:text-stone-950 border-stone-200 bg-white hover:bg-stone-50 shadow-none"
            >
              <span>Database & Backups</span>
              <Cloud className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
