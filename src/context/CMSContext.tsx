import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { safeAssetUrl, safeHref } from "@/lib/sanitize";
import { resolveBrandDisplayName } from "@/lib/brand";
import { storiesData as initialStories, testimonials as initialTestimonials, Story } from "@/data/stories";
import { galleryImages as initialGallery, GalleryImage } from "@/data/gallery";
import { allPrograms as initialPrograms, Program } from "@/data/programs";
import { impactStatsData as initialImpactStats } from "@/data/impact-stats";
import { centersData as initialCenters, Center, hydrateCenters, serializeCenters, toSupabaseCenterRow } from "@/data/centers";
import { SiteContent, defaultSiteContent, mergeSiteContent } from "@/data/site-content";
import collectiveTeamImage from "@/assets/team.jpeg";
import balaramImage from "@/assets/balaram.jpg";
import arunImage from "@/assets/arun.jpg";
import { toast } from "sonner";

export interface DynamicImpactStat {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface HomepageHero {
  title: string;
  highlightWord: string;
  description: string;
  image: string;
  primaryActionText: string;
  primaryActionHref: string;
  secondaryActionText: string;
  secondaryActionHref: string;
}

export interface DynamicTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  category?: string;
}

export interface SiteSettings {
  siteName: string;
  siteLogo: string;
  siteTagline: string;
  siteFavicon: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  ifscCode: string;
  branch: string;
  upiId: string;
  upiQrImage: string;
  taxExemption: string;
  contactEmail: string;
  contactPhone: string;
  whatsapp: string;
  address: string;
  announcementEnabled: boolean;
  announcementMessage: string;
  announcementLink: string;
}

export interface Inquiry {
  id: string;
  type: "contact" | "volunteer" | "donation_pledge";
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  data?: Record<string, unknown>;
  status: "new" | "in_progress" | "resolved";
  createdAt: string;
}

export interface DynamicTeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  category?: string;
}

export interface TransparencyReport {
  id: string;
  title: string;
  year: string;
  category: "Annual Impact" | "Financial Audit" | "Legal & 80G";
  fileUrl: string;
  fileSize?: string;
  description?: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  category: "Health Camp" | "Education Drive" | "Youth Summit" | "Elderly Care" | "Community Welfare";
  date: string;
  time?: string;
  location: string;
  centerName?: string;
  description: string;
  image?: string;
  status: "upcoming" | "completed" | "active";
  coordinatorName?: string;
  coordinatorContact?: string;
}

interface CMSContextType {
  stories: Story[];
  gallery: GalleryImage[];
  programs: Program[];
  impactStats: DynamicImpactStat[];
  testimonials: DynamicTestimonial[];
  homepageHero: HomepageHero;
  siteSettings: SiteSettings;
  siteContent: SiteContent;
  inquiries: Inquiry[];
  isCloudConnected: boolean;
  isSyncing: boolean;

  // Grassroots Centers CRUD
  centers: Center[];
  addCenter: (center: Center) => Promise<boolean>;
  updateCenter: (id: string, updated: Partial<Center>) => Promise<boolean>;
  deleteCenter: (id: string) => Promise<boolean>;

  // Leadership & Team CRUD
  teamMembers: DynamicTeamMember[];
  addTeamMember: (member: Omit<DynamicTeamMember, "id"> & { id?: string }) => Promise<boolean>;
  updateTeamMember: (id: string, updated: Partial<DynamicTeamMember>) => Promise<boolean>;
  deleteTeamMember: (id: string) => Promise<boolean>;

  // Transparency Reports CRUD
  reports: TransparencyReport[];
  addReport: (report: Omit<TransparencyReport, "id"> & { id?: string }) => Promise<boolean>;
  updateReport: (id: string, updated: Partial<TransparencyReport>) => Promise<boolean>;
  deleteReport: (id: string) => Promise<boolean>;

  // Community Events CRUD
  events: CommunityEvent[];
  addEvent: (event: Omit<CommunityEvent, "id"> & { id?: string }) => Promise<boolean>;
  updateEvent: (id: string, updated: Partial<CommunityEvent>) => Promise<boolean>;
  deleteEvent: (id: string) => Promise<boolean>;

  // Homepage Hero
  updateHomepageHero: (heroUpdate: Partial<HomepageHero>) => Promise<boolean>;

  // Story CRUD
  addStory: (story: Omit<Story, "id"> & { id?: string }) => Promise<boolean>;
  updateStory: (id: string, updated: Partial<Story>) => Promise<boolean>;
  deleteStory: (id: string) => Promise<boolean>;
  clearAllDemoStories: () => Promise<boolean>;
  restoreDemoStories: () => Promise<boolean>;

  // Gallery CRUD
  addGalleryImage: (img: GalleryImage) => Promise<boolean>;
  updateGalleryImage: (index: number, updated: Partial<GalleryImage>) => Promise<boolean>;
  deleteGalleryImage: (index: number) => Promise<boolean>;

  // Programs CRUD
  addProgram: (prog: Program) => Promise<boolean>;
  updateProgram: (id: string, updated: Partial<Program>) => Promise<boolean>;
  deleteProgram: (id: string) => Promise<boolean>;

  // Impact Stats
  updateImpactStat: (id: string, updated: Partial<DynamicImpactStat>) => Promise<boolean>;

  // Testimonials CRUD
  addTestimonial: (t: Omit<DynamicTestimonial, "id">) => Promise<boolean>;
  updateTestimonial: (id: string, updated: Partial<DynamicTestimonial>) => Promise<boolean>;
  deleteTestimonial: (id: string) => Promise<boolean>;

  // Site Settings & Page Content
  updateSiteSettings: (settings: Partial<SiteSettings>) => Promise<boolean>;
  updateSiteContent: (contentUpdate: Partial<SiteContent>) => Promise<boolean>;

  // Inquiries
  addInquiry: (inquiry: Omit<Inquiry, "id" | "status" | "createdAt">) => Promise<void>;
  updateInquiry: (id: string, updated: Partial<Inquiry>) => Promise<boolean>;
  updateInquiryStatus: (id: string, status: Inquiry["status"]) => Promise<boolean>;
  deleteInquiry: (id: string) => Promise<boolean>;

  // Backups & Maintenance
  exportDataJSON: () => string;
  importDataJSON: (jsonString: string) => Promise<boolean>;
  resetToDefaults: () => Promise<void>;
  syncWithCloud: () => Promise<void>;
}

const STORAGE_KEY = "suhrid_dynamic_cms_v2";
const LEGACY_STORAGE_KEY = "suhrid_dynamic_cms_v1";
const DELETED_STORIES_KEY = "suhrid_deleted_stories_v1";
const STORIES_MANAGED_KEY = "suhrid_stories_managed_v1";
const MANAGED_COLLECTIONS_KEY = "suhrid_managed_collections_v1";

function createUniqueId(prefix?: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return prefix ? `${prefix}-${crypto.randomUUID()}` : crypto.randomUUID();
  }
  const suffix = `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;
  return prefix ? `${prefix}-${suffix}` : suffix;
}

function assertSupabaseOk(error: { message: string } | null | undefined, label: string) {
  if (error) {
    throw new Error(`${label}: ${error.message}`);
  }
}

export const defaultHomepageHero: HomepageHero = {
  title: "Living.",
  highlightWord: "Intentional",
  description: "A group of young people who believe in being happy by sharing happiness with others. Serving others as worship.",
  image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
  primaryActionText: "Join the Movement",
  primaryActionHref: "/volunteer",
  secondaryActionText: "Learn Our Story",
  secondaryActionHref: "/about",
};

const defaultSettings: SiteSettings = {
  siteName: "Chirosuhrid Foundation",
  siteLogo: "",
  siteTagline: "Sharing happiness to create an empowered, self-reliant rural world.",
  siteFavicon: "/favicon.ico",
  bankName: "State Bank of India",
  accountName: "CHIROSUHRID FOUNDATION",
  accountNumber: "42109876543",
  ifscCode: "SBIN0001234",
  branch: "Kolkata Main Branch",
  upiId: "suhrid@sbi",
  upiQrImage: "",
  taxExemption: "80G Certified — 50% Tax Relief on all donations (Reg: AAATC0000PF20231)",
  contactEmail: "contact@suhrid.org",
  contactPhone: "+91 97327 34055",
  whatsapp: "+91 97327 34055",
  address: "Kolkata, West Bengal, India",
  announcementEnabled: false,
  announcementMessage: "Welcome to Chirosuhrid! Join our community mission to bring education and health to all.",
  announcementLink: "/impact",
};

const defaultDynamicStats: DynamicImpactStat[] = initialImpactStats.map((st, idx) => ({
  id: `stat-${idx + 1}`,
  value: st.value,
  label: st.label,
  iconName:
    idx === 0 ? "TrendingUp" : idx === 1 ? "Heart" : idx === 2 ? "Users" : "Briefcase",
}));

const defaultDynamicTestimonials: DynamicTestimonial[] = initialTestimonials.map((t, idx) => ({
  id: `testim-${idx + 1}`,
  ...t,
}));

const defaultTeamMembers: DynamicTeamMember[] = [
  {
    id: "team-1",
    name: "Our Team.",
    role: "Core Collective",
    image: collectiveTeamImage,
    bio: "A collective of dedicated young minds working toward transformative impact across rural Bengal.",
    category: "Leadership",
  },
  {
    id: "team-2",
    name: "Balaram Das Adhikary",
    role: "Director",
    image: balaramImage,
    bio: "Driving strategic initiatives, student mentorship, and community engagement.",
    category: "Director",
  },
  {
    id: "team-3",
    name: "Arun Tarai",
    role: "Director",
    image: arunImage,
    bio: "Managing grassroots operations, artisan marketplace, and rural growth programs.",
    category: "Director",
  },
];

const defaultReports: TransparencyReport[] = [
  {
    id: "rep-1",
    title: "Annual Impact & Transparency Report 2023-2024",
    year: "2023-2024",
    category: "Annual Impact",
    fileUrl: "/suhrid-impact-report.xlsx",
    fileSize: "1.2 MB",
    description: "Detailed analytics on SUGYAN scholarships, elderly medical care, and village education centers.",
  },
  {
    id: "rep-2",
    title: "Statutory Audited Financial Statements",
    year: "2022-2023",
    category: "Financial Audit",
    fileUrl: "/suhrid-impact-report.xlsx",
    fileSize: "850 KB",
    description: "Auditor balance sheet, income & expenditure account, and receipt-payment schedules.",
  },
];

const defaultEvents: CommunityEvent[] = [
  {
    id: "evt-1",
    title: "Comprehensive Eye Clinic & Health Camp",
    category: "Health Camp",
    date: "Upcoming Sunday, 9:00 AM",
    time: "09:00 AM - 04:00 PM",
    location: "Midnapore Center, Paschim Medinipur",
    centerName: "Midnapore Center",
    description: "Free vision screening, cataract detection, doctor consultations, and essential medicine distribution for rural families.",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=2070&auto=format&fit=crop",
    status: "upcoming",
    coordinatorName: "Arun Tarai",
    coordinatorContact: "+91 97327 34055",
  },
  {
    id: "evt-2",
    title: "Yuva Sammelan 2024 - Youth Leadership Summit",
    category: "Youth Summit",
    date: "November 24, 2024",
    time: "10:00 AM - 05:00 PM",
    location: "Narsa Center, Paschim Medinipur",
    centerName: "Narsa Center",
    description: "Annual gathering of student scholars and mentors exploring character building, competitive exam prep, and community service.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1170&auto=format&fit=crop",
    status: "completed",
    coordinatorName: "Balaram Das Adhikary",
    coordinatorContact: "+91 97327 34055",
  },
  {
    id: "evt-3",
    title: "SRICHARANESHU - Winter Warmth & Ration Drive",
    category: "Elderly Care",
    date: "December 15, 2024",
    time: "11:00 AM - 03:00 PM",
    location: "Gama Center, Purba Medinipur",
    centerName: "Gama Center",
    description: "Distributing warm blankets, winter garments, and monthly nutritious rations to elderly village residents.",
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop",
    status: "completed",
    coordinatorName: "Subhendu Maity",
    coordinatorContact: "+91 97327 34055",
  },
];

interface CachedCMS {
  stories?: Story[];
  gallery?: GalleryImage[];
  programs?: Program[];
  impactStats?: DynamicImpactStat[];
  testimonials?: DynamicTestimonial[];
  homepageHero?: HomepageHero;
  siteSettings?: Partial<SiteSettings>;
  siteContent?: Partial<SiteContent>;
  centers?: unknown[];
  teamMembers?: DynamicTeamMember[];
  reports?: TransparencyReport[];
  events?: CommunityEvent[];
}

function readCachedCMS(): CachedCMS | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    // Strip legacy inquiry PII if present from earlier app versions
    if ("inquiries" in parsed) {
      delete parsed.inquiries;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed as CachedCMS;
  } catch {
    return null;
  }
}

function readStringArrayStorage(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function sanitizeHomepageHero(raw: Partial<HomepageHero>): HomepageHero {
  return {
    title: typeof raw.title === "string" ? raw.title : defaultHomepageHero.title,
    highlightWord: typeof raw.highlightWord === "string" ? raw.highlightWord : defaultHomepageHero.highlightWord,
    description: typeof raw.description === "string" ? raw.description : defaultHomepageHero.description,
    image: safeAssetUrl(raw.image, { allowImageDataUrl: true, fallback: defaultHomepageHero.image }),
    primaryActionText:
      typeof raw.primaryActionText === "string" ? raw.primaryActionText : defaultHomepageHero.primaryActionText,
    primaryActionHref: safeHref(raw.primaryActionHref, { fallback: "/volunteer" }),
    secondaryActionText:
      typeof raw.secondaryActionText === "string" ? raw.secondaryActionText : defaultHomepageHero.secondaryActionText,
    secondaryActionHref: safeHref(raw.secondaryActionHref, { fallback: "/about" }),
  };
}

function normalizeTeamDefaults(list: DynamicTeamMember[]): DynamicTeamMember[] {
  const legacyStockById: Record<string, string> = {
    "team-1": "photo-1529156069898-49953e39b3ac",
    "team-2": "photo-1534528741775-53994a69daeb",
    "team-3": "photo-1507003211169-0a1dd7228f2d",
  };
  const localById: Record<string, string> = {
    "team-1": collectiveTeamImage,
    "team-2": balaramImage,
    "team-3": arunImage,
  };
  return list.map((m) => {
    const stockHint = legacyStockById[m.id];
    if (stockHint && typeof m.image === "string" && m.image.includes(stockHint)) {
      return { ...m, image: localById[m.id] };
    }
    return m;
  });
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const isCloudConnected = isSupabaseConfigured();
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const initialCache = useRef<CachedCMS | null>(readCachedCMS()).current;

  const [deletedStoryIds, setDeletedStoryIds] = useState<string[]>(() =>
    readStringArrayStorage(DELETED_STORIES_KEY)
  );
  const deletedStoryIdsRef = useRef<string[]>(deletedStoryIds);
  deletedStoryIdsRef.current = deletedStoryIds;

  const [managedCollections, setManagedCollections] = useState<string[]>(() =>
    readStringArrayStorage(MANAGED_COLLECTIONS_KEY)
  );
  const managedCollectionsRef = useRef<string[]>(managedCollections);
  managedCollectionsRef.current = managedCollections;

  const [stories, setStories] = useState<Story[]>(() => {
    if (Array.isArray(initialCache?.stories)) return initialCache.stories;
    const delIds = readStringArrayStorage(DELETED_STORIES_KEY);
    return initialStories.filter((s) => !delIds.includes(s.id));
  });

  const [gallery, setGallery] = useState<GalleryImage[]>(() =>
    Array.isArray(initialCache?.gallery)
      ? initialCache.gallery.map((g, idx) => ({ ...g, id: g.id || `gal-cached-${idx}` }))
      : initialGallery
  );

  const [programs, setPrograms] = useState<Program[]>(() =>
    Array.isArray(initialCache?.programs)
      ? initialCache.programs.map((p, idx) => ({
          ...p,
          id: p.id || p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || `prog-${idx}`,
        }))
      : initialPrograms
  );

  const [impactStats, setImpactStats] = useState<DynamicImpactStat[]>(() =>
    Array.isArray(initialCache?.impactStats) ? initialCache.impactStats : defaultDynamicStats
  );

  const [testimonials, setTestimonials] = useState<DynamicTestimonial[]>(() =>
    Array.isArray(initialCache?.testimonials) ? initialCache.testimonials : defaultDynamicTestimonials
  );

  const [homepageHero, setHomepageHero] = useState<HomepageHero>(() =>
    initialCache?.homepageHero?.image
      ? sanitizeHomepageHero(initialCache.homepageHero)
      : defaultHomepageHero
  );

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() =>
    initialCache?.siteSettings
      ? { ...defaultSettings, ...initialCache.siteSettings }
      : defaultSettings
  );

  const [siteContent, setSiteContent] = useState<SiteContent>(() =>
    initialCache?.siteContent ? mergeSiteContent(initialCache.siteContent) : defaultSiteContent
  );

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  const [centers, setCenters] = useState<Center[]>(() =>
    Array.isArray(initialCache?.centers) ? hydrateCenters(initialCache.centers) : initialCenters
  );

  const [teamMembers, setTeamMembers] = useState<DynamicTeamMember[]>(() =>
    Array.isArray(initialCache?.teamMembers)
      ? normalizeTeamDefaults(initialCache.teamMembers)
      : defaultTeamMembers
  );

  const [reports, setReports] = useState<TransparencyReport[]>(() =>
    Array.isArray(initialCache?.reports) ? initialCache.reports : defaultReports
  );

  const [events, setEvents] = useState<CommunityEvent[]>(() =>
    Array.isArray(initialCache?.events) ? initialCache.events : defaultEvents
  );

  // Persist non-PII CMS state to localStorage (never persist inquiries)
  const saveToLocalCache = useCallback(
    (
      overrides?: Partial<{
        stories: Story[];
        gallery: GalleryImage[];
        programs: Program[];
        impactStats: DynamicImpactStat[];
        testimonials: DynamicTestimonial[];
        homepageHero: HomepageHero;
        siteSettings: SiteSettings;
        siteContent: SiteContent;
        centers: Center[];
        teamMembers: DynamicTeamMember[];
        reports: TransparencyReport[];
        events: CommunityEvent[];
      }>
    ) => {
      try {
        const dataToSave = {
          stories: overrides?.stories ?? stories,
          gallery: overrides?.gallery ?? gallery,
          programs: overrides?.programs ?? programs,
          impactStats: overrides?.impactStats ?? impactStats,
          testimonials: overrides?.testimonials ?? testimonials,
          homepageHero: overrides?.homepageHero ?? homepageHero,
          siteSettings: overrides?.siteSettings ?? siteSettings,
          siteContent: overrides?.siteContent ?? siteContent,
          centers: serializeCenters(overrides?.centers ?? centers),
          teamMembers: overrides?.teamMembers ?? teamMembers,
          reports: overrides?.reports ?? reports,
          events: overrides?.events ?? events,
          savedAt: new Date().toISOString(),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
      } catch (err) {
        console.warn("Could not write local CMS cache (storage quota or disabled):", err);
      }
    },
    [
      stories,
      gallery,
      programs,
      impactStats,
      testimonials,
      homepageHero,
      siteSettings,
      siteContent,
      centers,
      teamMembers,
      reports,
      events,
    ]
  );

  const markCollectionManaged = useCallback(
    async (collectionName: string) => {
      if (managedCollectionsRef.current.includes(collectionName)) return;
      const next = Array.from(new Set([...managedCollectionsRef.current, collectionName]));
      managedCollectionsRef.current = next;
      setManagedCollections(next);
      try {
        localStorage.setItem(MANAGED_COLLECTIONS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      if (isCloudConnected && supabase && isAuthenticated) {
        await supabase.from("site_settings").upsert([
          { key: "cms_managed_collections", value: next },
        ]);
      }
    },
    [isCloudConnected, isAuthenticated]
  );

  // Supabase Cloud Sync
  const syncWithCloud = useCallback(async () => {
    if (!isCloudConnected || !supabase) return;
    setIsSyncing(true);
    try {
      let remoteDeletedStories = deletedStoryIdsRef.current;
      let remoteManaged = managedCollectionsRef.current;
      let fallbackCmsCenters: unknown[] | null = null;
      let fallbackCmsTeam: DynamicTeamMember[] | null = null;
      let fallbackCmsReports: TransparencyReport[] | null = null;
      let fallbackCmsEvents: CommunityEvent[] | null = null;

      let nextStories = stories;
      let nextGallery = gallery;
      let nextPrograms = programs;
      let nextImpactStats = impactStats;
      let nextTestimonials = testimonials;
      let nextHomepageHero = homepageHero;
      let nextSiteSettings = siteSettings;
      let nextSiteContent = siteContent;
      let nextCenters = centers;
      let nextTeamMembers = teamMembers;
      let nextReports = reports;
      let nextEvents = events;

      // 1. Site Settings & CMS JSON settings
      const { data: dbSettings, error: settingsErr } = await supabase.from("site_settings").select("*");
      if (!settingsErr && Array.isArray(dbSettings) && dbSettings.length > 0) {
        const mergedSettings = { ...defaultSettings };
        dbSettings.forEach((item) => {
          if (item.key === "cms_deleted_stories" && Array.isArray(item.value)) {
            remoteDeletedStories = Array.from(new Set([...remoteDeletedStories, ...item.value]));
            deletedStoryIdsRef.current = remoteDeletedStories;
            setDeletedStoryIds(remoteDeletedStories);
            localStorage.setItem(DELETED_STORIES_KEY, JSON.stringify(remoteDeletedStories));
          } else if (item.key === "cms_managed_collections" && Array.isArray(item.value)) {
            remoteManaged = Array.from(new Set([...remoteManaged, ...item.value]));
            managedCollectionsRef.current = remoteManaged;
            setManagedCollections(remoteManaged);
            localStorage.setItem(MANAGED_COLLECTIONS_KEY, JSON.stringify(remoteManaged));
          } else if (item.key === "branding_info" && item.value) {
            if (item.value.siteName !== undefined) mergedSettings.siteName = item.value.siteName;
            if (item.value.siteLogo !== undefined) mergedSettings.siteLogo = item.value.siteLogo;
            if (item.value.siteTagline !== undefined) mergedSettings.siteTagline = item.value.siteTagline;
            if (item.value.siteFavicon !== undefined) mergedSettings.siteFavicon = item.value.siteFavicon;
          } else if (item.key === "donation_info" && item.value) {
            Object.assign(mergedSettings, item.value);
          } else if (item.key === "contact_info" && item.value) {
            if (item.value.email) mergedSettings.contactEmail = item.value.email;
            if (item.value.phone) mergedSettings.contactPhone = item.value.phone;
            if (item.value.whatsapp) mergedSettings.whatsapp = item.value.whatsapp;
            if (item.value.address) mergedSettings.address = item.value.address;
          } else if (item.key === "announcement" && item.value) {
            mergedSettings.announcementEnabled = !!item.value.enabled;
            mergedSettings.announcementMessage = item.value.message || "";
            mergedSettings.announcementLink = item.value.link || "";
          } else if (item.key === "homepage_hero" && item.value) {
            nextHomepageHero = sanitizeHomepageHero(item.value);
            setHomepageHero(nextHomepageHero);
          } else if (item.key === "site_content" && item.value) {
            nextSiteContent = mergeSiteContent(item.value);
            setSiteContent(nextSiteContent);
          } else if (item.key === "cms_centers" && Array.isArray(item.value)) {
            fallbackCmsCenters = item.value;
          } else if (item.key === "cms_team" && Array.isArray(item.value)) {
            fallbackCmsTeam = item.value;
          } else if (item.key === "cms_reports" && Array.isArray(item.value)) {
            fallbackCmsReports = item.value;
          } else if (item.key === "cms_events" && Array.isArray(item.value)) {
            fallbackCmsEvents = item.value;
          }
        });
        nextSiteSettings = mergedSettings;
        setSiteSettings(mergedSettings);
      }

      // 2. Stories
      const { data: dbStories, error: storiesErr } = await supabase
        .from("stories")
        .select("*")
        .order("created_at", { ascending: false });
      if (!storiesErr && Array.isArray(dbStories)) {
        if (dbStories.length > 0) {
          nextStories = dbStories.filter((s) => !remoteDeletedStories.includes(s.id));
        } else {
          const isManaged =
            remoteDeletedStories.length > 0 ||
            remoteManaged.includes("stories") ||
            localStorage.getItem(STORIES_MANAGED_KEY) === "true";
          nextStories = isManaged
            ? []
            : initialStories.filter((s) => !remoteDeletedStories.includes(s.id));
        }
        setStories(nextStories);
      }

      // 3. Gallery
      const { data: dbGallery, error: galleryErr } = await supabase
        .from("gallery")
        .select("*")
        .order("created_at", { ascending: false });
      if (!galleryErr && Array.isArray(dbGallery)) {
        if (dbGallery.length > 0 || remoteManaged.includes("gallery")) {
          nextGallery = dbGallery.map((g, idx) => ({
            id: g.id ? String(g.id) : `gal-db-${idx}`,
            src: String(g.src),
            title: String(g.title),
            category: String(g.category || "All"),
            size: (g.size as GalleryImage["size"]) || "medium",
          }));
          setGallery(nextGallery);
        }
      }

      // 4. Programs
      const { data: dbPrograms, error: programsErr } = await supabase.from("programs").select("*");
      if (!programsErr && Array.isArray(dbPrograms)) {
        if (dbPrograms.length > 0 || remoteManaged.includes("programs")) {
          nextPrograms = dbPrograms.map((p, idx) => ({
            id: String(p.id || p.title?.toLowerCase().replace(/[^a-z0-9]+/g, "-") || `prog-${idx}`),
            title: String(p.title),
            label: p.label ? String(p.label) : undefined,
            metric: p.metric ? String(p.metric) : undefined,
            description: String(p.description),
            image: p.image ? String(p.image) : undefined,
            href: p.href ? String(p.href) : undefined,
            tag: p.tag ? String(p.tag) : undefined,
          }));
          setPrograms(nextPrograms);
        }
      }

      // 5. Impact Stats
      const { data: dbStats, error: statsErr } = await supabase
        .from("impact_stats")
        .select("*")
        .order("order_index", { ascending: true });
      if (!statsErr && Array.isArray(dbStats) && dbStats.length > 0) {
        nextImpactStats = dbStats.map((st: Record<string, unknown>) => ({
          id: String(st.id),
          value: String(st.value),
          label: String(st.label),
          iconName: String(st.iconName || st.icon_name || "TrendingUp"),
        }));
        setImpactStats(nextImpactStats);
      }

      // 6. Testimonials
      const { data: dbTestimonials, error: testimonialsErr } = await supabase
        .from("testimonials")
        .select("*");
      if (!testimonialsErr && Array.isArray(dbTestimonials)) {
        if (dbTestimonials.length > 0 || remoteManaged.includes("testimonials")) {
          nextTestimonials = dbTestimonials;
          setTestimonials(nextTestimonials);
        }
      }

      // 7. Inquiries (admin-only — avoid anonymous queries and PII leakage)
      if (isAuthenticated) {
        const { data: dbInquiries, error: inqErr } = await supabase
          .from("inquiries")
          .select("*")
          .order("created_at", { ascending: false });
        if (!inqErr && Array.isArray(dbInquiries)) {
          setInquiries(
            dbInquiries.map((inq) => ({
              id: inq.id,
              type: inq.type,
              name: inq.name,
              email: inq.email,
              phone: inq.phone,
              message: inq.message,
              data: inq.data,
              status: inq.status,
              createdAt: inq.created_at,
            }))
          );
        }
      } else {
        setInquiries([]);
      }

      // 8. Centers (prefer dedicated table; fall back to cms_centers JSON if needed)
      const { data: dbCenters, error: centersErr } = await supabase.from("centers").select("*");
      if (!centersErr && Array.isArray(dbCenters) && (dbCenters.length > 0 || remoteManaged.includes("centers"))) {
        nextCenters = dbCenters.length > 0 ? hydrateCenters(dbCenters) : [];
        setCenters(nextCenters);
      } else if (fallbackCmsCenters) {
        nextCenters = hydrateCenters(fallbackCmsCenters);
        setCenters(nextCenters);
      }

      // 9. Team Members (prefer dedicated table; fall back to cms_team JSON)
      const { data: dbTeam, error: teamErr } = await supabase.from("team_members").select("*");
      if (!teamErr && Array.isArray(dbTeam) && (dbTeam.length > 0 || remoteManaged.includes("teamMembers"))) {
        nextTeamMembers = normalizeTeamDefaults(dbTeam);
        setTeamMembers(nextTeamMembers);
      } else if (fallbackCmsTeam) {
        nextTeamMembers = normalizeTeamDefaults(fallbackCmsTeam);
        setTeamMembers(nextTeamMembers);
      }

      // 10. Reports (prefer dedicated table; fall back to cms_reports JSON)
      const { data: dbReports, error: reportsErr } = await supabase.from("reports").select("*");
      if (!reportsErr && Array.isArray(dbReports) && (dbReports.length > 0 || remoteManaged.includes("reports"))) {
        nextReports = dbReports.map((r: Record<string, unknown>) => ({
          id: String(r.id),
          title: String(r.title),
          year: String(r.year),
          category: r.category as TransparencyReport["category"],
          fileUrl: String(r.file_url || r.fileUrl),
          fileSize: r.file_size ? String(r.file_size) : r.fileSize ? String(r.fileSize) : undefined,
          description: r.description ? String(r.description) : undefined,
        }));
        setReports(nextReports);
      } else if (fallbackCmsReports) {
        nextReports = fallbackCmsReports;
        setReports(nextReports);
      }

      // 11. Events (prefer dedicated table; fall back to cms_events JSON)
      const { data: dbEvents, error: eventsErr } = await supabase.from("events").select("*");
      if (!eventsErr && Array.isArray(dbEvents) && (dbEvents.length > 0 || remoteManaged.includes("events"))) {
        nextEvents = dbEvents.map((evt: Record<string, unknown>) => ({
          id: String(evt.id),
          title: String(evt.title),
          category: evt.category as CommunityEvent["category"],
          date: String(evt.date),
          time: evt.time ? String(evt.time) : undefined,
          location: String(evt.location),
          centerName: evt.center_name
            ? String(evt.center_name)
            : evt.centerName
            ? String(evt.centerName)
            : undefined,
          description: String(evt.description || ""),
          image: evt.image ? String(evt.image) : undefined,
          status: (evt.status as CommunityEvent["status"]) || "upcoming",
          coordinatorName: evt.coordinator_name
            ? String(evt.coordinator_name)
            : evt.coordinatorName
            ? String(evt.coordinatorName)
            : undefined,
          coordinatorContact: evt.coordinator_contact
            ? String(evt.coordinator_contact)
            : evt.coordinatorContact
            ? String(evt.coordinatorContact)
            : undefined,
        }));
        setEvents(nextEvents);
      } else if (fallbackCmsEvents) {
        nextEvents = fallbackCmsEvents;
        setEvents(nextEvents);
      }

      saveToLocalCache({
        stories: nextStories,
        gallery: nextGallery,
        programs: nextPrograms,
        impactStats: nextImpactStats,
        testimonials: nextTestimonials,
        homepageHero: nextHomepageHero,
        siteSettings: nextSiteSettings,
        siteContent: nextSiteContent,
        centers: nextCenters,
        teamMembers: nextTeamMembers,
        reports: nextReports,
        events: nextEvents,
      });
    } catch (err) {
      console.warn("Could not sync from Supabase cloud (running with local cache):", err);
    } finally {
      setIsSyncing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCloudConnected, isAuthenticated]);

  useEffect(() => {
    if (isCloudConnected) {
      void syncWithCloud();
    } else if (!isAuthenticated) {
      setInquiries([]);
    }
  }, [isCloudConnected, isAuthenticated, syncWithCloud]);

  // Dynamically synchronize Favicon and Document Title
  useEffect(() => {
    if (siteSettings.siteFavicon) {
      const safeIcon = safeAssetUrl(siteSettings.siteFavicon, {
        allowImageDataUrl: true,
        fallback: "/favicon.ico",
      });
      let link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = safeIcon;
    }
    const resolvedTitleName = resolveBrandDisplayName(siteSettings.siteName);
    if (resolvedTitleName) {
      document.title = siteSettings.siteTagline
        ? `${resolvedTitleName} — ${siteSettings.siteTagline}`
        : resolvedTitleName;
    }
  }, [siteSettings.siteFavicon, siteSettings.siteName, siteSettings.siteTagline]);

  // ================= HOMEPAGE HERO UPDATE =================
  const updateHomepageHero = async (heroUpdate: Partial<HomepageHero>): Promise<boolean> => {
    const updated = sanitizeHomepageHero({ ...homepageHero, ...heroUpdate });
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("site_settings").upsert([
          { key: "homepage_hero", value: updated },
        ]);
        assertSupabaseOk(error, "Could not update Home Banner");
      }
      setHomepageHero(updated);
      saveToLocalCache({ homepageHero: updated });
      toast.success("Homepage photo & text updated successfully!");
      return true;
    } catch (err) {
      toast.error("Failed to save Home Banner", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= STORIES CRUD =================
  const addStory = async (newStoryData: Omit<Story, "id"> & { id?: string }): Promise<boolean> => {
    const slug =
      newStoryData.id ||
      `${newStoryData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")}-${Date.now().toString().slice(-4)}`;
    const fullStory: Story = {
      ...newStoryData,
      id: slug,
      image: safeAssetUrl(newStoryData.image, { allowImageDataUrl: true }),
    };

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("stories").insert([fullStory]);
        assertSupabaseOk(error, "Could not publish story");
      }
      const updatedList = [fullStory, ...stories];
      setStories(updatedList);
      saveToLocalCache({ stories: updatedList });
      toast.success("Story added successfully!");
      return true;
    } catch (err) {
      toast.error("Failed to publish story", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateStory = async (id: string, updatedFields: Partial<Story>): Promise<boolean> => {
    const sanitizedFields =
      updatedFields.image !== undefined
        ? { ...updatedFields, image: safeAssetUrl(updatedFields.image, { allowImageDataUrl: true }) }
        : updatedFields;

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("stories").update(sanitizedFields).eq("id", id);
        assertSupabaseOk(error, "Could not update story");
      }
      const updatedList = stories.map((s) => (s.id === id ? { ...s, ...sanitizedFields } : s));
      setStories(updatedList);
      saveToLocalCache({ stories: updatedList });
      toast.success("Story updated successfully!");
      return true;
    } catch (err) {
      toast.error("Failed to update story", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteStory = async (id: string): Promise<boolean> => {
    const newDeletedIds = Array.from(new Set([...deletedStoryIdsRef.current, id]));
    try {
      if (isCloudConnected && supabase) {
        const { error: delErr } = await supabase.from("stories").delete().eq("id", id);
        assertSupabaseOk(delErr, "Could not delete story");
        const { error: setErr } = await supabase.from("site_settings").upsert({
          key: "cms_deleted_stories",
          value: newDeletedIds,
        });
        assertSupabaseOk(setErr, "Could not record deleted story");
      }
      const updatedList = stories.filter((s) => s.id !== id);
      setStories(updatedList);
      deletedStoryIdsRef.current = newDeletedIds;
      setDeletedStoryIds(newDeletedIds);
      localStorage.setItem(DELETED_STORIES_KEY, JSON.stringify(newDeletedIds));
      localStorage.setItem(STORIES_MANAGED_KEY, "true");
      await markCollectionManaged("stories");
      saveToLocalCache({ stories: updatedList });
      toast.success("Story deleted");
      return true;
    } catch (err) {
      toast.error("Failed to delete story", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const clearAllDemoStories = async (): Promise<boolean> => {
    const demoIds = ["priya-journey", "lakshmi-relief", "ramesh-entrepreneur", "digital-literacy"];
    const newDeletedIds = Array.from(new Set([...deletedStoryIdsRef.current, ...demoIds]));
    try {
      if (isCloudConnected && supabase) {
        const { error: delErr } = await supabase.from("stories").delete().in("id", demoIds);
        assertSupabaseOk(delErr, "Could not remove sample stories");
        const { error: setErr } = await supabase.from("site_settings").upsert({
          key: "cms_deleted_stories",
          value: newDeletedIds,
        });
        assertSupabaseOk(setErr, "Could not save demo removal state");
      }
      const updatedList = stories.filter((s) => !demoIds.includes(s.id));
      setStories(updatedList);
      deletedStoryIdsRef.current = newDeletedIds;
      setDeletedStoryIds(newDeletedIds);
      localStorage.setItem(DELETED_STORIES_KEY, JSON.stringify(newDeletedIds));
      localStorage.setItem(STORIES_MANAGED_KEY, "true");
      await markCollectionManaged("stories");
      saveToLocalCache({ stories: updatedList });
      toast.success("All sample demo stories removed");
      return true;
    } catch (err) {
      toast.error("Failed to remove sample stories", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const restoreDemoStories = async (): Promise<boolean> => {
    try {
      if (isCloudConnected && supabase) {
        const { error: setErr } = await supabase.from("site_settings").upsert({
          key: "cms_deleted_stories",
          value: [],
        });
        assertSupabaseOk(setErr, "Could not restore demo stories");
        const { error: insErr } = await supabase.from("stories").upsert(initialStories);
        assertSupabaseOk(insErr, "Could not re-seed demo stories");
      }
      deletedStoryIdsRef.current = [];
      setDeletedStoryIds([]);
      localStorage.removeItem(DELETED_STORIES_KEY);
      localStorage.removeItem(STORIES_MANAGED_KEY);

      const demoIds = new Set(initialStories.map((s) => s.id));
      const nonDemo = stories.filter((s) => !demoIds.has(s.id));
      const merged = [...initialStories, ...nonDemo];
      setStories(merged);
      saveToLocalCache({ stories: merged });
      toast.success("Demo stories restored");
      return true;
    } catch (err) {
      toast.error("Failed to restore sample stories", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= GALLERY CRUD =================
  const addGalleryImage = async (newImg: GalleryImage): Promise<boolean> => {
    const record: GalleryImage = {
      ...newImg,
      id: newImg.id || createUniqueId("gal"),
      src: safeAssetUrl(newImg.src, { allowImageDataUrl: true }),
    };

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("gallery").insert([
          {
            id: record.id,
            src: record.src,
            title: record.title,
            category: record.category,
            size: record.size || "medium",
          },
        ]);
        assertSupabaseOk(error, "Could not add gallery photo");
      }
      const updatedList = [record, ...gallery];
      setGallery(updatedList);
      saveToLocalCache({ gallery: updatedList });
      await markCollectionManaged("gallery");
      toast.success("Image added to gallery!");
      return true;
    } catch (err) {
      toast.error("Failed to add gallery photo", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateGalleryImage = async (index: number, updatedFields: Partial<GalleryImage>): Promise<boolean> => {
    const target = gallery[index];
    if (!target) return false;
    const sanitized =
      updatedFields.src !== undefined
        ? { ...updatedFields, src: safeAssetUrl(updatedFields.src, { allowImageDataUrl: true }) }
        : updatedFields;

    try {
      if (isCloudConnected && supabase) {
        const payload: Record<string, unknown> = {};
        if (sanitized.title !== undefined) payload.title = sanitized.title;
        if (sanitized.category !== undefined) payload.category = sanitized.category;
        if (sanitized.src !== undefined) payload.src = sanitized.src;
        if (sanitized.size !== undefined) payload.size = sanitized.size;

        const query = target.id && !target.id.startsWith("gal-cached-")
          ? supabase.from("gallery").update(payload).eq("id", target.id)
          : supabase.from("gallery").update(payload).eq("src", target.src);
        const { error } = await query;
        assertSupabaseOk(error, "Could not update gallery photo");
      }
      const updatedList = gallery.map((item, i) => (i === index ? { ...item, ...sanitized } : item));
      setGallery(updatedList);
      saveToLocalCache({ gallery: updatedList });
      await markCollectionManaged("gallery");
      toast.success("Gallery item updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update gallery photo", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteGalleryImage = async (index: number): Promise<boolean> => {
    const target = gallery[index];
    if (!target) return false;

    try {
      if (isCloudConnected && supabase) {
        const query = target.id && !target.id.startsWith("gal-cached-")
          ? supabase.from("gallery").delete().eq("id", target.id)
          : supabase.from("gallery").delete().eq("src", target.src);
        const { error } = await query;
        assertSupabaseOk(error, "Could not remove gallery photo");
      }
      const updatedList = gallery.filter((_, i) => i !== index);
      setGallery(updatedList);
      saveToLocalCache({ gallery: updatedList });
      await markCollectionManaged("gallery");
      toast.success("Image removed from gallery");
      return true;
    } catch (err) {
      toast.error("Failed to remove gallery photo", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= PROGRAMS CRUD =================
  const addProgram = async (prog: Program): Promise<boolean> => {
    const id = prog.id || prog.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || createUniqueId("prog");
    const newProg: Program = {
      ...prog,
      id,
      image: prog.image ? safeAssetUrl(prog.image, { allowImageDataUrl: true }) : "",
      href: safeHref(prog.href, { fallback: "/programs" }),
    };

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("programs").insert([newProg]);
        assertSupabaseOk(error, "Could not add program");
      }
      const updatedList = [...programs, newProg];
      setPrograms(updatedList);
      saveToLocalCache({ programs: updatedList });
      await markCollectionManaged("programs");
      toast.success("Program added successfully!");
      return true;
    } catch (err) {
      toast.error("Failed to add program", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateProgram = async (id: string, updatedFields: Partial<Program>): Promise<boolean> => {
    const sanitized: Partial<Program> = { ...updatedFields };
    if (sanitized.image !== undefined) {
      sanitized.image = safeAssetUrl(sanitized.image, { allowImageDataUrl: true });
    }
    if (sanitized.href !== undefined) {
      sanitized.href = safeHref(sanitized.href, { fallback: "/programs" });
    }

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("programs").update(sanitized).eq("id", id);
        assertSupabaseOk(error, "Could not update program");
      }
      const updatedList = programs.map((p) => (p.id === id ? { ...p, ...sanitized } : p));
      setPrograms(updatedList);
      saveToLocalCache({ programs: updatedList });
      await markCollectionManaged("programs");
      toast.success("Program updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update program", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteProgram = async (id: string): Promise<boolean> => {
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("programs").delete().eq("id", id);
        assertSupabaseOk(error, "Could not delete program");
      }
      const updatedList = programs.filter((p) => p.id !== id);
      setPrograms(updatedList);
      saveToLocalCache({ programs: updatedList });
      await markCollectionManaged("programs");
      toast.success("Program deleted");
      return true;
    } catch (err) {
      toast.error("Failed to delete program", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= IMPACT STATS =================
  const updateImpactStat = async (id: string, updatedFields: Partial<DynamicImpactStat>): Promise<boolean> => {
    try {
      if (isCloudConnected && supabase) {
        const dbPayload: Record<string, unknown> = {};
        if (updatedFields.value !== undefined) dbPayload.value = updatedFields.value;
        if (updatedFields.label !== undefined) dbPayload.label = updatedFields.label;
        if (updatedFields.iconName !== undefined) dbPayload.icon_name = updatedFields.iconName;
        const { error } = await supabase.from("impact_stats").update(dbPayload).eq("id", id);
        assertSupabaseOk(error, "Could not update impact stat");
      }
      const updatedList = impactStats.map((stat) => (stat.id === id ? { ...stat, ...updatedFields } : stat));
      setImpactStats(updatedList);
      saveToLocalCache({ impactStats: updatedList });
      toast.success("Impact stat updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update impact stat", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= TESTIMONIALS CRUD =================
  const addTestimonial = async (t: Omit<DynamicTestimonial, "id">): Promise<boolean> => {
    const newTestimonial: DynamicTestimonial = {
      ...t,
      id: createUniqueId("testim"),
    };
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("testimonials").insert([newTestimonial]);
        assertSupabaseOk(error, "Could not add quote");
      }
      const updatedList = [newTestimonial, ...testimonials];
      setTestimonials(updatedList);
      saveToLocalCache({ testimonials: updatedList });
      await markCollectionManaged("testimonials");
      toast.success("Testimonial added!");
      return true;
    } catch (err) {
      toast.error("Failed to add quote", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateTestimonial = async (id: string, updatedFields: Partial<DynamicTestimonial>): Promise<boolean> => {
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("testimonials").update(updatedFields).eq("id", id);
        assertSupabaseOk(error, "Could not update quote");
      }
      const updatedList = testimonials.map((t) => (t.id === id ? { ...t, ...updatedFields } : t));
      setTestimonials(updatedList);
      saveToLocalCache({ testimonials: updatedList });
      await markCollectionManaged("testimonials");
      toast.success("Testimonial updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update quote", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteTestimonial = async (id: string): Promise<boolean> => {
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("testimonials").delete().eq("id", id);
        assertSupabaseOk(error, "Could not delete quote");
      }
      const updatedList = testimonials.filter((t) => t.id !== id);
      setTestimonials(updatedList);
      saveToLocalCache({ testimonials: updatedList });
      await markCollectionManaged("testimonials");
      toast.success("Testimonial deleted");
      return true;
    } catch (err) {
      toast.error("Failed to delete quote", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= SITE SETTINGS =================
  const updateSiteSettings = async (settingsUpdate: Partial<SiteSettings>): Promise<boolean> => {
    const updated = { ...siteSettings, ...settingsUpdate };
    if (updated.siteLogo) {
      updated.siteLogo = safeAssetUrl(updated.siteLogo, { allowImageDataUrl: true });
    }
    if (updated.siteFavicon) {
      updated.siteFavicon = safeAssetUrl(updated.siteFavicon, { allowImageDataUrl: true, fallback: "/favicon.ico" });
    }
    if (updated.upiQrImage) {
      updated.upiQrImage = safeAssetUrl(updated.upiQrImage, { allowImageDataUrl: true });
    }
    if (updated.announcementLink) {
      updated.announcementLink = safeHref(updated.announcementLink, { fallback: "/impact" });
    }

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("site_settings").upsert([
          {
            key: "branding_info",
            value: {
              siteName: updated.siteName,
              siteLogo: updated.siteLogo,
              siteTagline: updated.siteTagline,
              siteFavicon: updated.siteFavicon,
            },
          },
          {
            key: "donation_info",
            value: {
              bankName: updated.bankName,
              accountName: updated.accountName,
              accountNumber: updated.accountNumber,
              ifscCode: updated.ifscCode,
              branch: updated.branch,
              upiId: updated.upiId,
              upiQrImage: updated.upiQrImage,
              taxExemption: updated.taxExemption,
            },
          },
          {
            key: "contact_info",
            value: {
              email: updated.contactEmail,
              phone: updated.contactPhone,
              whatsapp: updated.whatsapp,
              address: updated.address,
            },
          },
          {
            key: "announcement",
            value: {
              enabled: updated.announcementEnabled,
              message: updated.announcementMessage,
              link: updated.announcementLink,
            },
          },
        ]);
        assertSupabaseOk(error, "Could not update site settings");
      }
      setSiteSettings(updated);
      saveToLocalCache({ siteSettings: updated });
      toast.success("Site settings updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update settings", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= FULL SITE PAGE CONTENT =================
  const updateSiteContent = async (contentUpdate: Partial<SiteContent>): Promise<boolean> => {
    const updated = mergeSiteContent({ ...siteContent, ...contentUpdate });
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("site_settings").upsert([
          { key: "site_content", value: updated },
        ]);
        assertSupabaseOk(error, "Could not save page content");
      }
      setSiteContent(updated);
      saveToLocalCache({ siteContent: updated });
      toast.success("Website page content saved!");
      return true;
    } catch (err) {
      toast.error("Failed to save page content", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= INQUIRIES & SUBMISSIONS =================
  const addInquiry = async (inquiryData: Omit<Inquiry, "id" | "status" | "createdAt">) => {
    const id = createUniqueId("inq");
    const newInquiry: Inquiry = {
      ...inquiryData,
      id,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    if (isCloudConnected && supabase) {
      const { error } = await supabase.from("inquiries").insert([
        {
          id: newInquiry.id,
          type: newInquiry.type,
          name: newInquiry.name,
          email: newInquiry.email,
          phone: newInquiry.phone,
          message: newInquiry.message,
          data: newInquiry.data ?? {},
          status: newInquiry.status,
        },
      ]);
      assertSupabaseOk(error, "Could not submit form");
    }

    if (isAuthenticated) {
      setInquiries((prev) => [newInquiry, ...prev]);
    }
  };

  const updateInquiry = async (id: string, updated: Partial<Inquiry>): Promise<boolean> => {
    try {
      if (isCloudConnected && supabase) {
        const payload: Record<string, unknown> = {};
        if (updated.type !== undefined) payload.type = updated.type;
        if (updated.name !== undefined) payload.name = updated.name;
        if (updated.email !== undefined) payload.email = updated.email;
        if (updated.phone !== undefined) payload.phone = updated.phone;
        if (updated.message !== undefined) payload.message = updated.message;
        if (updated.data !== undefined) payload.data = updated.data;
        if (updated.status !== undefined) payload.status = updated.status;

        const { error } = await supabase.from("inquiries").update(payload).eq("id", id);
        assertSupabaseOk(error, "Could not update inquiry");
      }
      setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, ...updated } : i)));
      toast.success("Inquiry updated successfully");
      return true;
    } catch (err) {
      toast.error("Failed to update inquiry", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateInquiryStatus = async (id: string, status: Inquiry["status"]): Promise<boolean> => {
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("inquiries").update({ status }).eq("id", id);
        assertSupabaseOk(error, "Could not update inquiry status");
      }
      setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
      toast.success(
        `Marked as ${status === "new" ? "Needs Reply" : status === "in_progress" ? "In Progress" : "Replied"}`
      );
      return true;
    } catch (err) {
      toast.error("Failed to update status", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteInquiry = async (id: string): Promise<boolean> => {
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("inquiries").delete().eq("id", id);
        assertSupabaseOk(error, "Could not delete inquiry");
      }
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      toast.success("Inquiry removed");
      return true;
    } catch (err) {
      toast.error("Failed to delete inquiry", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= CENTERS CRUD =================
  const addCenter = async (newCenter: Center): Promise<boolean> => {
    const [hydratedCenter] = hydrateCenters([newCenter]);
    const updated = [...centers, hydratedCenter];
    const serialized = serializeCenters(updated);

    try {
      if (isCloudConnected && supabase) {
        const { error: rowErr } = await supabase.from("centers").insert([toSupabaseCenterRow(hydratedCenter)]);
        if (rowErr) {
          // Fallback to cms_centers JSON setting if DB table hasn't been migrated yet
          const { error: setErr } = await supabase
            .from("site_settings")
            .upsert([{ key: "cms_centers", value: serialized }]);
          assertSupabaseOk(setErr, "Could not save learning center");
        } else {
          await supabase.from("site_settings").upsert([{ key: "cms_centers", value: serialized }]);
        }
      }
      setCenters(updated);
      saveToLocalCache({ centers: updated });
      await markCollectionManaged("centers");
      toast.success("Learning center created successfully!");
      return true;
    } catch (err) {
      toast.error("Failed to create learning center", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateCenter = async (id: string, updatedFields: Partial<Center>): Promise<boolean> => {
    const updated = hydrateCenters(
      centers.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );
    const serialized = serializeCenters(updated);
    const updatedCenter = updated.find((c) => c.id === id);

    try {
      if (isCloudConnected && supabase && updatedCenter) {
        const { error: rowErr } = await supabase
          .from("centers")
          .upsert([toSupabaseCenterRow(updatedCenter)]);
        if (rowErr) {
          const { error: setErr } = await supabase
            .from("site_settings")
            .upsert([{ key: "cms_centers", value: serialized }]);
          assertSupabaseOk(setErr, "Could not update learning center");
        } else {
          await supabase.from("site_settings").upsert([{ key: "cms_centers", value: serialized }]);
        }
      }
      setCenters(updated);
      saveToLocalCache({ centers: updated });
      await markCollectionManaged("centers");
      toast.success("Center details updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update center", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteCenter = async (id: string): Promise<boolean> => {
    const updated = centers.filter((c) => c.id !== id);
    const serialized = serializeCenters(updated);

    try {
      if (isCloudConnected && supabase) {
        const { error: delErr } = await supabase.from("centers").delete().eq("id", id);
        assertSupabaseOk(delErr, "Could not delete center");
        const { error: setErr } = await supabase
          .from("site_settings")
          .upsert([{ key: "cms_centers", value: serialized }]);
        assertSupabaseOk(setErr, "Could not update centers cache");
      }
      setCenters(updated);
      saveToLocalCache({ centers: updated });
      await markCollectionManaged("centers");
      toast.success("Center deleted");
      return true;
    } catch (err) {
      toast.error("Failed to delete center", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= TEAM MEMBERS CRUD =================
  const addTeamMember = async (member: Omit<DynamicTeamMember, "id"> & { id?: string }): Promise<boolean> => {
    const newMember: DynamicTeamMember = {
      ...member,
      id: member.id || createUniqueId("team"),
      image: safeAssetUrl(member.image, { allowImageDataUrl: true }),
    };
    const updated = [...teamMembers, newMember];

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("team_members").insert([newMember]);
        assertSupabaseOk(error, "Could not add team member");
        await supabase.from("site_settings").upsert([{ key: "cms_team", value: updated }]);
      }
      setTeamMembers(updated);
      saveToLocalCache({ teamMembers: updated });
      await markCollectionManaged("teamMembers");
      toast.success("Team member added!");
      return true;
    } catch (err) {
      toast.error("Failed to add team member", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateTeamMember = async (id: string, updatedFields: Partial<DynamicTeamMember>): Promise<boolean> => {
    const sanitized =
      updatedFields.image !== undefined
        ? { ...updatedFields, image: safeAssetUrl(updatedFields.image, { allowImageDataUrl: true }) }
        : updatedFields;
    const updated = teamMembers.map((m) => (m.id === id ? { ...m, ...sanitized } : m));

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("team_members").update(sanitized).eq("id", id);
        assertSupabaseOk(error, "Could not update team member");
        await supabase.from("site_settings").upsert([{ key: "cms_team", value: updated }]);
      }
      setTeamMembers(updated);
      saveToLocalCache({ teamMembers: updated });
      await markCollectionManaged("teamMembers");
      toast.success("Team member updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update team member", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteTeamMember = async (id: string): Promise<boolean> => {
    const updated = teamMembers.filter((m) => m.id !== id);
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("team_members").delete().eq("id", id);
        assertSupabaseOk(error, "Could not remove team member");
        await supabase.from("site_settings").upsert([{ key: "cms_team", value: updated }]);
      }
      setTeamMembers(updated);
      saveToLocalCache({ teamMembers: updated });
      await markCollectionManaged("teamMembers");
      toast.success("Team member removed");
      return true;
    } catch (err) {
      toast.error("Failed to remove team member", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= TRANSPARENCY REPORTS CRUD =================
  const addReport = async (report: Omit<TransparencyReport, "id"> & { id?: string }): Promise<boolean> => {
    const newReport: TransparencyReport = {
      ...report,
      id: report.id || createUniqueId("rep"),
      fileUrl: safeHref(report.fileUrl, { allowHash: false, fallback: "" }),
    };
    const updated = [...reports, newReport];

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("reports").insert([
          {
            id: newReport.id,
            title: newReport.title,
            year: newReport.year,
            category: newReport.category,
            file_url: newReport.fileUrl,
            file_size: newReport.fileSize,
            description: newReport.description,
          },
        ]);
        assertSupabaseOk(error, "Could not publish report");
        await supabase.from("site_settings").upsert([{ key: "cms_reports", value: updated }]);
      }
      setReports(updated);
      saveToLocalCache({ reports: updated });
      await markCollectionManaged("reports");
      toast.success("Report published to transparency disclosures!");
      return true;
    } catch (err) {
      toast.error("Failed to publish report", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateReport = async (id: string, updatedFields: Partial<TransparencyReport>): Promise<boolean> => {
    const sanitized =
      updatedFields.fileUrl !== undefined
        ? { ...updatedFields, fileUrl: safeHref(updatedFields.fileUrl, { allowHash: false, fallback: "" }) }
        : updatedFields;
    const updated = reports.map((r) => (r.id === id ? { ...r, ...sanitized } : r));

    try {
      if (isCloudConnected && supabase) {
        const dbFields: Record<string, unknown> = { ...sanitized };
        if (sanitized.fileUrl !== undefined) dbFields.file_url = sanitized.fileUrl;
        if (sanitized.fileSize !== undefined) dbFields.file_size = sanitized.fileSize;
        delete dbFields.fileUrl;
        delete dbFields.fileSize;
        const { error } = await supabase.from("reports").update(dbFields).eq("id", id);
        assertSupabaseOk(error, "Could not update report");
        await supabase.from("site_settings").upsert([{ key: "cms_reports", value: updated }]);
      }
      setReports(updated);
      saveToLocalCache({ reports: updated });
      await markCollectionManaged("reports");
      toast.success("Report details updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update report", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteReport = async (id: string): Promise<boolean> => {
    const updated = reports.filter((r) => r.id !== id);
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("reports").delete().eq("id", id);
        assertSupabaseOk(error, "Could not delete report");
        await supabase.from("site_settings").upsert([{ key: "cms_reports", value: updated }]);
      }
      setReports(updated);
      saveToLocalCache({ reports: updated });
      await markCollectionManaged("reports");
      toast.success("Report deleted");
      return true;
    } catch (err) {
      toast.error("Failed to delete report", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= COMMUNITY EVENTS CRUD =================
  const addEvent = async (event: Omit<CommunityEvent, "id"> & { id?: string }): Promise<boolean> => {
    const newEvent: CommunityEvent = {
      ...event,
      id: event.id || createUniqueId("evt"),
      image: event.image ? safeAssetUrl(event.image, { allowImageDataUrl: true }) : "",
    };
    const updated = [...events, newEvent];

    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("events").insert([
          {
            id: newEvent.id,
            title: newEvent.title,
            category: newEvent.category,
            date: newEvent.date,
            time: newEvent.time,
            location: newEvent.location,
            center_name: newEvent.centerName,
            description: newEvent.description,
            image: newEvent.image,
            status: newEvent.status,
            coordinator_name: newEvent.coordinatorName,
            coordinator_contact: newEvent.coordinatorContact,
          },
        ]);
        assertSupabaseOk(error, "Could not add event");
        await supabase.from("site_settings").upsert([{ key: "cms_events", value: updated }]);
      }
      setEvents(updated);
      saveToLocalCache({ events: updated });
      await markCollectionManaged("events");
      toast.success("Community camp/event announced!");
      return true;
    } catch (err) {
      toast.error("Failed to add event", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const updateEvent = async (id: string, updatedFields: Partial<CommunityEvent>): Promise<boolean> => {
    const sanitized =
      updatedFields.image !== undefined
        ? { ...updatedFields, image: safeAssetUrl(updatedFields.image, { allowImageDataUrl: true }) }
        : updatedFields;
    const updated = events.map((e) => (e.id === id ? { ...e, ...sanitized } : e));

    try {
      if (isCloudConnected && supabase) {
        const dbFields: Record<string, unknown> = { ...sanitized };
        if (sanitized.centerName !== undefined) dbFields.center_name = sanitized.centerName;
        if (sanitized.coordinatorName !== undefined) dbFields.coordinator_name = sanitized.coordinatorName;
        if (sanitized.coordinatorContact !== undefined) dbFields.coordinator_contact = sanitized.coordinatorContact;
        delete dbFields.centerName;
        delete dbFields.coordinatorName;
        delete dbFields.coordinatorContact;
        const { error } = await supabase.from("events").update(dbFields).eq("id", id);
        assertSupabaseOk(error, "Could not update event");
        await supabase.from("site_settings").upsert([{ key: "cms_events", value: updated }]);
      }
      setEvents(updated);
      saveToLocalCache({ events: updated });
      await markCollectionManaged("events");
      toast.success("Event details updated!");
      return true;
    } catch (err) {
      toast.error("Failed to update event", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  const deleteEvent = async (id: string): Promise<boolean> => {
    const updated = events.filter((e) => e.id !== id);
    try {
      if (isCloudConnected && supabase) {
        const { error } = await supabase.from("events").delete().eq("id", id);
        assertSupabaseOk(error, "Could not delete event");
        await supabase.from("site_settings").upsert([{ key: "cms_events", value: updated }]);
      }
      setEvents(updated);
      saveToLocalCache({ events: updated });
      await markCollectionManaged("events");
      toast.success("Event deleted");
      return true;
    } catch (err) {
      toast.error("Failed to delete event", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      return false;
    }
  };

  // ================= BACKUPS & UTILS =================
  const exportDataJSON = () => {
    // Export only CMS website content and settings (omit visitor inquiry PII)
    const dump = {
      stories,
      gallery,
      programs,
      impactStats,
      testimonials,
      homepageHero,
      siteSettings,
      siteContent,
      centers: serializeCenters(centers),
      teamMembers,
      reports,
      events,
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(dump, null, 2);
  };

  const importDataJSON = async (jsonString: string): Promise<boolean> => {
    try {
      const data = JSON.parse(jsonString);
      if (!data || typeof data !== "object") {
        throw new Error("Backup JSON root must be an object");
      }

      const nextStories = Array.isArray(data.stories)
        ? data.stories
            .filter((s: unknown): s is Story => Boolean(s && typeof s === "object" && "title" in s))
            .map((s) => ({
              ...s,
              id: String(s.id || createUniqueId("story")),
              image: safeAssetUrl(s.image, { allowImageDataUrl: true }),
            }))
        : stories;

      const nextGallery = Array.isArray(data.gallery)
        ? data.gallery
            .filter((g: unknown): g is GalleryImage => Boolean(g && typeof g === "object" && "src" in g))
            .map((g, idx) => ({
              ...g,
              id: g.id || `gal-imp-${idx}`,
              src: safeAssetUrl(g.src, { allowImageDataUrl: true }),
            }))
        : gallery;

      const nextPrograms = Array.isArray(data.programs)
        ? data.programs
            .filter((p: unknown): p is Program => Boolean(p && typeof p === "object" && "title" in p))
            .map((p, idx) => ({
              ...p,
              id: p.id || `prog-imp-${idx}`,
              image: p.image ? safeAssetUrl(p.image, { allowImageDataUrl: true }) : "",
              href: safeHref(p.href, { fallback: "/programs" }),
            }))
        : programs;

      const nextStats = Array.isArray(data.impactStats) ? data.impactStats : impactStats;
      const nextTestimonials = Array.isArray(data.testimonials) ? data.testimonials : testimonials;
      const nextHero =
        data.homepageHero && typeof data.homepageHero === "object"
          ? sanitizeHomepageHero(data.homepageHero)
          : homepageHero;
      const nextSettings =
        data.siteSettings && typeof data.siteSettings === "object"
          ? { ...defaultSettings, ...data.siteSettings }
          : siteSettings;
      const nextContent =
        data.siteContent && typeof data.siteContent === "object"
          ? mergeSiteContent(data.siteContent)
          : siteContent;
      const nextCenters = Array.isArray(data.centers) ? hydrateCenters(data.centers) : centers;
      const nextTeam = Array.isArray(data.teamMembers)
        ? normalizeTeamDefaults(data.teamMembers)
        : teamMembers;
      const nextReports = Array.isArray(data.reports)
        ? data.reports
            .filter((r: unknown): r is TransparencyReport => Boolean(r && typeof r === "object" && "title" in r))
            .map((r) => ({
              ...r,
              fileUrl: safeHref(r.fileUrl, { allowHash: false, fallback: "" }),
            }))
        : reports;
      const nextEvents = Array.isArray(data.events) ? data.events : events;

      if (isCloudConnected && supabase && isAuthenticated) {
        const { error: settingsErr } = await supabase.from("site_settings").upsert([
          { key: "homepage_hero", value: nextHero },
          { key: "site_content", value: nextContent },
          {
            key: "branding_info",
            value: {
              siteName: nextSettings.siteName,
              siteLogo: nextSettings.siteLogo,
              siteTagline: nextSettings.siteTagline,
              siteFavicon: nextSettings.siteFavicon,
            },
          },
          {
            key: "donation_info",
            value: {
              bankName: nextSettings.bankName,
              accountName: nextSettings.accountName,
              accountNumber: nextSettings.accountNumber,
              ifscCode: nextSettings.ifscCode,
              branch: nextSettings.branch,
              upiId: nextSettings.upiId,
              upiQrImage: nextSettings.upiQrImage,
              taxExemption: nextSettings.taxExemption,
            },
          },
          {
            key: "contact_info",
            value: {
              email: nextSettings.contactEmail,
              phone: nextSettings.contactPhone,
              whatsapp: nextSettings.whatsapp,
              address: nextSettings.address,
            },
          },
          {
            key: "announcement",
            value: {
              enabled: nextSettings.announcementEnabled,
              message: nextSettings.announcementMessage,
              link: nextSettings.announcementLink,
            },
          },
          { key: "cms_centers", value: serializeCenters(nextCenters) },
          { key: "cms_team", value: nextTeam },
          { key: "cms_reports", value: nextReports },
          { key: "cms_events", value: nextEvents },
        ]);
        assertSupabaseOk(settingsErr, "Could not sync backup settings to cloud");

        if (nextStories.length > 0) {
          const { error } = await supabase.from("stories").upsert(nextStories);
          assertSupabaseOk(error, "Could not sync backup stories");
        }
        if (nextPrograms.length > 0) {
          const { error } = await supabase.from("programs").upsert(nextPrograms);
          assertSupabaseOk(error, "Could not sync backup programs");
        }
      }

      setStories(nextStories);
      setGallery(nextGallery);
      setPrograms(nextPrograms);
      setImpactStats(nextStats);
      setTestimonials(nextTestimonials);
      setHomepageHero(nextHero);
      setSiteSettings(nextSettings);
      setSiteContent(nextContent);
      setCenters(nextCenters);
      setTeamMembers(nextTeam);
      setReports(nextReports);
      setEvents(nextEvents);

      saveToLocalCache({
        stories: nextStories,
        gallery: nextGallery,
        programs: nextPrograms,
        impactStats: nextStats,
        testimonials: nextTestimonials,
        homepageHero: nextHero,
        siteSettings: nextSettings,
        siteContent: nextContent,
        centers: nextCenters,
        teamMembers: nextTeam,
        reports: nextReports,
        events: nextEvents,
      });

      toast.success("Backup restored successfully!");
      return true;
    } catch (err) {
      console.error("Failed to import JSON:", err);
      toast.error("Could not restore backup", {
        description: err instanceof Error ? err.message : "Please choose a valid backup file.",
      });
      return false;
    }
  };

  const resetToDefaults = async () => {
    deletedStoryIdsRef.current = [];
    setDeletedStoryIds([]);
    managedCollectionsRef.current = [];
    setManagedCollections([]);
    localStorage.removeItem(DELETED_STORIES_KEY);
    localStorage.removeItem(STORIES_MANAGED_KEY);
    localStorage.removeItem(MANAGED_COLLECTIONS_KEY);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);

    setStories(initialStories);
    setGallery(initialGallery);
    setPrograms(initialPrograms);
    setImpactStats(defaultDynamicStats);
    setTestimonials(defaultDynamicTestimonials);
    setHomepageHero(defaultHomepageHero);
    setSiteSettings(defaultSettings);
    setSiteContent(defaultSiteContent);
    setCenters(initialCenters);
    setTeamMembers(defaultTeamMembers);
    setReports(defaultReports);
    setEvents(defaultEvents);

    if (isCloudConnected && supabase && isAuthenticated) {
      try {
        await supabase.from("site_settings").upsert([
          { key: "cms_deleted_stories", value: [] },
          { key: "cms_managed_collections", value: [] },
          { key: "homepage_hero", value: defaultHomepageHero },
          { key: "site_content", value: defaultSiteContent },
        ]);
      } catch (err) {
        console.warn("Could not reset cloud settings:", err);
      }
    }

    toast.info("Content reset to initial site defaults");
  };

  return (
    <CMSContext.Provider
      value={{
        stories,
        gallery,
        programs,
        impactStats,
        testimonials,
        homepageHero,
        siteSettings,
        siteContent,
        inquiries,
        centers,
        teamMembers,
        reports,
        events,
        isCloudConnected,
        isSyncing,
        addCenter,
        updateCenter,
        deleteCenter,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
        addReport,
        updateReport,
        deleteReport,
        addEvent,
        updateEvent,
        deleteEvent,
        updateHomepageHero,
        addStory,
        updateStory,
        deleteStory,
        clearAllDemoStories,
        restoreDemoStories,
        addGalleryImage,
        updateGalleryImage,
        deleteGalleryImage,
        addProgram,
        updateProgram,
        deleteProgram,
        updateImpactStat,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        updateSiteSettings,
        updateSiteContent,
        addInquiry,
        updateInquiry,
        updateInquiryStatus,
        deleteInquiry,
        exportDataJSON,
        importDataJSON,
        resetToDefaults,
        syncWithCloud,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error("useCMS must be used within a CMSProvider");
  }
  return context;
};
