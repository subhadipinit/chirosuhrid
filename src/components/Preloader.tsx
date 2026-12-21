import React, { useEffect, useLayoutEffect, useState } from "react";
import { useCMS } from "@/context/CMSContext";
import { BrandLogoMark } from "@/components/BrandLogo";
import {
  resolveBrandDisplayName,
  resolveCustomLogoOverride,
  splitBrandWordmark,
} from "@/lib/brand";

const PRELOADER_SESSION_KEY = "suhrid_preloader_seen";
const SKIP_PRELOADER_PATH_RE = /(?:^|\/)(?:ezio|admin)(?:\/|$)/i;
const EASE_OUT_CURVE = "cubic-bezier(0.22, 1, 0.36, 1)";

declare global {
  interface Window {
    __SUHRID_BOOT_START__?: number;
  }
}

function shouldSkipPreloader(): boolean {
  if (typeof window === "undefined") return true;
  if (SKIP_PRELOADER_PATH_RE.test(window.location.pathname || "/")) return true;
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
}

interface PreloaderEmblemProps {
  customLogoSrc: string;
  brandName: string;
  className: string;
  animated?: boolean;
}

const PreloaderEmblem: React.FC<PreloaderEmblemProps> = ({
  customLogoSrc,
  brandName,
  className,
  animated = false,
}) => {
  if (customLogoSrc) {
    return (
      <div
        className={`${className} rounded-full bg-white border border-[#1F1B16]/[0.08] p-2.5 flex items-center justify-center overflow-hidden`}
      >
        <img
          src={customLogoSrc}
          alt={brandName}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }
  return <BrandLogoMark className={className} animated={animated} />;
};

export const Preloader: React.FC = () => {
  const { siteSettings } = useCMS();
  const [reducedMotion] = useState(prefersReducedMotion);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(shouldSkipPreloader);

  const customLogoSrc = resolveCustomLogoOverride(siteSettings.siteLogo);
  const brandName = resolveBrandDisplayName(siteSettings.siteName);
  const { primary, secondary } = splitBrandWordmark(brandName);

  // Hand off seamlessly from the pre-hydration boot layer in index.html without a frame gap.
  useLayoutEffect(() => {
    const rootEl = document.documentElement;
    document.getElementById("suhrid-boot-loader")?.remove();
    rootEl.classList.remove("suhrid-preloading");

    if (!isDone && !isExiting) {
      rootEl.classList.add("suhrid-preloader-lock");
    } else {
      rootEl.classList.remove("suhrid-preloader-lock");
    }

    return () => {
      rootEl.classList.remove("suhrid-preloading", "suhrid-preloader-lock");
    };
  }, [isDone, isExiting]);

  useEffect(() => {
    if (isDone) return;

    const bootStart = window.__SUHRID_BOOT_START__;
    const mountStart = performance.now();
    const alreadyWaited = typeof bootStart === "number" ? Math.max(0, mountStart - bootStart) : 0;

    const minMs = reducedMotion ? 80 : Math.max(600, 850 - alreadyWaited);
    const maxMs = reducedMotion ? 260 : 1800;
    const settleBeatMs = reducedMotion ? 0 : 80;
    const exitDurationMs = reducedMotion ? 150 : 440;

    let rafId = 0;
    let settleTimer: number | undefined;
    let doneTimer: number | undefined;
    let startedExit = false;
    let windowLoaded = document.readyState === "complete";

    const dismiss = () => {
      if (startedExit) return;
      startedExit = true;
      setProgress(100);
      try {
        window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }

      settleTimer = window.setTimeout(() => {
        document.documentElement.classList.remove("suhrid-preloader-lock");
        setIsExiting(true);
        doneTimer = window.setTimeout(() => setIsDone(true), exitDurationMs);
      }, settleBeatMs);
    };

    const tick = (now: number) => {
      const elapsed = now - mountStart;
      const ratio = Math.min(1, elapsed / minMs);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const ready = windowLoaded || document.readyState === "complete";
      const cap = ready ? 100 : 92;
      const pct = Math.min(cap, Math.round(eased * cap));

      setProgress(pct);

      if ((elapsed >= minMs && ready) || elapsed >= maxMs) {
        dismiss();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleLoad = () => {
      windowLoaded = true;
      if (performance.now() - mountStart >= minMs) {
        dismiss();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("load", handleLoad);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("load", handleLoad);
      if (settleTimer) window.clearTimeout(settleTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, [isDone, reducedMotion]);

  if (isDone) return null;

  const curtainMotionClass = reducedMotion
    ? `transition-opacity duration-150 ease-out ${isExiting ? "opacity-0" : "opacity-100"}`
    : `transition-transform will-change-transform ${
        isExiting ? "-translate-y-full" : "translate-y-0"
      }`;

  const curtainMotionStyle = reducedMotion
    ? undefined
    : {
        transitionDuration: "440ms",
        transitionTimingFunction: EASE_OUT_CURVE,
      };

  const stageExitClass =
    isExiting && !reducedMotion
      ? "opacity-0 -translate-y-2 transition-[opacity,transform] duration-200"
      : "opacity-100 translate-y-0";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${brandName}`}
      aria-hidden={isExiting}
      style={curtainMotionStyle}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#F7F4EE] border-b border-[#1F1B16]/[0.08] px-6 select-none touch-none ${
        isExiting ? "pointer-events-none" : ""
      } ${curtainMotionClass}`}
    >
      <div
        style={!reducedMotion ? { transitionTimingFunction: EASE_OUT_CURVE } : undefined}
        className={`w-full max-w-[260px] flex flex-col items-center text-center ${stageExitClass}`}
      >
        <div className="w-20 h-20 flex items-center justify-center">
          <PreloaderEmblem
            customLogoSrc={customLogoSrc}
            brandName={brandName}
            className="w-20 h-20"
            animated={!reducedMotion}
          />
        </div>

        <div className="mt-5 min-h-[48px] flex flex-col items-center justify-center suhrid-wordmark-enter">
          <span className="font-poppins font-semibold text-[22px] leading-7 tracking-[-0.02em] text-[#1F1B16]">
            {primary}
          </span>
          {secondary && (
            <span className="mt-1 text-[12px] leading-4 font-medium tracking-[0.04em] text-[#065F46]">
              {secondary}
            </span>
          )}
        </div>

        <div className="mt-6 w-52 suhrid-progress-enter">
          <div className="w-full h-[2px] rounded-full bg-[#1F1B16]/[0.08] overflow-hidden">
            <div
              className="h-full w-full origin-left rounded-full bg-[#047857]"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[12px] leading-4 text-[#6E655A] tabular-nums">
            <span>Sharing happiness</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RouteLoader: React.FC = () => {
  const { siteSettings } = useCMS();
  const customLogoSrc = resolveCustomLogoOverride(siteSettings.siteLogo);
  const brandName = resolveBrandDisplayName(siteSettings.siteName);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-[#F7F4EE] px-6 suhrid-route-loader-enter"
    >
      <PreloaderEmblem
        customLogoSrc={customLogoSrc}
        brandName={brandName}
        className="w-12 h-12"
      />

      <div className="mt-4 w-28 h-[2px] rounded-full bg-[#1F1B16]/[0.08] overflow-hidden">
        <div className="h-full w-1/2 rounded-full bg-[#047857] suhrid-route-wave" />
      </div>

      <span className="mt-3 text-[12px] leading-4 font-medium text-[#5E554A]">
        Loading
      </span>
    </div>
  );
};
