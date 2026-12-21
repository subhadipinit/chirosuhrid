(function () {
  try {
    if (window.sessionStorage.getItem("suhrid_preloader_seen") === "1") return;
    var pathname = window.location.pathname || "/";
    if (/(?:^|\/)(?:ezio|admin)(?:\/|$)/i.test(pathname)) return;
    window.__SUHRID_BOOT_START__ =
      typeof window.performance !== "undefined" && window.performance.now
        ? window.performance.now()
        : Date.now();
    document.documentElement.classList.add("suhrid-preloading");
  } catch (e) {
    // Ignore storage or DOM access restrictions
  }
})();
