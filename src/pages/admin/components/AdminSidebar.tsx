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
  Cloud,
  Shield,
  LogOut,
  User,
  MapPin,
  Calendar,
  Users,
  FileText,
  Sliders,
} from "lucide-react";
import { useCMS } from "@/context/CMSContext";
import { useAuth } from "@/context/AuthContext";

export type AdminTab =
  | "dashboard"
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
    badgeColor?: string;
  }[];
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, onSelectTab }) => {
  const { inquiries, stories, gallery, programs, centers, teamMembers, reports, events } = useCMS();
  const { user, logout } = useAuth();
  const unreadInquiries = inquiries.filter((i) => i.status === "new").length;

  const navGroups: NavGroup[] = [
    {
      groupLabel: "General",
      items: [
        { id: "dashboard", label: "Overview", icon: LayoutDashboard },
      ],
    },
    {
      groupLabel: "Content",
      items: [
        { id: "hero", label: "Cover & Banner", icon: Sliders },
        { id: "stories", label: "Stories", icon: BookOpen, badge: stories.length },
        { id: "gallery", label: "Field Gallery", icon: ImageIcon, badge: gallery.length },
        { id: "programs", label: "Pillar Programs", icon: GraduationCap, badge: programs.length },
        { id: "stats", label: "Impact Metrics", icon: TrendingUp },
        { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
      ],
    },
    {
      groupLabel: "Operations",
      items: [
        { id: "centers", label: "Learning Centers", icon: MapPin, badge: centers.length },
        { id: "events", label: "Camps & Events", icon: Calendar, badge: events.length },
        { id: "team", label: "Trustees & Mentors", icon: Users, badge: teamMembers.length },
        { id: "reports", label: "Annual Filings", icon: FileText, badge: reports.length },
      ],
    },
    {
      groupLabel: "Administration",
      items: [
        {
          id: "inquiries",
          label: "Inquiries",
          icon: Inbox,
          badge: unreadInquiries > 0 ? unreadInquiries : undefined,
          badgeColor: "bg-amber-50 text-amber-900 border-amber-200/80",
        },
        { id: "settings", label: "Site Registry", icon: Settings },
        { id: "sync", label: "Database & Backups", icon: Cloud },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-stone-200/80 flex flex-col justify-between shrink-0 h-full z-20 select-none">
      {/* Brand Header */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-stone-200/80 shrink-0 bg-white">
        <button
          onClick={() => onSelectTab("dashboard")}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="w-7 h-7 rounded-md bg-stone-900 text-stone-100 flex items-center justify-center font-medium group-hover:bg-stone-800 transition-colors">
            <Shield className="w-3.5 h-3.5 stroke-[1.8]" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-stone-900 tracking-tight">SUHRID</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-stone-200 text-stone-500 bg-stone-50">
              Admin
            </span>
          </div>
        </button>
      </div>

      {/* Navigation List */}
      <div className="p-3 space-y-4 flex-1 min-h-0 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.groupLabel} className="space-y-0.5">
            <span className="px-2.5 text-[11px] font-medium text-stone-400 block mb-1">
              {group.groupLabel}
            </span>

            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full h-[34px] flex items-center justify-between px-2.5 rounded-md text-[13px] font-medium transition-colors relative ${
                    isActive
                      ? "bg-stone-100 text-stone-950 font-medium border border-stone-200/80 shadow-2xs"
                      : "text-stone-600 hover:text-stone-950 hover:bg-stone-50 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-1 h-3 rounded-full shrink-0 transition-colors ${
                        isActive ? "bg-emerald-700" : "bg-transparent"
                      }`}
                    />
                    <Icon className={`w-4 h-4 shrink-0 stroke-[1.6] ${isActive ? "text-stone-900" : "text-stone-400"}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded border ${
                        isActive
                          ? "bg-white text-stone-800 border-stone-200"
                          : item.badgeColor || "bg-stone-50 text-stone-500 border-stone-200/60"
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
      <div className="p-3 border-t border-stone-200/80 shrink-0 bg-stone-50/40">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-md bg-white border border-stone-200 text-stone-600 flex items-center justify-center font-mono text-xs shrink-0">
              <User className="w-3.5 h-3.5 stroke-[1.6]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-stone-900 truncate leading-tight">
                {user?.email ? user.email.split("@")[0] : "admin"}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                <span className="text-[10px] text-stone-400 font-mono truncate">Coordinator</span>
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-7 h-7 rounded-md border border-stone-200 bg-white hover:bg-stone-100 text-stone-400 hover:text-stone-700 flex items-center justify-center transition-colors shrink-0"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5 stroke-[1.6]" />
          </button>
        </div>
      </div>
    </aside>
  );
};
