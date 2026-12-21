import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, ArrowRight, ArrowUpRight } from "lucide-react";
import { XLogo } from "@/components/icons/XLogo";
import { BrandLogo } from "@/components/BrandLogo";
import { resolveBrandDisplayName } from "@/lib/brand";
import { useCMS } from "@/context/CMSContext";
import {
  formatWhatsAppUrl,
  safeHref,
  sanitizeEmailAddress,
  sanitizeTel,
} from "@/lib/sanitize";

const FOOTER_FOCUS_CLS =
  "rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F46] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EE]";

const FOOTER_LINK_CLS = `hover:text-[#1F1B16] transition-colors duration-150 ${FOOTER_FOCUS_CLS}`;

export const Footer: React.FC = () => {
  const { siteSettings, siteContent, programs } = useCMS();
  const ch = siteContent.chrome;
  const siteName = resolveBrandDisplayName(siteSettings.siteName);
  const contactEmail = siteSettings.contactEmail || "contact@suhrid.org";
  const contactPhone = siteSettings.contactPhone || "+91 97327 34055";
  const address = siteSettings.address || "Midnapore & Kolkata, West Bengal, India";

  const socialItems = [
    { Icon: Facebook, label: "Facebook", href: safeHref(ch.socialLinks.facebook, { allowHash: false, fallback: "" }) },
    { Icon: Instagram, label: "Instagram", href: safeHref(ch.socialLinks.instagram, { allowHash: false, fallback: "" }) },
    { Icon: Linkedin, label: "LinkedIn", href: safeHref(ch.socialLinks.linkedin, { allowHash: false, fallback: "" }) },
    { Icon: XLogo, label: "X", href: safeHref(ch.socialLinks.twitter, { allowHash: false, fallback: "" }) },
  ].filter((item) => Boolean(item.href));

  const whatsappHref = formatWhatsAppUrl(siteSettings.whatsapp);
  const safeEmail = sanitizeEmailAddress(contactEmail);
  const safePhoneTel = sanitizeTel(contactPhone);

  return (
    <footer className="bg-[#F7F4EE] text-[#5E554A] border-t border-[#1F1B16]/[0.08]">
      <div className="container mx-auto px-6 md:px-10 pt-14 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1F1B16]/[0.08]">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              to="/"
              aria-label={siteName}
              className={`inline-flex items-center group ${FOOTER_FOCUS_CLS}`}
            >
              <BrandLogo
                variant="dark"
                size="footer"
                siteName={siteSettings.siteName}
                customLogoSrc={siteSettings.siteLogo}
                className="transition-opacity duration-150 group-hover:opacity-85"
              />
            </Link>

            <p className="text-sm text-[#5E554A] leading-relaxed max-w-sm">
              {siteSettings.siteTagline ||
                "Sharing happiness to create an empowered, self-reliant rural world."}
            </p>

            <p className="text-xs text-[#6E655A]">{ch.footerRegdLine}</p>

            {socialItems.length > 0 && (
              <div className="flex items-center gap-4 pt-1">
                {socialItems.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-[#5E554A] ${FOOTER_LINK_CLS}`}
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4 stroke-[1.5]" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Minimal Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="text-[13px] font-poppins font-medium text-[#1F1B16]">
                {ch.footerCol1Title}
              </h3>
              <ul className="space-y-2 text-sm text-[#5E554A]">
                <li>
                  <Link to="/about" className={FOOTER_LINK_CLS}>
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/impact" className={FOOTER_LINK_CLS}>
                    Impact
                  </Link>
                </li>
                <li>
                  <Link to="/centers" className={FOOTER_LINK_CLS}>
                    Centers
                  </Link>
                </li>
                <li>
                  <Link to="/stories" className={FOOTER_LINK_CLS}>
                    Stories
                  </Link>
                </li>
                <li>
                  <Link to="/events" className={FOOTER_LINK_CLS}>
                    Events
                  </Link>
                </li>
                <li>
                  <Link to="/volunteer" className={FOOTER_LINK_CLS}>
                    Volunteer
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-[13px] font-poppins font-medium text-[#1F1B16]">
                {ch.footerCol2Title}
              </h3>
              <ul className="space-y-2 text-sm text-[#5E554A]">
                {programs.slice(0, 4).map((prog, idx) => (
                  <li key={prog.id || idx}>
                    <Link
                      to={safeHref(prog.href, { fallback: "/programs" })}
                      className={FOOTER_LINK_CLS}
                    >
                      {prog.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/gallery" className={FOOTER_LINK_CLS}>
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/donate"
                    className={`group inline-flex items-center gap-1.5 text-[#047857] hover:text-[#065F46] font-medium transition-colors duration-150 ${FOOTER_FOCUS_CLS}`}
                  >
                    <span>{ch.footerSupportLinkText}</span>
                    <ArrowRight
                      aria-hidden="true"
                      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                      className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3 className="text-[13px] font-poppins font-medium text-[#1F1B16]">
                {ch.footerCol3Title}
              </h3>
              <div className="space-y-2 text-sm text-[#5E554A]">
                <p className="leading-relaxed">{address}</p>
                <a
                  href={`mailto:${safeEmail}`}
                  className={`block text-[#1F1B16] hover:text-[#047857] transition-colors duration-150 truncate ${FOOTER_FOCUS_CLS}`}
                >
                  {contactEmail}
                </a>
                <a
                  href={`tel:${safePhoneTel}`}
                  className={`block tabular-nums ${FOOTER_LINK_CLS}`}
                >
                  {contactPhone}
                </a>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-1 text-xs font-medium text-[#047857] hover:text-[#065F46] pt-0.5 transition-colors duration-150 ${FOOTER_FOCUS_CLS}`}
                  >
                    <span>WhatsApp Helpline</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                      className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E655A]">
          <span>
            &copy; {new Date().getFullYear()} {siteName}. All rights reserved.
          </span>

          <div className="flex items-center gap-4">
            <Link to="/admin" className={`text-[#5E554A] ${FOOTER_LINK_CLS}`}>
              Staff Portal
            </Link>
            <span className="text-[#1F1B16]/20">&middot;</span>
            <Link
              to="/ezio"
              className={`group inline-flex items-center gap-1.5 text-[#6E655A] hover:text-[#1F1B16] transition-colors duration-150 ${FOOTER_FOCUS_CLS}`}
              aria-label="Crafted by eZ!o — Developer Portfolio"
            >
              <span>Crafted by</span>
              <span className="font-poppins font-medium text-[#1F1B16] group-hover:text-[#047857] underline decoration-[#1F1B16]/20 underline-offset-4 group-hover:decoration-[#047857]/60 transition-colors duration-150">
                eZ!o
              </span>
              <ArrowRight
                aria-hidden="true"
                style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                className="w-3.5 h-3.5 stroke-[1.5] text-[#6E655A] group-hover:text-[#047857] transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
