import { useEffect } from "react";
import ezioPortrait from "@/assets/ezio-portrait.png";
import {
  OrbitHero,
  type OrbitHeroCardItem,
} from "@/components/ui/orbit-cards-hero";

const PORTFOLIO_ORBIT_CARDS: OrbitHeroCardItem[] = [
  {
    title: "TypeScript",
    subtitle: "Strict type safety.",
    tone: "b",
    hasBackdrop: true,
    icon: "code",
  },
  {
    title: "React 18",
    subtitle: "Modular UI tree.",
    tone: "t",
    icon: "layers",
  },
  {
    title: "Supabase",
    subtitle: "Auth, CMS & live sync.",
    tone: "g",
    icon: "database",
  },
  {
    title: "Git",
    subtitle: "Clean history.",
    tone: "o",
    icon: "git",
  },
  {
    title: "Vite",
    subtitle: "Fast builds.",
    tone: "k",
    icon: "terminal",
  },
  {
    title: "API",
    subtitle: "Typed REST.",
    tone: "p",
    icon: "braces",
  },
];

const INSTAGRAM_URL = "https://www.instagram.com/aslisubha/";

const Portfolio = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Subhadip Bera (eZ!o) — Developer Portfolio";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden bg-[#FBFAF7] text-[#141414] font-sans antialiased selection:bg-[#047857]/15 selection:text-[#065F46]">
      <main className="h-full">
        <OrbitHero
          fullscreen
          tileTheme="coder"
          brand="eZ!o"
          brandSup="dev"
          brandHref="/ezio"
          navItems={[]}
          topRightCta={{ label: "Chirosuhrid", href: "/" }}
          titleLine1="Interfaces built"
          titleLine2="with quiet craft."
          subtitle={
            "I'm Subhadip Bera (eZ!o) — I design and build web products\nwith clean TypeScript, live CMS tools, and thoughtful UI."
          }
          primaryCta=""
          secondaryCta=""
          centerImageSrc={ezioPortrait}
          centerImageAlt="Portrait of Subhadip Bera (eZ!o)"
          orbitCards={PORTFOLIO_ORBIT_CARDS}
          leftCard={{
            title: "Design to\nproduction.",
            description: "React, TypeScript &\nSupabase systems.",
          }}
          rightCard={{
            title: "Built for\nreal teams.",
            description: "Custom CMS, gallery &\nadmin workflows.",
            badges: ["TS", "UI"],
          }}
          badgeText="DEVELOPER • CRAFTED BY EZ!O —"
          leftCornerText={"Developer portfolio\n& UI engineering."}
          leftCornerLinkLabel="@aslisubha"
          leftCornerHref={INSTAGRAM_URL}
          showTrustAvatars={false}
          rightCornerText={"Clean code.\nQuiet craft."}
          ringSeconds={46}
        />
      </main>
    </div>
  );
};

export default Portfolio;
