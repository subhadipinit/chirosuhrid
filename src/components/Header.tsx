import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight, Instagram, Facebook } from "lucide-react";
import { XLogo } from "@/components/icons/XLogo";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { BrandLogo } from "@/components/BrandLogo";
import { resolveBrandDisplayName } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { safeHref } from "@/lib/sanitize";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { useCMS } from "@/context/CMSContext";

interface HeaderProps {
  isLight?: boolean;
}

export const Header = ({ isLight = false }: HeaderProps) => {
  const { siteSettings, siteContent } = useCMS();
  const ch = siteContent.chrome;
  const dynamicNav = [
    { title: ch.navAboutLabel, href: "/about" },
    {
      title: ch.navWorkLabel,
      items: [
        { title: ch.navProgramsTitle, href: "/programs", description: ch.navProgramsDesc },
        { title: ch.navImpactTitle, href: "/impact", description: ch.navImpactDesc },
        { title: ch.navCentersTitle, href: "/centers", description: ch.navCentersDesc },
        { title: ch.navEventsTitle, href: "/events", description: ch.navEventsDesc },
      ],
    },
    { title: ch.navStoriesLabel, href: "/stories" },
    { title: ch.navGalleryLabel, href: "/gallery" },
    { title: ch.navContactLabel, href: "/contact" },
  ];
  const dynamicMobileNav = [
    { group: "About", items: [{ title: ch.navAboutLabel, href: "/about" }] },
    {
      group: "Our Work",
      items: [
        { title: ch.navProgramsTitle, href: "/programs" },
        { title: ch.navImpactTitle, href: "/impact" },
        { title: ch.navCentersTitle, href: "/centers" },
        { title: ch.navEventsTitle, href: "/events" },
        { title: ch.navStoriesLabel, href: "/stories" },
        { title: ch.navGalleryLabel, href: "/gallery" },
      ],
    },
    { group: "Connect", items: [{ title: ch.navContactLabel, href: "/contact" }] },
  ];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHeaderActive = isScrolled || mobileMenuOpen;
  const textColorClass = isHeaderActive ? "text-secondary" : (isLight ? "text-white" : "text-secondary");
  const brandVariant = isHeaderActive ? "dark" : (isLight ? "light" : "dark");
  const brandLabel = resolveBrandDisplayName(siteSettings.siteName);
  const donateHref = safeHref(ch.headerDonateHref, { fallback: "/donate" });
  const instagramHref = safeHref(ch.socialLinks.instagram, { allowHash: false, fallback: "" });
  const twitterHref = safeHref(ch.socialLinks.twitter, { allowHash: false, fallback: "" });
  const facebookHref = safeHref(ch.socialLinks.facebook, { allowHash: false, fallback: "" });

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBanner />
        <header 
          className={`w-full transition-colors duration-300 border-b ${
            isHeaderActive 
              ? "bg-white/85 backdrop-blur-xl border-secondary/5 py-1 md:py-1.5" 
              : "bg-transparent border-transparent py-2 md:py-3"
          }`}
        >
          <nav className="container mx-auto flex h-16 md:h-[72px] items-center justify-between px-5 md:px-10">
            <Link
              to="/"
              aria-label={brandLabel}
              className="inline-flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-xl py-1"
            >
              <BrandLogo
                variant={brandVariant}
                size="header"
                siteName={siteSettings.siteName}
                customLogoSrc={siteSettings.siteLogo}
                className="transition-opacity duration-200 group-hover:opacity-90"
              />
            </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex" delayDuration={0}>
            <NavigationMenuList className="gap-1">
              {dynamicNav.map((item, index) => (
                <NavigationMenuItem key={index}>
                  {"items" in item ? (
                    <>
                      <NavigationMenuTrigger className={`h-11 px-3.5 xl:px-5 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] hover:text-primary transition-colors bg-transparent border-none ${textColorClass}`}>
                        {item.title}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="flex w-[600px] overflow-hidden">
                          <div className="w-1/3 bg-secondary p-8 text-white flex flex-col justify-between">
                            <div>
                              <span className="text-[9px] font-black uppercase tracking-widest text-primary mb-4 block">{ch.dropdownEyebrow}</span>
                              <h4 className="text-xl font-black tracking-tightest leading-tight mb-4">{ch.dropdownTitle}</h4>
                              <p className="text-[11px] font-medium text-white/50 leading-relaxed">
                                {ch.dropdownDescription}
                              </p>
                            </div>
                            <div className="pt-8 border-t border-white/10">
                              <Link to="/programs" className="text-[9px] font-black uppercase tracking-widest text-white hover:text-primary transition-colors flex items-center gap-2">
                                {ch.dropdownFooterText} <ArrowRight size={12} />
                              </Link>
                            </div>
                          </div>
                          <ul className="w-2/3 grid gap-2 p-6">
                            {item.items.map((subItem, subIndex) => (
                              <li key={subIndex}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    to={subItem.href}
                                    className="group flex flex-col select-none space-y-1 rounded-2xl p-4 leading-none no-underline outline-none transition-all hover:bg-primary/5 border border-transparent hover:border-primary/10"
                                  >
                                    <div className="text-[13px] font-black tracking-tight text-secondary group-hover:text-primary transition-colors flex items-center gap-2">
                                      {subItem.title}
                                      <div className="h-1 w-1 bg-primary rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                                    </div>
                                    {subItem.description && (
                                      <p className="line-clamp-1 text-[11px] font-medium leading-relaxed text-secondary/40 group-hover:text-secondary/60">
                                        {subItem.description}
                                      </p>
                                    )}
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        to={item.href}
                        className={`group inline-flex h-11 w-max items-center justify-center bg-transparent px-3.5 xl:px-5 py-2 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] hover:text-primary focus:outline-none transition-colors ${textColorClass}`}
                      >
                        {item.title}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="hidden lg:flex items-center gap-6">
            <Button variant="default" size="sm" className="px-8 font-bold bg-primary hover:bg-primary-dark text-white rounded-full transition-all" asChild>
              <Link to={donateHref}>{ch.headerDonateText}</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              className={`p-2 rounded-lg hover:bg-secondary/10 transition-colors touch-manipulation ${textColorClass}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>
      </div>

      {/* Premium Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden bg-white flex flex-col h-screen w-screen animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="relative h-full flex flex-col">
            {/* Header in Overlay */}
            <div className="flex h-16 md:h-20 items-center justify-between px-6 border-b border-secondary/5 shrink-0">
              <Link to="/" aria-label={brandLabel} onClick={() => setMobileMenuOpen(false)}>
                <BrandLogo
                  variant="dark"
                  size="header"
                  siteName={siteSettings.siteName}
                  customLogoSrc={siteSettings.siteLogo}
                />
              </Link>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="p-2 rounded-full bg-secondary/10 text-secondary"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-12">
              <div className="space-y-10">
                {dynamicMobileNav.map((group, index) => (
                  <div key={index} className="space-y-6">
                    <span className="text-[10px] font-black text-primary tracking-[0.4em] uppercase">{group.group}</span>
                    <div className="grid gap-5">
                      {group.items.map((item, itemIndex) => (
                        <Link
                          key={itemIndex}
                          to={item.href}
                          className="group flex items-center justify-between text-4xl md:text-5xl font-black tracking-tightest text-secondary active:text-primary transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <span>{item.title}</span>
                          <ArrowRight size={28} className="text-primary/20" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions & Socials */}
            <div className="p-8 bg-[#F9FAFB] space-y-8 shrink-0 border-t border-secondary/5">
              <div className="flex gap-4">
                <Button variant="default" size="default" className="flex-1 h-14 bg-primary text-white font-black uppercase tracking-widest text-[11px] rounded-2xl shadow-xl shadow-primary/20" asChild onClick={() => setMobileMenuOpen(false)}>
                  <Link to={donateHref}>{ch.headerDonateText}</Link>
                </Button>
                <Button variant="default" size="default" className="flex-1 h-14 bg-secondary text-white font-black uppercase tracking-widest text-[11px] rounded-2xl shadow-xl transition-all" asChild onClick={() => setMobileMenuOpen(false)}>
                  <Link to="/volunteer">Volunteer</Link>
                </Button>
              </div>
              
              <div className="flex items-center justify-between pt-4 pb-2">
                <div className="flex gap-8">
                  {instagramHref && (
                    <a
                      href={instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="text-secondary/50 hover:text-primary transition-colors"
                    >
                      <Instagram size={22} />
                    </a>
                  )}
                  {twitterHref && (
                    <a
                      href={twitterHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X"
                      className="text-secondary/50 hover:text-primary transition-colors"
                    >
                      <XLogo size={20} />
                    </a>
                  )}
                  {facebookHref && (
                    <a
                      href={facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="text-secondary/50 hover:text-primary transition-colors"
                    >
                      <Facebook size={22} />
                    </a>
                  )}
                </div>
                <span className="text-[9px] font-black text-secondary/30 uppercase tracking-widest">
                  est. 2016
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
