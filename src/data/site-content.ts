import founderImage from "@/assets/SubhenduMaity.jpeg";
import teamImage from "@/assets/team.jpeg";
import impactHero from "@/assets/impact-hero.jpg";
import donateImage from "@/assets/donate.jpeg";
import gamaImage from "@/assets/gama.jpeg";
import heroIllustration from "@/assets/hero-illustration.jpg";
import sugyanHero from "@/assets/sugyan-hero.png";
import type { GallerySlideshowItem } from "./gallery";

export interface PageBannerContent {
  title: string;
  highlightWord: string;
  description: string;
  image: string;
}

export interface SiteContent {
  home: {
    aboutEyebrow: string;
    aboutTitle: string;
    aboutHighlightWord: string;
    aboutLead: string;
    aboutDescription: string;
    aboutBadges: string[];
    programsEyebrow: string;
    programsTitle: string;
    programsHighlightWord: string;
    programsSubtitle: string;
    impactEyebrow: string;
    impactTitle: string;
    impactHighlightWord: string;
    impactSubtitle: string;
    centersEyebrow: string;
    centersTitle: string;
    centersHighlightWord: string;
    centersSubtitle: string;
    centersButtonText: string;
    storiesEyebrow: string;
    storiesTitle: string;
    storiesHighlightWord: string;
    storiesSubtitle: string;
    storiesButtonText: string;
    eventsEyebrow: string;
    eventsTitle: string;
    eventsHighlightWord: string;
    eventsSubtitle: string;
    eventsButtonText: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaHighlightWord: string;
    ctaDescription: string;
    ctaPrimaryText: string;
    ctaPrimaryHref: string;
    ctaSecondaryText: string;
    ctaSecondaryHref: string;
    ctaImage: string;
  };
  about: {
    heroEyebrow: string;
    heroTitle: string;
    heroHighlightWord: string;
    heroDescription: string;
    genesisTitle: string;
    genesisYear: string;
    genesisLabel: string;
    genesisImage: string;
    genesisStory: string;
    genesisLinkText: string;
    journeyEyebrow: string;
    journeyTitle: string;
    milestones: {
      year: string;
      label: string;
      title: string;
      description: string;
    }[];
    teamEyebrow: string;
    teamTitle: string;
    philosophyQuote: string;
    philosophyLabel: string;
    mentorCountValue: string;
    mentorCountLabel: string;
    values: {
      title: string;
      description: string;
    }[];
  };
  manifesto: {
    hero: PageBannerContent;
    originEyebrow: string;
    originHeadingTop: string;
    originHeadingHighlight: string;
    openingQuote: string;
    chapters: {
      heading: string;
      paragraphs: string[];
      bullets: { label: string; text: string }[];
    }[];
    ctaTitle: string;
    ctaDescription: string;
    ctaPrimaryText: string;
    ctaPrimaryHref: string;
    ctaSecondaryText: string;
    ctaSecondaryHref: string;
    ctaImage: string;
  };
  programsPage: {
    heroEyebrow: string;
    heroTitle: string;
    heroHighlightWord: string;
    heroDescription: string;
    secondaryEyebrow: string;
    secondaryTitle: string;
    secondaryPrograms: {
      title: string;
      tag: string;
      description: string;
    }[];
    eventsEyebrow: string;
    eventsTitle: string;
    eventsDescription: string;
    scaleEyebrow: string;
    scaleStats: { value: string; label: string }[];
    ctaTitle: string;
    ctaDescription: string;
    ctaPrimaryText: string;
    ctaPrimaryHref: string;
    ctaSecondaryText: string;
    ctaSecondaryHref: string;
    ctaImage: string;
  };
  impactPage: {
    hero: PageBannerContent;
    metricsTitle: string;
    breakdownEyebrow: string;
    breakdownTitle: string;
    programImpacts: {
      title: string;
      program: string;
      iconName: string;
      image: string;
      stats: { label: string; value: string; description: string }[];
    }[];
    transparencyEyebrow: string;
    transparencyTitle: string;
    transparencyDescription: string;
  };
  centersPage: {
    hero: PageBannerContent;
    introEyebrow: string;
    introTitle: string;
    introDescription: string;
    activeCentersLabel: string;
    directImpactValue: string;
    directImpactLabel: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaPrimaryText: string;
    ctaPrimaryHref: string;
    ctaSecondaryText: string;
    ctaSecondaryHref: string;
    detailHeroDescriptions: {
      midnapore: string;
      narsa: string;
      gama: string;
    };
    detailSectionLabels: {
      aboutEyebrowMidnapore: string;
      aboutEyebrowNarsa: string;
      aboutEyebrowGama: string;
      aboutHeading: string;
      programsEyebrow: string;
      programsHeading: string;
      galleryTitleMidnapore: string;
      gallerySubtitleMidnapore: string;
      galleryTitleNarsa: string;
      gallerySubtitleNarsa: string;
      galleryTitleGama: string;
      gallerySubtitleGama: string;
      visitTitle: string;
    };
  };
  eventsPage: {
    heroBadge: string;
    heroTitle: string;
    heroHighlightWord: string;
    heroDescription: string;
    primaryBtnText: string;
    secondaryBtnText: string;
    secondaryBtnHref: string;
    spotlightBadge: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaPrimaryText: string;
    ctaPrimaryHref: string;
    ctaSecondaryText: string;
    ctaSecondaryHref: string;
    ctaImage: string;
  };
  storiesPage: {
    hero: PageBannerContent;
    featuredEyebrow: string;
    moreTitle: string;
    voicesEyebrow: string;
    voicesTitle: string;
    detailCtaTitle: string;
    detailCtaDescription: string;
  };
  galleryPage: {
    hero: PageBannerContent;
    lightboxSubtitle: string;
    albums: string[];
    slideshowPhotos: GallerySlideshowItem[];
  };
  volunteerPage: {
    hero: PageBannerContent;
    introEyebrow: string;
    introTitle: string;
    introHighlightWord: string;
    introDescription: string;
    benefits: { title: string; desc: string }[];
    waysEyebrow: string;
    waysTitle: string;
    waysHighlightWord: string;
    opportunities: {
      title: string;
      program: string;
      description: string;
      commitment: string;
      iconName: string;
      image: string;
    }[];
    applyTitle: string;
    applyHighlightWord: string;
    applyDescription: string;
    applyNote: string;
    volunteerEmail: string;
  };
  donatePage: {
    hero: PageBannerContent;
    heroButtonText: string;
    quickStats: { value: string; label: string }[];
    tiersEyebrow: string;
    tiersTitle: string;
    tiers: {
      amount: string;
      title: string;
      impact: string;
      featured: boolean;
    }[];
    customAmountLabel: string;
    whereEyebrow: string;
    whereTitle: string;
    whereDescription: string;
    trustFactors: { iconName: string; title: string; desc: string }[];
    impactAreas: {
      title: string;
      description: string;
      iconName: string;
      examples: string[];
      tone: "blue" | "rose" | "purple" | "emerald";
    }[];
    waysSectionTitle: string;
    corporateTitle: string;
    corporateDescription: string;
    corporateButtonText: string;
    corporateImage: string;
    advocacyTitle: string;
    advocacyDescription: string;
    advocacyButtonText: string;
    skillTitle: string;
    skillDescription: string;
    skillTags: string[];
    monthlyTitle: string;
    monthlyDescription: string;
    monthlyButtonText: string;
    monthlyMembersValue: string;
    monthlyMembersLabel: string;
    monthlyEfficiencyValue: string;
    monthlyEfficiencyLabel: string;
    finalCtaTitle: string;
    finalPrimaryText: string;
    finalSecondaryText: string;
    modalTitle: string;
    modalDescription: string;
  };
  contactPage: {
    hero: PageBannerContent;
    formEyebrow: string;
    formTitle: string;
    officeHours: string[];
    regionalEyebrow: string;
    regionalTitle: string;
    offices: { city: string; address: string; phone: string }[];
    mapEmbedUrl: string;
  };
  chrome: {
    headerDonateText: string;
    headerDonateHref: string;
    dropdownEyebrow: string;
    dropdownTitle: string;
    dropdownDescription: string;
    dropdownFooterText: string;
    navAboutLabel: string;
    navWorkLabel: string;
    navProgramsTitle: string;
    navProgramsDesc: string;
    navImpactTitle: string;
    navImpactDesc: string;
    navCentersTitle: string;
    navCentersDesc: string;
    navEventsTitle: string;
    navEventsDesc: string;
    navStoriesLabel: string;
    navGalleryLabel: string;
    navContactLabel: string;
    footerRegdLine: string;
    footerCol1Title: string;
    footerCol2Title: string;
    footerCol3Title: string;
    footerSupportLinkText: string;
    footerBadgeText: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      linkedin: string;
      twitter: string;
    };
  };
}

export const defaultSiteContent: SiteContent = {
  home: {
    aboutEyebrow: "OUR ETHOS & PURPOSE",
    aboutTitle: "Who We",
    aboutHighlightWord: "Are.",
    aboutLead:
      "SUHRID is a grassroots collective of youth and mentors who believe in finding happiness by sharing happiness and empowering rural potential.",
    aboutDescription:
      "We provide free academic coaching, merit-based scholarships, elder nutrition rations, youth mental wellness mentorship, and sustainable market access for Bengal's rural artisans.",
    aboutBadges: [
      "100% Volunteer Driven",
      "80G Tax Exempt",
      "Audited Transparency",
    ],
    programsEyebrow: "CORE SUSTAINABLE ECOSYSTEMS",
    programsTitle: "Our Flagship",
    programsHighlightWord: "Programs.",
    programsSubtitle:
      "Focused interventions creating generational self-reliance across education, health, and livelihoods.",
    impactEyebrow: "MEASURABLE TRANSFORMATION",
    impactTitle: "Our Verified",
    impactHighlightWord: "Impact.",
    impactSubtitle:
      "Transparent, verified metric counts from our classrooms, mobile health camps, and artisan clusters.",
    centersEyebrow: "GRASSROOTS SANCTUARIES",
    centersTitle: "Learning",
    centersHighlightWord: "Centers.",
    centersSubtitle:
      "Dedicated community spaces providing free daily tutoring, library access, and youth counseling.",
    centersButtonText: "Explore All Centers",
    storiesEyebrow: "LIVED EXPERIENCES",
    storiesTitle: "Stories of",
    storiesHighlightWord: "Hope.",
    storiesSubtitle:
      "Authentic beneficiary journeys of students breaking cycles and rural families finding dignified livelihoods.",
    storiesButtonText: "View All Stories",
    eventsEyebrow: "ON-GROUND MOBILIZATION",
    eventsTitle: "Camps &",
    eventsHighlightWord: "Events.",
    eventsSubtitle:
      "Free general health clinics, eye exams, winter relief distribution, and youth leadership drives.",
    eventsButtonText: "View All Events & Camps",
    ctaEyebrow: "Partner with us",
    ctaTitle: "Empower a",
    ctaHighlightWord: "life today",
    ctaDescription:
      "Every contribution directly fuels daily student coaching, essential medical clinics, and self-reliant livelihood training for rural Bengal families.",
    ctaPrimaryText: "Donate directly",
    ctaPrimaryHref: "/donate",
    ctaSecondaryText: "Become a volunteer",
    ctaSecondaryHref: "/volunteer",
    ctaImage: sugyanHero,
  },
  about: {
    heroEyebrow: "OUR STORY",
    heroTitle: "Founded on",
    heroHighlightWord: "Intentionality.",
    heroDescription:
      "Moving beyond charity toward systemic empowerment through high-touch, thoughtful intervention.",
    genesisTitle: "The Genesis.",
    genesisYear: "2016",
    genesisLabel: "THE GENESIS OF THE VISION",
    genesisImage: founderImage,
    genesisStory:
      "Chirosuhrid began with free coaching for economically challenged meritorious students, selecting based on Madhyamik results. Our founders believed that dignity is the foundation of change. We don't just provide aid; we build ecosystems of support that honor the individual journey of every person we serve.",
    genesisLinkText: "Read the full Founding Manifesto",
    journeyEyebrow: "From humble beginnings to transforming lives across West Bengal",
    journeyTitle: "Our Journey",
    milestones: [
      {
        year: "2016",
        title: "The Beginning",
        label: "SUGYAN Program Launched",
        description:
          "Chirosuhrid began with free coaching for economically challenged meritorious students, selected based on their Madhyamik examination results. Books were offered to support their education.",
      },
      {
        year: "2020",
        title: "Growing Impact",
        label: "Scholarships & Support",
        description:
          "From 2020 onwards, scholarships were distributed to selected students and books provided to others. We also launched SRICHARANESHU to support the elderly with monthly food ration and limited medical support.",
      },
      {
        year: "Recent Years",
        title: "Artisan Support",
        label: "SUHRID SWANIRBHAR",
        description:
          "Launched initiatives to make youth and skilled artisans self-reliant by buying their products and selling them in online markets, providing better prices and an open marketplace.",
      },
      {
        year: "Today",
        title: "Multiple Programs",
        label: "Seven Core Initiatives",
        description:
          "Today, Chirosuhrid runs seven comprehensive programs: SUGYAN, SRICHARANESHU, UNMESH, YUVA SAMMELAN, PATHACHAKRA, SMARAN MANAN, and SUHRID SWANIRBHAR — supporting 21 students with scholarships and impacting countless lives.",
      },
    ],
    teamEyebrow: "OUR TEAM",
    teamTitle: "The Young Leaders.",
    philosophyQuote: "জীব সেবাই শিব সেবা",
    philosophyLabel: "Our Core Philosophy",
    mentorCountValue: "40+",
    mentorCountLabel: "Young Mentors Engaged",
    values: [
      {
        title: "Radical Transparency",
        description:
          "We believe every rupee should be traceable to its impact. No hidden overheads, just direct, intentional action.",
      },
      {
        title: "Sustainable Growth",
        description:
          "Our programs are designed for longevity. We don't just solve today's problems; we build capacity for tomorrow.",
      },
      {
        title: "Human Centricity",
        description:
          "At the heart of every data point is a human story. We prioritize dignity and individual autonomy above all else.",
      },
    ],
  },
  manifesto: {
    hero: {
      title: "The Founding",
      highlightWord: "Manifesto",
      description:
        "A declaration of our core values, our purpose, and the intentional path we choose to walk together.",
      image: teamImage,
    },
    originEyebrow: "ORIGIN STORY",
    originHeadingTop: "জীব সেবাই",
    originHeadingHighlight: "শিব সেবা",
    openingQuote:
      "Happiness is not something ready-made. It comes from sharing joy with those who have been forgotten by the stride of progress.",
    chapters: [
      {
        heading: "I. The Intentional Spark",
        paragraphs: [
          'SUHRID didn\'t start in a boardroom; it started in the hearts of a few young individuals who looked at the world and saw a gap between potential and opportunity. We realized that while many want to help, few choose to do so with "intentionality"—a conscious, consistent effort to be present in the lives of others.',
          "Our foundational belief is simple: Service is Worship. Not just in words, but through the active participation in the lives of the economically challenged, the elderly, and the aspiring youth of rural West Bengal.",
        ],
        bullets: [],
      },
      {
        heading: "II. The Seven Pillars",
        paragraphs: [
          "We committed ourselves to seven core domains. Not because they are easy, but because they are the structural supports of a resilient community:",
        ],
        bullets: [
          { label: "Education", text: "Bridging the gap through Sugyan and Unmesh." },
          { label: "Elderly Care", text: "Restoring dignity with Sricharaneshu." },
          { label: "Livelihood", text: "Empowering self-reliance via Swanirbhar." },
          { label: "Guidance", text: "Nurturing future leaders through Smaran Manan and Pathachakra." },
          { label: "Youth Motivation", text: "Igniting passion in Yuva Sammelan." },
          { label: "Health & Hygiene", text: "Ensuring the fundamental right to well-being." },
          { label: "Market Access", text: "Connecting rural excellence to global consumers." },
        ],
      },
      {
        heading: "III. The Path Forward",
        paragraphs: [
          'We invite you not to "donate" in the traditional, detached sense, but to "invest" your empathy and commitment. SUHRID is a movement of young people, for people. We believe that by collective action, we can transform regional struggles into success stories of human resilience.',
          "Our manifesto is written in the smiles of the students we coach, the relief of the elderly we support, and the independence of the artisans we help. It is an ongoing story, and the most important chapter is the one we write together.",
        ],
        bullets: [],
      },
    ],
    ctaTitle: "Let's walk this path together",
    ctaDescription:
      "Whether through volunteering or support, your intentionality matters.",
    ctaPrimaryText: "Become a Volunteer",
    ctaPrimaryHref: "/volunteer",
    ctaSecondaryText: "Support Our Programs",
    ctaSecondaryHref: "/donate",
  },
  programsPage: {
    heroEyebrow: "INITIATIVES & ACTION",
    heroTitle: "Crafting Sustainable",
    heroHighlightWord: "Change Together.",
    heroDescription:
      "We don't believe in temporary fixes. Our projects are designed as self-sustaining ecosystems that empower rural communities.",
    secondaryEyebrow: "CORE FRAMEWORK",
    secondaryTitle: "Foundation Programs",
    secondaryPrograms: [
      {
        title: "YUVA SAMMELAN",
        description:
          "Youth orientation sessions aimed at developing emotional resilience and collective action.",
        tag: "Youth",
      },
      {
        title: "PATHACHAKRA",
        description:
          "Study circles fostering intellectual growth and social awareness among students.",
        tag: "Intellectual",
      },
      {
        title: "SMARAN MANAN",
        description:
          "Cultural preservation initiatives focusing on local traditions and heritage.",
        tag: "Culture",
      },
    ],
    eventsEyebrow: "ON-GROUND MOBILIZATION",
    eventsTitle: "Community Camps & Gatherings",
    eventsDescription:
      "Upcoming healthcare checkups, diagnostic screenings, and grassroots outreach events open to all village members.",
    scaleEyebrow: "THE SCALE OF INTENTIONALITY",
    scaleStats: [
      { value: "2k", label: "LIVES TOUCHED" },
      { value: "24/7", label: "CARE AVAILABILITY" },
      { value: "12", label: "ACTIVE PARTNERS" },
      { value: "94%", label: "EFFICIENCY RATE" },
    ],
    ctaTitle: "Ready to make an impact?",
    ctaDescription:
      "Your support fuels these initiatives. Join us in building a future where every village is a sanctuary of progress.",
    ctaPrimaryText: "Sponsor a Project",
    ctaPrimaryHref: "/donate",
    ctaSecondaryText: "Volunteer with us",
    ctaSecondaryHref: "/volunteer",
  },
  impactPage: {
    hero: {
      title: "Creating Lasting",
      highlightWord: "Impact",
      description: "Seven programs, countless lives transformed across West Bengal",
      image: impactHero,
    },
    metricsTitle: "Impact at a Glance",
    breakdownEyebrow: "MEASURABLE PROGRESS",
    breakdownTitle: "Program Breakdown",
    programImpacts: [
      {
        title: "Education & Scholarship",
        program: "SUGYAN & UNMESH",
        iconName: "BookOpen",
        image: sugyanHero,
        stats: [
          { label: "Scholarship Students", value: "21", description: "Full financial support" },
          { label: "Books Distributed", value: "6", description: "Additional students aided" },
          { label: "Free Coaching Centers", value: "3+", description: "Across West Bengal" },
        ],
      },
      {
        title: "Elderly Care",
        program: "SRICHARANESHU",
        iconName: "Heart",
        image:
          "https://images.unsplash.com/photo-1773234005378-ceebf3c877b9?q=80&w=1152&auto=format&fit=crop",
        stats: [
          { label: "Elderly Supported", value: "50+", description: "Regular rations & clothes" },
          { label: "House Renovations", value: "2", description: "Safe living spaces" },
          { label: "Medical Support", value: "Ongoing", description: "Healthcare assistance" },
        ],
      },
      {
        title: "Youth Empowerment",
        program: "YUVA SAMMELAN & More",
        iconName: "Sparkles",
        image:
          "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1170&auto=format&fit=crop",
        stats: [
          { label: "Youth Gatherings", value: "2/year", description: "Motivation & guidance" },
          { label: "Study Circles", value: "Active", description: "Character building" },
          { label: "Cultural Events", value: "Regular", description: "Celebrating heritage" },
        ],
      },
      {
        title: "Livelihood Support",
        program: "SUHRID SWANIRBHAR",
        iconName: "Briefcase",
        image:
          "https://images.unsplash.com/photo-1640292343595-889db1c8262e?q=80&w=1192&auto=format&fit=crop",
        stats: [
          { label: "Artisans Supported", value: "Multiple", description: "Market access provided" },
          { label: "Online Platforms", value: "3+", description: "Amazon, Flipkart, Social" },
          { label: "Financial Aid", value: "Available", description: "For raw materials" },
        ],
      },
    ],
    transparencyEyebrow: "PUBLIC DISCLOSURES & COMPLIANCE",
    transparencyTitle: "Transparency & Accountability.",
    transparencyDescription:
      "Access our audited annual disclosures, financial reports, and Section 80G tax recognition certificates.",
  },
  centersPage: {
    hero: {
      title: "Our",
      highlightWord: "Centers",
      description:
        "Community hubs where we deliver impactful programs and services to empower lives across West Bengal",
      image:
        "https://images.unsplash.com/flagged/photo-1574098335395-18cf525e45d6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    introEyebrow: "NETWORK OF HOPE",
    introTitle: "Community Hubs",
    introDescription:
      "Our centers are more than just buildings; they are safe havens where children learn, women gain independence, and communities find the support they need to thrive.",
    activeCentersLabel: "Active Centers",
    directImpactValue: "1k+",
    directImpactLabel: "Direct Impact",
    ctaTitle: "Be Part of the Community",
    ctaDescription:
      "Whether as a volunteer, donor, or visitor, our centers are always open for those who want to contribute to our mission.",
    ctaPrimaryText: "Schedule a Visit",
    ctaPrimaryHref: "/contact",
    ctaSecondaryText: "Join as Volunteer",
    ctaSecondaryHref: "/volunteer",
    detailHeroDescriptions: {
      midnapore:
        "A hub for rural development and heritage preservation in the heart of Paschim Medinipur",
      narsa:
        "Our flagship center empowering communities through education, health, and skill development",
      gama: "Empowering women and families through education, healthcare, and community support",
    },
    detailSectionLabels: {
      aboutEyebrowMidnapore: "REGIONAL FOCUS",
      aboutEyebrowNarsa: "HUB OF ACTIVITY",
      aboutEyebrowGama: "COMMUNITY HUB",
      aboutHeading: "About the Center",
      programsEyebrow: "CENTER INITIATIVES",
      programsHeading: "Our Programs",
      galleryTitleMidnapore: "Regional Impacts",
      gallerySubtitleMidnapore:
        "Capturing the spirit of change across Midnapore's village communities",
      galleryTitleNarsa: "Center Moments",
      gallerySubtitleNarsa:
        "Glimpses of our activities and the lives we're touching daily",
      galleryTitleGama: "Center Gallery",
      gallerySubtitleGama:
        "Moments from our women empowerment programs and community initiatives",
      visitTitle: "Visit Us in Person",
    },
  },
  eventsPage: {
    heroBadge: "Community Mobilization & Outreach",
    heroTitle: "Grassroots Gatherings",
    heroHighlightWord: "& Health Camps.",
    heroDescription:
      "Direct on-ground interventions bringing specialist doctors, eye checkups, student workshops, and elderly care directly to rural communities across Bengal.",
    primaryBtnText: "Explore Schedule",
    secondaryBtnText: "Request a Camp in your Village",
    secondaryBtnHref: "/contact",
    spotlightBadge: "Spotlight Initiative",
    ctaEyebrow: "BRING AN INITIATIVE TO YOUR LOCAL AREA",
    ctaTitle: "Want to Host a Health Camp or Educational Workshop?",
    ctaDescription:
      "We collaborate with village panchayats, community schools, and local volunteers to set up free medical camps and eye screening programs.",
    ctaPrimaryText: "Submit Camp Request",
    ctaPrimaryHref: "/contact",
    ctaSecondaryText: "Join as a Medical Volunteer",
    ctaSecondaryHref: "/volunteer",
  },
  storiesPage: {
    hero: {
      title: "Stories of",
      highlightWord: "Change",
      description:
        "Real stories from the communities we serve, showcasing transformation, resilience, and hope",
      image: heroIllustration,
    },
    featuredEyebrow: "FEATURED NARRATIVE",
    moreTitle: "More Transformations",
    voicesEyebrow: "COMMUNITY VOICES",
    voicesTitle: "Echoes of Impact",
    detailCtaTitle: "Help Us Write More Stories of Transformation",
    detailCtaDescription:
      "Your contribution provides scholarships to students, medical care to remote villages, and livelihoods to local artisans.",
  },
  galleryPage: {
    hero: {
      title: "Our",
      highlightWord: "Gallery",
      description:
        "Moments that matter, lives we've touched, and the journey of transformation in our communities.",
      image: impactHero,
    },
    lightboxSubtitle: "Chirosuhrid Community Impact Archives",
    albums: [
      "SUGYAN",
      "SRICHARANESHU",
      "UNMESH",
      "SUHRID SWANIRBHAR",
      "YUVA SAMMELAN",
      "PATHACHAKRA",
      "SMARAN MANAN",
    ],
    slideshowPhotos: [],
  },
  volunteerPage: {
    hero: {
      title: "Join the",
      highlightWord: "Movement",
      description:
        "Service is the highest form of worship. Join our team of young changemakers dedicated to uplifting communities.",
      image: teamImage,
    },
    introEyebrow: "CULTURE OF SERVICE",
    introTitle: "Be Happy by Sharing",
    introHighlightWord: "Joy",
    introDescription:
      "We are a group of young people who believe in intentional living. We serve the economically challenged, supporting their journey towards dignity and self-reliance.",
    benefits: [
      { title: "Direct Impact", desc: "Make a real difference in communities" },
      { title: "Leadership", desc: "Develop communication and management skills" },
      { title: "Community", desc: "Join a passionate network of changemakers" },
      { title: "Experience", desc: "Gain hands-on experience in social work" },
    ],
    waysEyebrow: "CHOOSE YOUR PATH",
    waysTitle: "Ways to",
    waysHighlightWord: "Help",
    opportunities: [
      {
        title: "Education Support",
        program: "SUGYAN & UNMESH",
        description:
          "Help teach students in our free coaching centers, assist with homework, or conduct workshops.",
        iconName: "BookOpen",
        commitment: "4-6 hours/week",
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1270&auto=format&fit=crop",
      },
      {
        title: "Health Camp Assistant",
        program: "SRICHARANESHU",
        description:
          "Support our health camps by helping with registration, guiding patients, and organizing supplies.",
        iconName: "Stethoscope",
        commitment: "1-2 days/month",
        image:
          "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1170&auto=format&fit=crop",
      },
      {
        title: "Community Outreach",
        program: "YUVA SAMMELAN",
        description:
          "Visit communities, spread awareness about our programs, and help identify beneficiaries.",
        iconName: "Users",
        commitment: "Flexible",
        image:
          "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?q=80&w=1170&auto=format&fit=crop",
      },
      {
        title: "Livelihood Support",
        program: "SWANIRBHAR",
        description:
          "Help artisans with digital marketing, online store management, or skill development.",
        iconName: "Briefcase",
        commitment: "2-3 hours/week",
        image:
          "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1170&auto=format&fit=crop",
      },
    ],
    applyTitle: "Become a",
    applyHighlightWord: "Suhrid",
    applyDescription:
      "Let's discuss how your unique skills can support our mission. Fill out the application and our team will get in touch.",
    applyNote: "No experience needed for general roles",
    volunteerEmail: "volunteer@chirosuhrid.org",
  },
  donatePage: {
    hero: {
      title: "Fuel the",
      highlightWord: "Change",
      description:
        "Your contribution creates ripples of positive change. Join us in creating a more equitable future through sustained support.",
      image: donateImage,
    },
    heroButtonText: "Give Now",
    quickStats: [
      { value: "21", label: "Scholars Support" },
      { value: "50+", label: "Elderly Care" },
      { value: "100+", label: "Children Coached" },
      { value: "7", label: "Active Programs" },
    ],
    tiersEyebrow: "SELECT YOUR IMPACT",
    tiersTitle: "Choose your contribution",
    tiers: [
      {
        amount: "1000",
        title: "Supporter",
        impact: "Support 2 students with books",
        featured: false,
      },
      {
        amount: "5000",
        title: "Contributor",
        impact: "Organize health screening for 50 people",
        featured: true,
      },
      {
        amount: "15000",
        title: "Champion",
        impact: "Full year education for 1 student",
        featured: false,
      },
    ],
    customAmountLabel: "Or enter custom amount",
    whereEyebrow: "PURPOSEFUL GIVING",
    whereTitle: "Where your money goes",
    whereDescription:
      "We ensure every rupee is deployed with maximum efficiency. You can choose to support the cause that resonates most with you.",
    trustFactors: [
      { iconName: "Shield", title: "Transparent", desc: "100% visibility into fund usage" },
      { iconName: "FileText", title: "Tax Benefit", desc: "80G certificate for deductions" },
      { iconName: "Award", title: "Verified", desc: "Regular impact reports provided" },
    ],
    impactAreas: [
      {
        title: "Education",
        description: "Support scholarships, books, and free coaching.",
        iconName: "GraduationCap",
        examples: ["₹5,000 - Books for a student", "₹15,000 - Year scholarship"],
        tone: "blue",
      },
      {
        title: "Healthcare",
        description: "Support health camps and elderly medical supplies.",
        iconName: "Stethoscope",
        examples: ["₹2,000 - One camp supplies", "₹10,000 - Full health camp"],
        tone: "rose",
      },
      {
        title: "Empowerment",
        description: "Empower artisans with resources and training.",
        iconName: "Users",
        examples: ["₹3,000 - Artisan materials", "₹30,000 - Skill workshop"],
        tone: "purple",
      },
    ],
    waysSectionTitle: "Ways to Make an Impact",
    corporateTitle: "Corporate Partnerships",
    corporateDescription:
      "Align your brand with purpose. We create tailored CSR programs that deliver measurable social impact and employee engagement.",
    corporateButtonText: "Learn about Partnership",
    corporateImage:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800",
    advocacyTitle: "Advocacy",
    advocacyDescription: "Use your voice to spread awareness on critical social issues.",
    advocacyButtonText: "BECOME AN AMBASSADOR",
    skillTitle: "Skill-Based Volunteering",
    skillDescription:
      "Offer your expertise in design, tech, or strategy to help us scale our internal systems.",
    skillTags: ["Design", "Tech", "Marketing"],
    monthlyTitle: "Monthly Giving Circle",
    monthlyDescription:
      "Sustainable impact requires sustainable funding. Join our circle of monthly donors providing predictable support.",
    monthlyButtonText: "Join the Circle",
    monthlyMembersValue: "1.2k",
    monthlyMembersLabel: "Active Members",
    monthlyEfficiencyValue: "94%",
    monthlyEfficiencyLabel: "Fund Efficiency",
    finalCtaTitle: "Ready to make a difference",
    finalPrimaryText: "Start monthly giving",
    finalSecondaryText: "One-time donation",
    modalTitle: "Support Chirosuhrid",
    modalDescription:
      "100% of your gift directly funds rural students, elder support, and artisan self-reliance.",
  },
  contactPage: {
    hero: {
      title: "Stay",
      highlightWord: "Connected",
      description:
        "Have questions or want to get involved? Reach out to our team and let's start a conversation about change.",
      image: gamaImage,
    },
    formEyebrow: "DIRECT INQUIRY",
    formTitle: "Drop us a line",
    officeHours: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 1:00 PM"],
    regionalEyebrow: "LOCAL IMPACT",
    regionalTitle: "Regional Presence",
    offices: [
      { city: "Narsa", address: "Sabang, Paschim Medinipur", phone: "+91 97327 34055" },
      { city: "Gama", address: "Narayangarh, Paschim Medinipur", phone: "+91 97327 34055" },
      { city: "Midnapore", address: "Paschim Medinipur", phone: "+91 97327 34055" },
    ],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.0790883797845!2d88.43123057407121!3d22.650839679436096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89e523adb66f1%3A0x9ab71a877ebcfa2e!2sPulin%20Ave%2C%20Manikpur%2C%20Rajbari%2C%20Dum%20Dum%2C%20West%20Bengal%20700081!5e0!3m2!1sen!2sin!4v1776758702056!5m2!1sen!2sin",
  },
  chrome: {
    headerDonateText: "Donate Now",
    headerDonateHref: "/donate",
    dropdownEyebrow: "Focus Areas",
    dropdownTitle: "Empowering Communities",
    dropdownDescription:
      "Seven core programs focused on sustainable development and compassionate service.",
    dropdownFooterText: "See all initiatives",
    navAboutLabel: "About Us",
    navWorkLabel: "What We Do",
    navProgramsTitle: "Our Programs",
    navProgramsDesc: "Education, Health, and Livelihood initiatives",
    navImpactTitle: "Our Impact",
    navImpactDesc: "Measurable change in the communities we serve",
    navCentersTitle: "Our Centers",
    navCentersDesc: "Community hubs where we deliver our programs",
    navEventsTitle: "Events & Camps",
    navEventsDesc: "Health camps, eye clinics, and rural workshops",
    navStoriesLabel: "Stories",
    navGalleryLabel: "Gallery",
    navContactLabel: "Contact",
    footerRegdLine: "Chirosuhrid Social Welfare Society • Regd. NGO",
    footerCol1Title: "Organisation",
    footerCol2Title: "Programs",
    footerCol3Title: "Contact",
    footerSupportLinkText: "Support Our Mission",
    footerBadgeText: "",
    socialLinks: {
      facebook: "",
      instagram: "",
      linkedin: "",
      twitter: "",
    },
  },
};

function mergeSection<T extends Record<string, unknown>>(
  base: T,
  incoming?: Partial<T> | null
): T {
  if (!incoming || typeof incoming !== "object") return { ...base };
  const result = { ...base };
  for (const key of Object.keys(base) as Array<keyof T>) {
    const val = incoming[key];
    if (val === undefined || val === null) continue;
    const baseVal = base[key];
    if (Array.isArray(baseVal)) {
      result[key] = (Array.isArray(val) ? val : baseVal) as T[keyof T];
    } else if (baseVal && typeof baseVal === "object") {
      result[key] = mergeSection(
        baseVal as Record<string, unknown>,
        val as Record<string, unknown>
      ) as T[keyof T];
    } else {
      result[key] = val as T[keyof T];
    }
  }
  return result;
}

export function mergeSiteContent(incoming?: Partial<SiteContent> | null): SiteContent {
  if (!incoming || typeof incoming !== "object") return defaultSiteContent;
  return {
    home: mergeSection(defaultSiteContent.home, incoming.home),
    about: mergeSection(defaultSiteContent.about, incoming.about),
    manifesto: mergeSection(defaultSiteContent.manifesto, incoming.manifesto),
    programsPage: mergeSection(defaultSiteContent.programsPage, incoming.programsPage),
    impactPage: mergeSection(defaultSiteContent.impactPage, incoming.impactPage),
    centersPage: mergeSection(defaultSiteContent.centersPage, incoming.centersPage),
    eventsPage: mergeSection(defaultSiteContent.eventsPage, incoming.eventsPage),
    storiesPage: mergeSection(defaultSiteContent.storiesPage, incoming.storiesPage),
    galleryPage: mergeSection(defaultSiteContent.galleryPage, incoming.galleryPage),
    volunteerPage: mergeSection(defaultSiteContent.volunteerPage, incoming.volunteerPage),
    donatePage: mergeSection(defaultSiteContent.donatePage, incoming.donatePage),
    contactPage: mergeSection(defaultSiteContent.contactPage, incoming.contactPage),
    chrome: mergeSection(defaultSiteContent.chrome, incoming.chrome),
  };
}
