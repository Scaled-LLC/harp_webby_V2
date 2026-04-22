# Harp Webby - LLM Guide

> **Last updated:** 2026-04-22 (re-inserted `/almost-there` OTO page into webinar funnel — HomePage opt-in now routes to `/almost-there`, which then routes to `/confirmation` via "No Thank You" link or Fanbasis checkout success)

---

## 1. Project Overview

React SPA marketing funnel for **Harp Media Method** (agency coaching). Leads → webinar/training opt-in → VSL → strategy call booking.

**No auth, no SSR, no global state, no backend API.**

---

## 2. Tech Stack

| Category | Tech | Version |
|----------|------|---------|
| Framework | React | 19.0 |
| Language | TypeScript (strict) | 5.7.2 |
| Build | Vite | 6.1.0 |
| Runtime/PM | Bun | - |
| Routing | React Router | 7.1.1 |
| Styling | Tailwind CSS | 4.1.3 |
| CMS | Sanity | 6.24.1 |
| Database | Supabase | 2.49.1 |
| Analytics | PostHog, Meta Pixel, Hyros, Vercel Analytics, Vercel Speed Insights | - |
| Phone Input | intl-tel-input | 17.0.8 |
| Video | Wistia | - |
| Booking | iClosed | - |
| Survey | Typeform (loaded dynamically) | - |
| Webhooks | Zapier | - |
| Deploy | Vercel | - |

---

## 3. Folder Structure

```
src/
├ main.tsx                    # Boot: prefetch → analytics → mount
├ App.tsx                     # RouterProvider + Vercel Analytics + Speed Insights (both lazy)
├ router.tsx                  # 3 layout groups, 13 routes (lazyPage helper)
├ config.ts                   # All API keys, URLs, webhooks
│
├ components/
│   ├ forms/
│   │   ├ OptInForm.tsx       # Lead capture → Zapier + Supabase + PostHog + Meta
│   │   ├ QualifierForm.tsx   # Contact fields + pre-submit credit check → dmWebhook + Supabase + PostHog + Meta → conditional redirect. Yes/no qualifier question gated behind `config.dmQualifier.questionEnabled` (currently off).
│   │   ├ PhoneField.tsx      # intl-tel-input wrapper
│   │   ├ ConsentCheckboxes.tsx # Optional SMS consent
│   │   └ FormFooter.tsx      # Shared legal links + SSL badge (used by both forms)
│   ├ layout/
│   │   ├ WebinarLayout.tsx   # Announcement bar + header + footer + reg modal
│   │   ├ SimpleHarpLayout.tsx # Minimal layout for legal pages
│   │   ├ VslLayout.tsx       # No-chrome flex-col + scroll reveal
│   │   ├ VslFooter.tsx       # Shared VSL footer (compact? prop)
│   │   ├ HarpHeader.tsx      # Sticky header: logo, countdown, CTA
│   │   ├ HarpFooter.tsx      # Footer: social, legal, disclaimer
│   │   └ AnnouncementBar.tsx # Top banner from Sanity
│   ├ icons/
│   │   └ BenefitIcons.tsx    # 6 SVG icons for benefits section
│   └ ui/
│       ├ UtmLink.tsx         # <Link> that auto-appends persisted URL params
│       ├ CtaButton.tsx       # Desktop: modal. Mobile: scroll to #registration-form
│       ├ CountdownTimer.tsx   # Webinar countdown from useWebinarDate
│       ├ Modal.tsx           # Portal modal (ESC, backdrop, scroll lock)
│       ├ WistiaPlayer.tsx    # Lazy Wistia + video_watched tracking
│       ├ IClosedWidget.tsx   # Booking calendar (MutationObserver resize)
│       ├ TestimonialGrid.tsx # Text testimonials + CTA card
│       ├ LiquidGlassProofGallery.tsx # Masonry proof wall + lightbox
│       └ VideoTestimonialGrid.tsx    # 12 named client testimonial Wistia videos; IntersectionObserver lazy-render; title shown per card. Shared by WatchPage + ConfirmationPage.
│
├ pages/
│   ├ webinar/{HomePage,AlmostTherePage,ConfirmationPage}.tsx  # AlmostTherePage = OTO upsell ($27 prep kit) via Fanbasis iframe embed
│   ├ dm-qualifier/QualifierPage.tsx            # Standalone DM-funnel qualifier (credit-check gated)
│   ├ vsl/{TrainingPage,WatchPage,ApplyPage,CallConfirmedPage}.tsx
│   └ {ContactPage,PrivacyPolicyPage,RefundPolicyPage,TermsPage}.tsx
│
├ hooks/
│   ├ useFunnelPageTracking.ts # Fires funnel_pageview + flushPostHog on mount/path change
│   ├ useWebinarDate.ts       # Sanity date → labels + timestamp (also exports getWebinarDate)
│   ├ useUtmParams.ts         # UTM from URL + sessionStorage (also exports getUtmParams, buildPersistedSearch)
│   ├ useSanityPage.ts        # Typed CMS data (never null)
│   ├ usePhoneInput.ts        # intl-tel-input init + validation
│   ├ useRevealOnScroll.ts    # IntersectionObserver + MutationObserver
│   └ useProofWallColumnCount.ts # 1/2/3 cols at 640/1280px
│
├ data/
│   ├ homePageData.tsx        # Benefits, testimonials, bonuses arrays
│   ├ testimonials.ts         # textTestimonials, videoTestimonials { id, name, title }[], proofImages, proofImagesWallOrder
│   └ proofScreenshots.ts     # WebP filenames for public/screenshot assets Harp/
│
├ utils/
│   ├ logger.ts               # createLogger(namespace) → debug/info/warn/error
│   ├ formSubmit.ts           # sendToZapier(url, payload) — shared no-cors webhook
│   └ window.ts               # openEmailProvider(), openCalendarLink()
│
├ analytics/
│   ├ posthog.ts              # Init + events + identify + flush
│   ├ meta-pixel.ts           # Init + trackMetaEvent
│   └ hyros.ts                # Script loader
│
├ sanity/
│   ├ client.ts               # Sanity client
│   ├ prefetch.ts             # Boot-time fetch: cache + defaults + 3s timeout
│   ├ queries.ts              # Single GROQ query for all singletons
│   └ types.ts                # SanityPageMap + CMS type interfaces
│
├ supabase/
│   ├ client.ts               # Supabase client (scaled_landings schema)
│   ├ optIn.ts                # insertOptIn() → opt_ins table
│   └ types.ts                # Auto-generated DB types
│
└ styles/
    └ global.css              # Theme vars, animations, utility classes

scripts/
└ generate-sitemap.ts         # Post-build: writes dist/sitemap.xml + dist/robots.txt. Route list hardcoded — keep in sync with router.tsx (see § 13, § 14).
```

---

## 4. Routes

| Path | Page | Layout | Notes |
|------|------|--------|-------|
| `/` | HomePage | WebinarLayout | Eager-loaded. Opt-in redirects to `/almost-there`. |
| `/b` | HomePage | WebinarLayout | `consentMode='text'` (single consent paragraph, no checkboxes). Opt-in redirects to `/almost-there`. |
| `/dm` | QualifierPage | SimpleHarpLayout | **`dm-qualifier` funnel.** Pre-submit credit check. Gate = `score >= config.dmQualifier.minScore` → IG DM, else → /watch (VSL funnel). Yes/no qualifier question is currently disabled via `config.dmQualifier.questionEnabled`; when flipped back on, the gate combines score + answer="yes" via `config.dmQualifier.relation` (`'and'`\|`'or'`). |
| `/almost-there` | AlmostTherePage | WebinarLayout | Lazy. **In the funnel flow** — webinar opt-in redirects here; exits to `/confirmation` via "No Thank You" link or Fanbasis checkout success. **OTO upsell** ($27 Bottleneck Analysis + 3 Pitch Decks). Hero = gold gradient headline + `cta-btn`-filled "Almost There" progress bar (~55%) + OTO headline ($97 anchor → $27) + "Before {dayOfWeek}..." subtext emphasizing personalized bottleneck diagnosis (video removed 2026-04-21). "Here's What You're Getting" section: 3-card grid (Bottleneck Analysis / 3 Done-For-You Pitch Deck Templates / Pre-Training Clarity) → centered pricing card below grid ($27, YES CTA `href='#checkout'` scrolls to iframe) → prominent gold `cta-btn` "NO THANK YOU" button (routes to `/confirmation` via `<UtmLink>`). Embeds Fanbasis checkout iframe (`scaled-srv01.vercel.app/api/fanbasis-embed/88`, height 800px) with persisted URL params appended via `buildPersistedSearch()`. Listens for `postMessage({type:'fanbasis:success'})` from the iframe origin → `navigate('/confirmation')` with params preserved. Copy hardcoded (not Sanity-backed). |
| `/confirmation` | ConfirmationPage | WebinarLayout | Lazy |
| `/bridge` | BridgePage | VslLayout | Lazy |
| `/training` | TrainingPage | VslLayout | Lazy |
| `/watch` | WatchPage | VslLayout | Lazy |
| `/apply` | ApplyPage | VslLayout | Lazy |
| `/call-confirmed` | CallConfirmedPage | VslLayout | Lazy |
| `/contact`, `/privacy-policy`, `/refund-policy`, `/terms` | Legal pages | SimpleHarpLayout | Lazy |

**Funnel flows:** Webinar: `/` (or `/b`) → `/almost-there` → `/confirmation`. VSL: `/training` → `/watch` → `/apply` → `/call-confirmed`. DM-qualifier: `/dm` → IG DM **or** `/watch` (feeds VSL funnel).

---

## 5. Hooks

| Hook | Returns | Key Detail |
|------|---------|------------|
| `useFunnelPageTracking(funnel)` | void | Fires `funnel_pageview` + `flushPostHog()` on mount/path change. Used by all page components. |
| `useSanityPage(type)` | Typed CMS data | Never null — prefetched with defaults |
| `useWebinarDate()` | `{ dateLabel, timeLabel, fullLabel, shortLabel, dayOfWeek, timezoneLabel, timestamp, ... }` | Also exports non-hook `getWebinarDate()`. **DST-safe**: Sanity timezone abbreviations (EST/EDT/CST/CDT/MST/MDT/PST/PDT) are resolved to IANA zones (`America/New_York` etc.) and the offset is computed per webinar date via `Intl.DateTimeFormat` — never hardcode a UTC offset. The displayed `timezoneLabel` is also derived from the webinar date, so "EST" auto-flips to "EDT" in summer. |
| `useUtmParams()` | `{ utm_source, utm_medium, utm_campaign, utm_content }` | Persists ALL URL params to sessionStorage. Also exports `getUtmParams()`, `buildPersistedSearch()` |
| `usePhoneInput()` | `{ inputRef, isValid(), getNumber(), getValidationError() }` | intl-tel-input with geo-IP |
| `useRevealOnScroll()` | void | MutationObserver catches child-route elements. Mobile: instant `.visible` |
| `useProofWallColumnCount()` | `1 \| 2 \| 3` | Breakpoints: 640px / 1280px |

---

## 6. Data Flow

### Form Submission
1. HTML5 + phone validation (consent optional)
2. Build payload (name, email, phone, consent, UTMs, page info)
3. `identifyUser(email, {...})` + queue PostHog events + Meta Pixel Lead (synchronous)
4. **Parallel await:** `sendToZapier()` + `insertOptIn()` + `flushPostHog()`
5. `navigate(path + buildPersistedSearch())` — **never redirect before flush completes**

### Analytics Events

| Event | Trigger | Properties |
|-------|---------|------------|
| `funnel_pageview` | `useFunnelPageTracking()` hook on page mount | `funnel`, `path` |
| `opt_in` | Form submission | `funnel`, full payload |
| `form_submit` | Form submission OR video pause/end | `form_name`, payload |
| `video_watched` | WistiaPlayer pause/end | `video_name`, `seconds_watched`, `percent_watched` |

### CMS Content
Boot-time prefetch via `index.html` inline script → `fetchAllContent()` (800ms race) → single GROQ query (3s timeout) → overlaid on hardcoded defaults → `useSanityPage()` reads from cache.

### Logging
`createLogger(namespace)` → `{ debug, info, warn, error }`. Prod: error only. Dev: all levels.

---

## 7. Key Patterns

| Pattern | Detail |
|---------|--------|
| **URL param persistence** | ALL search params (UTMs, fbclid, gclid) persisted in sessionStorage. Use `<UtmLink>` for links, `buildPersistedSearch()` for `navigate()`. Never use bare `<Link>` or `<a>`. |
| **CMS + defaults** | `useSanityPage()` — no loading states needed. Prefetched with fallbacks. |
| **Headline structure** | `headline` + `headlineHighlight` (gold `text-gradient`) + `headlineAfter` (optional) |
| **Scroll reveal** | Add `reveal` class. `useRevealOnScroll()` in layouts handles IntersectionObserver. |
| **CTA (mobile vs desktop)** | `<CtaButton>`: >=1024px opens modal, <1024px scrolls to `#registration-form` |
| **Zapier webhooks** | Always use `sendToZapier()` from `utils/formSubmit.ts`. Handles no-cors + error swallowing. |
| **Named exports** | No default exports anywhere. |
| **Lazy loading** | All pages except HomePage via `lazyPage()`. Analytics in WistiaPlayer via dynamic `import()`. |
| **Proof wall order** | `/watch` uses `proofImagesWallOrder` + `distribution='sequential'`. Other pages use default screenshots + `round-robin`. |

---

## 8. Config (`src/config.ts`)

```
config.supabase.{url, anonKey, schema}
config.sanity.{projectId, dataset, apiVersion, useCdn}
config.posthog.{apiKey, apiHost, uiHost}
config.metaPixel.pixelId
config.hyros.{scriptUrl, ph}
config.zapier.{webinarWebhook, vslWebhook, dmWebhook}
config.iclosed.{harpBookingUrl, widgetScript, embedUrl}
config.dmQualifier.{questionEnabled, minScore, relation}  # DM funnel gate. `questionEnabled` toggles the yes/no qualifier UI (currently false → score-only gate). When true, gate combines score + answer via `relation` ('and' | 'or').
config.social.{youtube, instagram, tiktok}
config.workspaceId                               # 88
```

---

## 9. Database (`scaled_landings.opt_ins`)

| Column | Type |
|--------|------|
| `id` | UUID (auto) |
| `created_at` | timestamp (auto) |
| `form_data` | JSONB |
| `url` | text |
| `url_params` | JSONB |
| `utms` | JSONB |
| `workspace_id` | number (88) |

---

## 10. Sanity CMS Types

| Type | Key Fields |
|------|-----------|
| `harpHomePage` | headline, headlineHighlight, headlineAfter, subheadline, announcementBarText/MobileText |
| `harpConfirmationPage` | headline, headlineHighlight, subheadline |
| `harpTrainingPage` | headline, headlineHighlight, subheadline, subtext |
| `harpWatchPage` | headline, headlineHighlight, headlineAfter, subheadline, ctaButtonText |
| `harpApplyPage` | qualifierText, headline, headlineHighlight, headlineAfter, subheadline |
| `harpCallConfirmedPage` | headline, headlineHighlight, subheadline |
| `harpSettings` | webinarDate, webinarTime, webinarTimezone, iClosedBookingUrl |
| `videoLibrary` | harpVslVideoId, harpPreCallVideoId, harpConfirmationVideoId, interview1-3Id, faq1-6Id |

---

## 11. Theme

```
--color-primary: #c5a059 (gold)
--color-background-dark: #1c1816
```

Fonts: Inter (body), Space Grotesk (headings), Material Symbols Outlined (icons). All self-hosted.

Key classes: `text-gradient`, `reveal`, `btn-glow`, `cta-btn`, `card-hover`, `benefits-glass`.

---

## 12. Do's and Don'ts

**Do:** Use `<UtmLink>` for links, `buildPersistedSearch()` for navigate, `await flushPostHog()` before any redirect/navigation in form handlers, `useSanityPage()` for CMS, `createLogger()` for logging, `sendToZapier()` for webhooks, `useFunnelPageTracking()` for page tracking, named exports, defaults in `prefetch.ts`.

**Don't:** Bare `<Link>`/`<a>` for internal routes (params lost), navigate before `flushPostHog()` completes (events lost), loading states for CMS, global state, default exports, hardcode copy, skip `mode: 'no-cors'` on Zapier, new Supabase tables without `maintain.sh`.

---

## 13. Adding New Pages

1. Create component in `src/pages/`, call `useFunnelPageTracking(funnel)` at top
2. Add route in `router.tsx` under appropriate layout (use `lazyPage`)
3. Add TS interface in `sanity/types.ts` + `SanityPageMap`
4. Add GROQ fields to `sanity/queries.ts`
5. Add defaults in `sanity/prefetch.ts`
6. Add Sanity schema in `sanity/schemas/` + register in `index.ts`
7. **Add the path to `scripts/generate-sitemap.ts`** so it's included in `sitemap.xml` (uptime pinger consumes this — forgetting this step means the new route isn't monitored)

---

## 14. Production Infrastructure

**Do not touch these without confirming with the user first.** If the live site 404s on every route, the cause is almost always here — **not** in the code.

### Hosting (Vercel)

| | |
|---|---|
| Project | `harp-webby` |
| Project ID | `prj_SLWaYGWhRKshiHM26o9THoL94NQs` |
| Team | Scaled LLC (`team_HrDPMYM5E8Ub7AJwj0QP3xxB`, slug `scaled-llc-org`) |
| Framework | Vite |
| Production branch | `main` (auto-deploy on push) |
| Output | static SPA — SPA rewrite in `vercel.json` routes all paths to `/index.html` |

Default Vercel URLs (always attached, always live):
- `harp-webby-beta.vercel.app`
- `harp-webby-scaled-llc-org.vercel.app`
- `harp-webby-git-main-scaled-llc-org.vercel.app` (main branch alias — may be SSO-gated)

### Production domain

| | |
|---|---|
| Apex | `harpmediamethod.com` |
| WWW | `www.harpmediamethod.com` |
| Registrar | Cloudflare |
| DNS host | Cloudflare (nameservers: `braden.ns.cloudflare.com`, `love.ns.cloudflare.com`) |

**Required DNS records (Cloudflare):**
- `@` → A `76.76.21.21` (Vercel)
- `www` → CNAME `cname.vercel-dns.com`
- Cloudflare proxy: **off** (grey cloud) — Vercel handles TLS

**Required Vercel domain attachments:** both `harpmediamethod.com` and `www.harpmediamethod.com` must be listed in `harp-webby` → Settings → Domains.

### Triage: "site is down" / "every route 404s"

Work the list in order — first one that's broken is the cause:

1. **DNS resolves?** `dig harpmediamethod.com +short` should return `76.76.21.21`. If empty → Cloudflare DNS records were removed. Check **Cloudflare → zone → Audit Log** for who/when.
2. **Domain attached to Vercel project?** Check `harp-webby` → Settings → Domains. Check **Vercel team Activity Log** for "Domain Removed" events.
3. **Latest deployment is `READY`?** If `ERROR`, check build logs — could be a TS failure from `tsc -b`.
4. **Deployments serve routes?** Hit `https://harp-webby-beta.vercel.app/watch` (or any route). 200 = Vercel/SPA fine, problem is upstream (1 or 2). Non-200 = code regression.
5. **`vercel.json` still has the SPA rewrite?** `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}` — without this, every non-root path 404s.

**Never "fix" this by force-deploying, rolling back, or editing `vercel.json` without first confirming which of the 5 above is actually broken.** The code is rarely the problem.

### Sitemap + uptime monitoring

Every production build writes `dist/sitemap.xml` + `dist/robots.txt` via `scripts/generate-sitemap.ts` (wired into `package.json` `build`). The sitemap is the canonical list of live routes — **any uptime pinger / smoke test should fetch `/sitemap.xml` and GET every `<loc>`**; a non-200 on any of them means the deploy is broken.

- **Route list source:** `scripts/generate-sitemap.ts` — hardcoded array (kept manually in sync with `router.tsx`; see § 13 step 7).
- **Base URL:** defaults to `https://harpmediamethod.com`, override with `SITE_URL` env var.
- **Served at:** `/sitemap.xml` and `/robots.txt` on the deployed origin. Vercel serves static files from the build output before applying rewrites, so these bypass the SPA `(.*) → /index.html` rule automatically.
- **If sitemap is missing after deploy:** the build step didn't run — check that `package.json` `build` still ends with `bun scripts/generate-sitemap.ts`.
