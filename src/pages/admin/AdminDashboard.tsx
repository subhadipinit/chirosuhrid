import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { AdminSidebar, AdminTab } from "./components/AdminSidebar";
import { AdminHeader } from "./components/AdminHeader";
import { DashboardOverviewTab } from "./components/DashboardOverviewTab";
import { WebsitePagesTab } from "./components/WebsitePagesTab";
import { HomepageHeroTab } from "./components/HomepageHeroTab";
import { StoriesTab } from "./components/StoriesTab";
import { GalleryTab } from "./components/GalleryTab";
import { ProgramsTab } from "./components/ProgramsTab";
import { CentersTab } from "./components/CentersTab";
import { EventsTab } from "./components/EventsTab";
import { TeamTab } from "./components/TeamTab";
import { ReportsTab } from "./components/ReportsTab";
import { StatsHeroTab } from "./components/StatsHeroTab";
import { TestimonialsTab } from "./components/TestimonialsTab";
import { SettingsTab } from "./components/SettingsTab";
import { InquiriesTab } from "./components/InquiriesTab";
import { CloudSyncTab } from "./components/CloudSyncTab";
import { X } from "lucide-react";

const AdminDashboard: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get("tab") as AdminTab) || "dashboard";
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tabParam = searchParams.get("tab") as AdminTab;
    if (tabParam && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
  }, [searchParams, activeTab]);

  const handleSelectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
    setMobileMenuOpen(false);
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getTabTitle = (tab: AdminTab): string => {
    switch (tab) {
      case "dashboard":
        return "Dashboard";
      case "pages":
        return "Website Pages";
      case "hero":
        return "Home Banner";
      case "stories":
        return "Stories";
      case "gallery":
        return "Photo Gallery";
      case "programs":
        return "Programs";
      case "centers":
        return "Learning Centers";
      case "events":
        return "Events & Camps";
      case "team":
        return "Team & Mentors";
      case "reports":
        return "Annual Reports";
      case "stats":
        return "Impact Numbers";
      case "testimonials":
        return "Testimonials";
      case "settings":
        return "Website & Bank Info";
      case "inquiries":
        return "Messages & Volunteers";
      case "sync":
        return "Backup & Restore";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-[#F7F9F8] text-secondary flex flex-col md:flex-row antialiased">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex h-full shrink-0">
        <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectTab} />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-secondary/40 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full bg-white flex flex-col shadow-xl border-r border-slate-200">
            <div className="absolute top-3.5 right-3.5 z-30">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="text-slate-500 hover:text-secondary h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectTab} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div ref={mainContentRef} className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto bg-[#F7F9F8]">
        <AdminHeader
          activeTabTitle={getTabTitle(activeTab)}
          onNavigateHome={activeTab !== "dashboard" ? () => handleSelectTab("dashboard") : undefined}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 p-5 sm:p-6 md:p-8 max-w-6xl w-full mx-auto">
          {activeTab === "dashboard" && <DashboardOverviewTab onNavigateTab={handleSelectTab} />}
          {activeTab === "pages" && <WebsitePagesTab />}
          {activeTab === "hero" && <HomepageHeroTab />}
          {activeTab === "stories" && <StoriesTab />}
          {activeTab === "gallery" && <GalleryTab />}
          {activeTab === "programs" && <ProgramsTab />}
          {activeTab === "centers" && <CentersTab />}
          {activeTab === "events" && <EventsTab />}
          {activeTab === "team" && <TeamTab />}
          {activeTab === "reports" && <ReportsTab />}
          {activeTab === "stats" && <StatsHeroTab />}
          {activeTab === "testimonials" && <TestimonialsTab />}
          {activeTab === "settings" && <SettingsTab />}
          {activeTab === "inquiries" && <InquiriesTab />}
          {activeTab === "sync" && <CloudSyncTab />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
