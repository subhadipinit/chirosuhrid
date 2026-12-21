import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import { XLogo } from "@/components/icons/XLogo";
import { useCMS } from "@/context/CMSContext";
import {
  formatWhatsAppUrl,
  safeAssetUrl,
  safeHref,
  sanitizeEmailAddress,
  sanitizeTel,
} from "@/lib/sanitize";

export const Footer: React.FC = () => {
  const { siteSettings, siteContent, programs } = useCMS();
  const ch = siteContent.chrome;
  const siteName = siteSettings.siteName || "SUHRID";
  const contactEmail = siteSettings.contactEmail || "contact@suhrid.org";
  const contactPhone = siteSettings.contactPhone || "+91 97327 34055";
  const address = siteSettings.address || "Midnapore & Kolkata, West Bengal, India";

  const socialItems = [
    { Icon: Facebook, label: "Facebook", href: safeHref(ch.socialLinks.facebook, { allowHash: false, fallback: "" }) },
    { Icon: Instagram, label: "Instagram", href: safeHref(ch.socialLinks.instagram, { allowHash: false, fallback: "" }) },
    { Icon: Linkedin, label: "LinkedIn", href: safeHref(ch.socialLinks.linkedin, { allowHash: false, fallback: "" }) },
    { Icon: XLogo, label: "X", href: safeHref(ch.socialLinks.twitter, { allowHash: false, fallback: "" }) },
  ].filter((item) => Boolean(item.href));

  const logoSrc = safeAssetUrl(siteSettings.siteLogo, { allowImageDataUrl: true, fallback: "/logo.png" }) || "/logo.png";
  const whatsappHref = formatWhatsAppUrl(siteSettings.whatsapp);
  const safeEmail = sanitizeEmailAddress(contactEmail);
  const safePhoneTel = sanitizeTel(contactPhone);

  return (
    <footer className="bg-[#0B121E] text-slate-300 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-10 pt-12 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src={logoSrc}
                alt={siteName}
                className="h-10 w-10 object-contain shrink-0"
              />
              <span className="text-xl font-poppins font-semibold tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                {siteName}
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {siteSettings.siteTagline ||
                "Sharing happiness to create an empowered, self-reliant rural world."}
            </p>

            <p className="text-xs text-slate-500">{ch.footerRegdLine}</p>

            {socialItems.length > 0 && (
              <div className="flex items-center gap-4 pt-1">
                {socialItems.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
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
              <h3 className="text-xs font-poppins font-semibold text-white">
                {ch.footerCol1Title}
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/impact" className="hover:text-white transition-colors">
                    Impact
                  </Link>
                </li>
                <li>
                  <Link to="/centers" className="hover:text-white transition-colors">
                    Centers
                  </Link>
                </li>
                <li>
                  <Link to="/stories" className="hover:text-white transition-colors">
                    Stories
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-white transition-colors">
                    Events
                  </Link>
                </li>
                <li>
                  <Link to="/volunteer" className="hover:text-white transition-colors">
                    Volunteer
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-poppins font-semibold text-white">
                {ch.footerCol2Title}
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                {programs.slice(0, 4).map((prog, idx) => (
                  <li key={prog.id || idx}>
                    <Link
                      to={safeHref(prog.href, { fallback: "/programs" })}
                      className="hover:text-white transition-colors"
                    >
                      {prog.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/gallery" className="hover:text-white transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/donate"
                    className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                  >
                    {ch.footerSupportLinkText} &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3 className="text-xs font-poppins font-semibold text-white">
                {ch.footerCol3Title}
              </h3>
              <div className="space-y-2 text-sm text-slate-400">
                <p className="leading-relaxed">{address}</p>
                <a
                  href={`mailto:${safeEmail}`}
                  className="block text-slate-200 hover:text-emerald-300 transition-colors truncate"
                >
                  {contactEmail}
                </a>
                <a
                  href={`tel:${safePhoneTel}`}
                  className="block hover:text-white transition-colors tabular-nums"
                >
                  {contactPhone}
                </a>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-emerald-400 hover:text-emerald-300 pt-0.5 transition-colors"
                  >
                    WhatsApp Helpline &rarr;
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            &copy; {new Date().getFullYear()} {siteName}. All rights reserved.
          </span>

          <div className="flex items-center gap-4">
            <Link to="/admin" className="text-slate-400 hover:text-white transition-colors">
              Staff Portal
            </Link>
            <span className="text-white/15">&middot;</span>
            <a
              href="https://www.instagram.com/aslisubha/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors"
              aria-label="Crafted by eZ!o"
            >
              <span>Crafted by</span>
              <span className="font-poppins font-medium text-slate-200 group-hover:text-emerald-300 underline decoration-white/20 underline-offset-4 group-hover:decoration-emerald-400/60 transition-colors">
                eZ!o
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5] text-slate-500 group-hover:text-emerald-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
