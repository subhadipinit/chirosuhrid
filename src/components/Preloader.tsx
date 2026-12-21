import React, { useEffect, useState } from "react";
import { useCMS } from "@/context/CMSContext";
import { BrandLogoMark } from "@/components/BrandLogo";
import { resolveBrandDisplayName, resolveCustomLogoOverride } from "@/lib/brand";

const PRELOADER_SESSION_KEY = "suhrid_preloader_seen";

export const Preloader: React.FC = () => {
  const { siteSettings } = useCMS();
  const [progress, setProgress] = useState(50);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(() => {
    try {
      return sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1" || document.readyState === "complete";
    } catch {
      return false;
    }
  });

  const customLogoSrc = resolveCustomLogoOverride(siteSettings.siteLogo);
  const brandName = resolveBrandDisplayName(siteSettings.siteName);

  useEffect(() => {
    if (isDone) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const maxMs = reduced ? 80 : 250;
    const start = performance.now();
    let rafId = 0;
    let doneTimer: number | undefined;
    let startedExit = false;

    const dismiss = () => {
      if (startedExit) return;
      startedExit = true;
      setProgress(100);
      try {
        sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setIsExiting(true);
      doneTimer = window.setTimeout(() => setIsDone(true), reduced ? 40 : 180);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const ready = document.readyState === "complete";
      const pct = Math.min(ready ? 100 : 90, Math.round(50 + (elapsed / maxMs) * 50));
      setProgress(pct);

      if (ready || elapsed >= maxMs) {
        dismiss();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("load", dismiss);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("load", dismiss);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, [isDone]);

  if (isDone) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center transition-opacity duration-200 ease-out ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {customLogoSrc ? (
        <img
          src={customLogoSrc}
          alt={brandName}
          className="w-16 h-16 object-contain"
        />
      ) : (
        <BrandLogoMark className="w-16 h-16" />
      )}
      <div className="mt-4 w-20 h-[2px] rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export const RouteLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-white">
    <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-primary animate-spin" />
  </div>
);
