(function init() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
    return;
  }

  // Preserve UTM params across funnel links (sam_zia_funnel)
  const urlParams = new URLSearchParams(window.location.search);
  const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const hasAnyUtm = utmKeys.some((k) => !!urlParams.get(k));
  if (hasAnyUtm) {
    const links = document.querySelectorAll("a[href]");
    links.forEach((link) => {
      const rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;
      const isFunnelPath =
        rawHref.includes("vsl-apply.html") ||
        rawHref.includes("call-confirmed.html") ||
        rawHref === "index.html" ||
        rawHref.startsWith("index.html?");
      if (!isFunnelPath) return;

      try {
        const nextUrl = new URL(rawHref, window.location.href);
        utmKeys.forEach((key) => {
          const value = urlParams.get(key);
          if (value && !nextUrl.searchParams.has(key)) nextUrl.searchParams.set(key, value);
        });
        link.setAttribute("href", nextUrl.pathname + nextUrl.search);
      } catch (_) {
        // no-op
      }
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  const isSmallMobile = window.matchMedia("(max-width: 480px)").matches;
  if (isSmallMobile) {
    reveals.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px 60px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
})();
