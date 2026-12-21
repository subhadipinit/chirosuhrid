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
  ArchiveRestore,
  ArrowRight,
  Clock,
  MapPin,
  Calendar,
  Users,
  FileText,
  ImagePlus,
  TrendingUp,
  HeartHandshake,
  LayoutTemplate,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_CARD_CLS,
} from "./adminStyles";

interface DashboardOverviewTabProps {
  onNavigateTab: (tab: AdminTab) => void;
}

const STATUS_BADGE_MAP: Record<string, { label: string; cls: string }> = {
  new: {
    label: "Needs Reply",
    cls: "bg-amber-50 text-amber-800 border-amber-200",
  },
  in_progress: {
    label: "In Progress",
    cls: "bg-slate-100 text-slate-700 border-slate-200",
  },
  resolved: {
    label: "Replied",
    cls: "bg-emerald-50 text-primary-dark border-emerald-200",
  },
};

export const DashboardOverviewTab: React.FC<DashboardOverviewTabProps> = ({
  onNavigateTab,
}) => {
  const {
    stories,
    gallery,
    programs,
    inquiries,
    centers,
    teamMembers,
    reports,
    events,
    siteSettings,
  } = useCMS();

  const newInquiries = inquiries.filter((i) => i.status === "new");
  const featuredStories = stories.filter((s) => s.featured);

  const primaryTiles = [
    {
      tab: "inquiries" as AdminTab,
      title: "Messages & Volunteers",
      value: inquiries.length,
      sub:
        newInquiries.length > 0
          ? `${newInquiries.length} waiting for reply`
          : "All messages replied",
      highlightSub: newInquiries.length > 0,
      icon: Inbox,
      iconTone:
        newInquiries.length > 0
          ? "bg-amber-50 text-amber-700 border-amber-200/80"
          : "bg-emerald-50 text-primary-dark border-emerald-200/80",
    },
    {
      tab: "centers" as AdminTab,
      title: "Learning Centers",
      value: centers.length,
      sub:
        centers.length > 0
          ? centers
              .slice(0, 3)
              .map((c) => c.location.split(",")[0])
              .join(" · ")
          : "Add your first center",
      highlightSub: false,
      icon: MapPin,
      iconTone: "bg-emerald-50 text-primary-dark border-emerald-200/80",
    },
    {
      tab: "events" as AdminTab,
      title: "Events & Camps",
      value: events.length,
      sub: "Health camps & community events",
      highlightSub: false,
      icon: Calendar,
      iconTone: "bg-emerald-50 text-primary-dark border-emerald-200/80",
    },
    {
      tab: "stories" as AdminTab,
      title: "Impact Stories",
      value: stories.length,
      sub: `${featuredStories.length} shown on homepage`,
      highlightSub: false,
      icon: BookOpen,
      iconTone: "bg-emerald-50 text-primary-dark border-emerald-200/80",
    },
  ];

  const quickSections = [
    {
      tab: "team" as AdminTab,
      title: "Team & Mentors",
      countText: `${teamMembers.length} members`,
      icon: Users,
    },
    {
      tab: "reports" as AdminTab,
      title: "Annual Reports",
      countText: `${reports.length} documents`,
      icon: FileText,
    },
    {
      tab: "gallery" as AdminTab,
      title: "Photo Gallery",
      countText: `${gallery.length} photos`,
      icon: ImageIcon,
    },
    {
      tab: "programs" as AdminTab,
      title: "Our Programs",
      countText: `${programs.length} programs`,
      icon: GraduationCap,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Intro Card & Quick Actions */}
      <div className={`${ADMIN_CARD_CLS} p-5 sm:p-6 flex flex-col xl:flex-row xl:items-center justify-between gap-5`}>
        <div className="flex items-start gap-4">
          <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-primary-dark items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6 stroke-[1.7]" />
          </div>
          <div>
            <span className="inline-block text-xs font-medium text-primary-dark mb-1">
              {siteSettings.siteName || "SUHRID"} Foundation
            </span>
            <h2 className="text-xl sm:text-2xl font-poppins font-semibold text-secondary tracking-tight">
              Website & NGO Overview
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Manage your stories, events, learning centers, and visitor messages in one place.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button
            onClick={() => onNavigateTab("stories")}
            className={`${ADMIN_BTN_PRIMARY} h-10 px-4`}
          >
            <Plus className="w-4 h-4 stroke-[2]" />
            <span>Add New Story</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigateTab("events")}
            className={`${ADMIN_BTN_SECONDARY} h-10 px-4 bg-slate-50/70`}
          >
            <Calendar className="w-4 h-4 text-primary stroke-[1.7]" />
            <span>Add Event or Camp</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigateTab("hero")}
            className={`${ADMIN_BTN_SECONDARY} h-10 px-4 bg-slate-50/70`}
          >
            <ImagePlus className="w-4 h-4 text-primary stroke-[1.7]" />
            <span>Change Home Photo</span>
          </Button>
        </div>
      </div>

      {/* Primary Metric Tiles: Spacious padding & crisp tabular numbers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {primaryTiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.tab}
              type="button"
              onClick={() => onNavigateTab(tile.tab)}
              className={`${ADMIN_CARD_CLS} p-5 sm:p-6 text-left hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between group`}
            >
              <div className="flex items-start justify-between gap-3 w-full">
                <span className="text-sm font-medium text-slate-600 group-hover:text-secondary transition-colors">
                  {tile.title}
                </span>
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${tile.iconTone}`}
                >
                  <Icon className="w-5 h-5 stroke-[1.7]" />
                </div>
              </div>

              <div className="mt-4">
                <div className="text-3xl sm:text-4xl font-poppins font-semibold text-secondary tabular-nums leading-none">
                  {tile.value}
                </div>
                <p
                  className={`text-xs sm:text-[13px] mt-2.5 leading-snug ${
                    tile.highlightSub
                      ? "text-amber-800 font-medium"
                      : "text-slate-500"
                  }`}
                >
                  {tile.sub}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Secondary Quick Section Strip */}
      <div className={`${ADMIN_CARD_CLS} p-4 grid grid-cols-2 lg:grid-cols-4 gap-3`}>
        {quickSections.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => onNavigateTab(item.tab)}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50/70 hover:bg-emerald-50/60 border border-transparent hover:border-emerald-200/80 text-left transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-primary-dark flex items-center justify-center shrink-0 group-hover:border-emerald-200">
                <Icon className="w-4 h-4 stroke-[1.7]" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium text-secondary truncate">
                  {item.title}
                </div>
                <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                  {item.countText}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Two Columns: Recent Messages + Website Status & Quick Links */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Messages & Volunteer Requests */}
        <div className={`lg:col-span-2 ${ADMIN_CARD_CLS} p-6 flex flex-col justify-between`}>
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-3">
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Recent Messages & Volunteer Requests
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  People who contacted you or signed up to volunteer
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab("inquiries")}
                className="text-sm font-medium text-primary hover:text-primary-dark inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors shrink-0"
              >
                <span>View all</span>
                <ArrowRight className="w-4 h-4 stroke-[1.7]" />
              </button>
            </div>

            {inquiries.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Inbox className="w-8 h-8 mx-auto mb-2.5 opacity-50 stroke-[1.5]" />
                <p className="text-sm font-medium text-slate-600">No messages yet</p>
                <p className="text-xs text-slate-400 mt-1">
                  New contact messages and volunteer sign-ups will appear here
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {inquiries.slice(0, 5).map((inq) => {
                  const statusInfo = STATUS_BADGE_MAP[inq.status] || STATUS_BADGE_MAP.new;
                  const typeLabel =
                    inq.type === "volunteer"
                      ? "Volunteer"
                      : inq.type === "donation_pledge"
                      ? "Donation Pledge"
                      : "Contact Message";
                  const messagePreview =
                    inq.type === "volunteer"
                      ? (inq.data?.note as string) ||
                        inq.message
                          ?.replace(/^\[Volunteer Application\].*?Note:\s*/is, "")
                          .trim() ||
                        inq.message ||
                        "Volunteer sign-up received"
                      : inq.message?.replace(/^\[Subject:\s*[^\]]+\]\s*/i, "").trim() ||
                        inq.email ||
                        inq.phone ||
                        "Message received";

                  return (
                    <button
                      key={inq.id}
                      type="button"
                      onClick={() => onNavigateTab("inquiries")}
                      className="w-full text-left py-3.5 flex items-center justify-between gap-4 hover:bg-emerald-50/40 rounded-xl px-3 -mx-3 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-secondary truncate">
                            {inq.name}
                          </span>
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusInfo.cls}`}
                          >
                            {statusInfo.label}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600">
                            {typeLabel}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-500 truncate mt-1">
                          {messagePreview}
                        </p>
                      </div>

                      <span className="text-xs text-slate-400 shrink-0 tabular-nums flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 stroke-[1.6]" />
                        {new Date(inq.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Quick Shortcuts */}
        <div className={`${ADMIN_CARD_CLS} p-6 flex flex-col justify-between`}>
          <div>
            <h3 className="text-base font-poppins font-semibold text-secondary pb-4 border-b border-slate-100 mb-4">
              Quick Shortcuts
            </h3>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigateTab("pages")}
                className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-sm font-medium text-secondary flex items-center justify-between transition-colors"
              >
                <span>Edit All Website Pages</span>
                <LayoutTemplate className="w-4 h-4 text-primary stroke-[1.7]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("settings")}
                className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-sm font-medium text-secondary flex items-center justify-between transition-colors"
              >
                <span>Update Bank & UPI Info</span>
                <Settings className="w-4 h-4 text-primary stroke-[1.7]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("stats")}
                className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-sm font-medium text-secondary flex items-center justify-between transition-colors"
              >
                <span>Edit Impact Numbers</span>
                <TrendingUp className="w-4 h-4 text-primary stroke-[1.7]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("sync")}
                className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-sm font-medium text-secondary flex items-center justify-between transition-colors"
              >
                <span>Download or Restore Backup</span>
                <ArchiveRestore className="w-4 h-4 text-primary stroke-[1.7]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
