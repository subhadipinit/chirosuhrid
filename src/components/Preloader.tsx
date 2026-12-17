import React, { useEffect, useState } from "react";
import { useCMS } from "@/context/CMSContext";

export const Preloader: React.FC = () => {
  const { siteSettings } = useCMS();
  const [progress, setProgress] = useState(25);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const logoSrc = siteSettings.siteLogo || "/logo.png";

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const minMs = reduced ? 100 : 480;
    const maxMs = reduced ? 200 : 950;
    const start = performance.now();
    let rafId = 0;
    let exitTimer: number | undefined;
    let doneTimer: number | undefined;
    let startedExit = false;

    const dismiss = () => {
      if (startedExit) return;
      startedExit = true;
      setProgress(100);
      exitTimer = window.setTimeout(() => {
        setIsExiting(true);
        doneTimer = window.setTimeout(() => setIsDone(true), reduced ? 80 : 320);
      }, reduced ? 20 : 120);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const ready = document.readyState === "complete";
      const pct = Math.min(ready ? 100 : 85, Math.round(25 + (elapsed / minMs) * 75));
      setProgress(pct);

      if ((elapsed >= minMs && ready) || elapsed >= maxMs) {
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
      if (exitTimer) window.clearTimeout(exitTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center transition-opacity duration-300 ease-out ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <img
        src={logoSrc}
        alt={siteSettings.siteName || "SUHRID"}
        className="w-16 h-16 object-contain"
      />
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
