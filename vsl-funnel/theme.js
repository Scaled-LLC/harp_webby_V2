(() => {
  // Preserve UTM params across funnel links.
  const urlParams = new URLSearchParams(window.location.search);
  const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const hasAnyUtm = utmKeys.some((k) => !!urlParams.get(k));
  if (hasAnyUtm) {
    const links = document.querySelectorAll("a[href]");
    links.forEach((link) => {
      const rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;
      const isFunnelPath =
        rawHref.startsWith("/vsl-funnel/") ||
        rawHref === "/training" ||
        rawHref.startsWith("/training?") ||
        rawHref === "/watch" ||
        rawHref.startsWith("/watch?") ||
        rawHref === "/apply" ||
        rawHref.startsWith("/apply?") ||
        rawHref === "/call-confirmed" ||
        rawHref.startsWith("/call-confirmed?");
      if (!isFunnelPath) return;

      try {
        const nextUrl = new URL(rawHref, window.location.origin);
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

  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  if (isMobile) {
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
    { threshold: 0.01, rootMargin: "0px 0px 35% 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
})();
