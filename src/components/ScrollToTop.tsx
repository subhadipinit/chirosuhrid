import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    let rawId = hash.slice(1);
    try {
      rawId = decodeURIComponent(rawId);
    } catch {
      // Use raw fragment if malformed encoding
    }

    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 20;

    const tryScroll = () => {
      if (cancelled) return;
      const element = rawId ? document.getElementById(rawId) : null;
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
      attempts += 1;
      if (attempts < maxAttempts) {
        window.setTimeout(tryScroll, 50);
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    };

    tryScroll();
    return () => {
      cancelled = true;
    };
  }, [pathname, hash]);

  return null;
};
