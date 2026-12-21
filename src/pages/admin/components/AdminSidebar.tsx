import React from "react";
import {
  LayoutDashboard,
  BookOpen,
  Image as ImageIcon,
  GraduationCap,
  TrendingUp,
  MessageSquareQuote,
  Settings,
  Inbox,
  ArchiveRestore,
  LogOut,
  User,
  MapPin,
  Calendar,
  Users,
  FileText,
  ImagePlus,
  LayoutTemplate,
} from "lucide-react";
import { BrandLogoMark } from "@/components/BrandLogo";
import { resolveBrandDisplayName, resolveCustomLogoOverride } from "@/lib/brand";
import { useCMS } from "@/context/CMSContext";
import { useAuth } from "@/context/AuthContext";

export type AdminTab =
  | "dashboard"
  | "pages"
  | "hero"
  | "stories"
  | "gallery"
  | "programs"
  | "centers"
  | "events"
  | "team"
  | "reports"
  | "stats"
  | "testimonials"
  | "settings"
  | "inquiries"
  | "sync";

interface AdminSidebarProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
}

interface NavGroup {
  groupLabel: string;
  items: {
    id: AdminTab;
    label: string;
    icon: React.ElementType;
    badge?: string | number;
    isAlertBadge?: boolean;
  }[];
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, onSelectTab }) => {
  const {
    inquiries,
    stories,
    gallery,
    programs,
    centers,
    teamMembers,
    reports,
    events,
    siteSettings,
  } = useCMS();
  const { user, logout } = useAuth();
  const unreadInquiries = inquiries.filter((i) => i.status === "new").length;

  const navGroups: NavGroup[] = [
    {
      groupLabel: "Home",
      items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }],
    },
    {
      groupLabel: "Website Content",
      items: [
        { id: "pages", label: "Website Pages", icon: LayoutTemplate },
        { id: "hero", label: "Home Banner", icon: ImagePlus },
        { id: "stories", label: "Stories", icon: BookOpen, badge: stories.length },
        { id: "gallery", label: "Photo Gallery", icon: ImageIcon, badge: gallery.length },
        { id: "programs", label: "Programs", icon: GraduationCap, badge: programs.length },
        { id: "stats", label: "Impact Numbers", icon: TrendingUp },
        { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
      ],
    },
    {
      groupLabel: "Centers & Team",
      items: [
        { id: "centers", label: "Learning Centers", icon: MapPin, badge: centers.length },
        { id: "events", label: "Events & Camps", icon: Calendar, badge: events.length },
        { id: "team", label: "Team & Mentors", icon: Users, badge: teamMembers.length },
        { id: "reports", label: "Annual Reports", icon: FileText, badge: reports.length },
      ],
    },
    {
      groupLabel: "Messages & Settings",
      items: [
        {
          id: "inquiries",
          label: "Messages",
          icon: Inbox,
          badge: unreadInquiries > 0 ? unreadInquiries : undefined,
          isAlertBadge: true,
        },
        { id: "settings", label: "Website & Bank Info", icon: Settings },
        { id: "sync", label: "Backup & Restore", icon: ArchiveRestore },
      ],
    },
  ];

  return (
    <aside className="w-[264px] bg-white border-r border-slate-200/90 flex flex-col justify-between shrink-0 h-full z-20 select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200/80 shrink-0 bg-white">
        <button
          type="button"
          onClick={() => onSelectTab("dashboard")}
          className="flex items-center gap-2.5 text-left group min-w-0"
        >
          {resolveCustomLogoOverride(siteSettings.siteLogo) ? (
            <img
              src={resolveCustomLogoOverride(siteSettings.siteLogo)}
              alt={resolveBrandDisplayName(siteSettings.siteName)}
              className="h-9 w-9 object-contain shrink-0"
            />
          ) : (
            <BrandLogoMark className="w-9 h-9 shrink-0" />
          )}
          <div className="min-w-0">
            <span className="text-[15px] font-poppins font-semibold text-secondary tracking-tight block leading-none truncate">
              {resolveBrandDisplayName(siteSettings.siteName).replace(/\s+Foundation$/i, "")}
            </span>
            <span className="text-xs font-medium text-primary-dark block mt-1 leading-none">
              Staff Portal
            </span>
          </div>
        </button>
      </div>

      {/* Navigation List */}
      <div className="px-3 py-2 space-y-2 flex-1 min-h-0 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.groupLabel} className="space-y-0.5">
            <span className="px-3 text-[11px] font-medium text-slate-400 block leading-4 mb-0.5">
              {group.groupLabel}
            </span>

            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full h-8 flex items-center justify-between px-2.5 rounded-lg text-[13px] font-medium transition-colors relative ${
                    isActive
                      ? "bg-emerald-50/90 text-primary-dark border border-emerald-200/80"
                      : "text-slate-600 hover:text-secondary hover:bg-slate-50 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-1 h-4 rounded-full shrink-0 transition-colors ${isActive ? "bg-primary" : "bg-transparent"
                        }`}
                    />
                    <Icon
                      className={`w-4 h-4 shrink-0 stroke-[1.7] ${isActive ? "text-primary" : "text-slate-400"
                        }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span
                      className={`text-[11px] tabular-nums font-medium px-2 py-0.5 rounded-full border ${
                        item.isAlertBadge
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : isActive
                          ? "bg-white text-primary-dark border-emerald-200"
                          : "bg-slate-50 text-slate-500 border-slate-200/80"
                        }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* User Footer */}
      <div className="p-3 border-t border-slate-200/80 shrink-0 bg-slate-50/60">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 text-primary-dark flex items-center justify-center shrink-0">
              <User className="w-4 h-4 stroke-[1.7]" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-secondary truncate leading-tight">
                {user?.email ? user.email.split("@")[0] : "Staff"}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span className="text-xs text-slate-500 truncate">NGO Team Member</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="h-9 px-2.5 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 flex items-center justify-center gap-1.5 text-xs font-medium transition-colors shrink-0"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5 stroke-[1.7]" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
