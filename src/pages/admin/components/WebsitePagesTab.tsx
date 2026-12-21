import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCMS } from "@/context/CMSContext";
import { defaultSiteContent, SiteContent } from "@/data/site-content";
import { Check, ExternalLink, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
} from "./adminStyles";
import { AdminConfirmDialog, AdminPageHeader } from "./AdminUI";
import {
  AboutPagePanel,
  HomePagePanel,
  ImpactPagePanel,
  ManifestoPagePanel,
  ProgramsPagePanel,
} from "./WebsitePagePanelsA";
import {
  CentersPagePanel,
  ChromePanel,
  ContactPagePanel,
  DonatePagePanel,
  EventsStoriesGalleryPanel,
  VolunteerPagePanel,
} from "./WebsitePagePanelsB";

type PageKey =
  | "home"
  | "about"
  | "manifesto"
  | "programs"
  | "impact"
  | "centers"
  | "media"
  | "volunteer"
  | "donate"
  | "contact"
  | "chrome";

const PAGE_TABS: { id: PageKey; label: string; route: string }[] = [
  { id: "home", label: "Home Page", route: "/" },
  { id: "about", label: "About Us", route: "/about" },
  { id: "manifesto", label: "Manifesto", route: "/about/manifesto" },
  { id: "programs", label: "Programs Page", route: "/programs" },
  { id: "impact", label: "Our Impact", route: "/impact" },
  { id: "centers", label: "Centers Page", route: "/centers" },
  { id: "media", label: "Events, Stories & Gallery", route: "/events" },
  { id: "volunteer", label: "Volunteer", route: "/volunteer" },
  { id: "donate", label: "Donate", route: "/donate" },
  { id: "contact", label: "Contact", route: "/contact" },
  { id: "chrome", label: "Menu & Footer", route: "/" },
];

export const WebsitePagesTab: React.FC = () => {
  const { siteContent, updateSiteContent } = useCMS();

  const [selectedPage, setSelectedPage] = useState<PageKey>("home");
  const [draft, setDraft] = useState<SiteContent>(siteContent);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  useEffect(() => {
    if (!isDirty) {
      setDraft(siteContent);
    }
  }, [siteContent, isDirty]);

  const handleUpdateSection = <K extends keyof SiteContent>(
    section: K,
    next: SiteContent[K]
  ) => {
    setIsDirty(true);
    setDraft((prev) => ({ ...prev, [section]: next }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const ok = await updateSiteContent(draft);
      if (ok) setIsDirty(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetCurrentPage = async () => {
    const next = { ...draft };
    if (selectedPage === "home") next.home = defaultSiteContent.home;
    if (selectedPage === "about") next.about = defaultSiteContent.about;
    if (selectedPage === "manifesto") next.manifesto = defaultSiteContent.manifesto;
    if (selectedPage === "programs") next.programsPage = defaultSiteContent.programsPage;
    if (selectedPage === "impact") next.impactPage = defaultSiteContent.impactPage;
    if (selectedPage === "centers") next.centersPage = defaultSiteContent.centersPage;
    if (selectedPage === "media") {
      next.eventsPage = defaultSiteContent.eventsPage;
      next.storiesPage = defaultSiteContent.storiesPage;
      next.galleryPage = defaultSiteContent.galleryPage;
    }
    if (selectedPage === "volunteer") next.volunteerPage = defaultSiteContent.volunteerPage;
    if (selectedPage === "donate") next.donatePage = defaultSiteContent.donatePage;
    if (selectedPage === "contact") next.contactPage = defaultSiteContent.contactPage;
    if (selectedPage === "chrome") next.chrome = defaultSiteContent.chrome;

    const ok = await updateSiteContent(next);
    if (ok) {
      setDraft(next);
      setIsDirty(false);
    }
    setShowResetModal(false);
  };

  const activeMeta = PAGE_TABS.find((t) => t.id === selectedPage) || PAGE_TABS[0];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Website Pages"
        description="Choose any page on your website below to edit its headlines, paragraphs, photos, and buttons"
        actions={
          <>
            <Link
              to={activeMeta.route}
              target="_blank"
              rel="noopener noreferrer"
              className={ADMIN_BTN_SECONDARY}
            >
              <span>Open {activeMeta.label}</span>
              <ExternalLink className="w-3.5 h-3.5 text-primary stroke-[1.8]" />
            </Link>
            <Button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className={ADMIN_BTN_PRIMARY}
            >
              <Save className="w-4 h-4 stroke-[1.8]" />
              <span>{isSaving ? "Saving..." : isDirty ? "Save Changes" : "Saved"}</span>
            </Button>
          </>
        }
      />

      {/* Page Selector Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {PAGE_TABS.map((tab) => {
          const isActive = selectedPage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedPage(tab.id)}
              className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-slate-600 hover:text-primary-dark hover:border-primary/40 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Selected Page Editor */}
      <div>
        {selectedPage === "home" && (
          <HomePagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "about" && (
          <AboutPagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "manifesto" && (
          <ManifestoPagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "programs" && (
          <ProgramsPagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "impact" && (
          <ImpactPagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "centers" && (
          <CentersPagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "media" && (
          <EventsStoriesGalleryPanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "volunteer" && (
          <VolunteerPagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "donate" && (
          <DonatePagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "contact" && (
          <ContactPagePanel content={draft} onUpdate={handleUpdateSection} />
        )}
        {selectedPage === "chrome" && (
          <ChromePanel content={draft} onUpdate={handleUpdateSection} />
        )}
      </div>

      {/* Bottom Save & Reset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => setShowResetModal(true)}
          className={ADMIN_BTN_SECONDARY}
        >
          <RotateCcw className="w-4 h-4 text-slate-500 stroke-[1.7]" />
          <span>Restore {activeMeta.label} Defaults</span>
        </Button>

        <Button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className={ADMIN_BTN_PRIMARY}
        >
          <Check className="w-4 h-4 stroke-[2]" />
          <span>{isSaving ? "Saving..." : "Save Changes"}</span>
        </Button>
      </div>

      <AdminConfirmDialog
        open={showResetModal}
        onOpenChange={setShowResetModal}
        title={`Restore Default Text for ${activeMeta.label}?`}
        description="This will reset all headlines, paragraphs, and lists on this page back to their original text."
        confirmLabel="Restore Defaults"
        tone="warning"
        onConfirm={handleResetCurrentPage}
      />
    </div>
  );
};
