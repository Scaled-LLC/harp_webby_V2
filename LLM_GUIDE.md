# Harp Webby - LLM Guide

> **Last updated:** 2026-04-15

---

## 1. Project Overview

React SPA marketing funnel for **Harp Media Method** (agency coaching). Captures leads via webinar/training opt-ins, funnels to VSL, then strategy call booking.

**No auth, no SSR, no global state, no backend API.**

---

## 2. Tech Stack

| Category | Tech | Version |
|----------|------|---------|
| Framework | React | 19.0 |
| Language | TypeScript | 5.7.2 (strict) |
| Build | Vite | 6.1.0 |
| Routing | React Router | 7.1.1 |
| Styling | Tailwind CSS | 4.1.3 |
| CMS | Sanity | 6.24.1 |
| Database | Supabase | 2.49.1 |
| Analytics | PostHog, Meta Pixel, Hyros, Vercel Analytics, Callix | - |
| Phone Input | intl-tel-input | 17.0.8 |
| Video | Wistia | - |
| Booking | iClosed | - |
| Survey | Typeform (SDK loaded dynamically by ConfirmationPage) | - |
| Webhooks | Zapier | - |
| Deploy | Vercel | - |

---

## 3. Folder Structure

```
src/
├ main.tsx                    # Boot: inline prefetch → init analytics → mount React
├ App.tsx                     # <RouterProvider> + <Analytics /> (Vercel, lazy)
├ router.tsx                  # 3 layout groups, 11 routes (lazyPage helper for code splitting)
├ config.ts                   # All API keys, URLs, webhooks
├ vite-env.d.ts               # Vite client type declarations
│
├ components/
│   ├ forms/
│   │   ├ OptInForm.tsx       # Lead capture (name, email, phone, consent → Zapier + Supabase)
│   │   ├ QualifierForm.tsx   # Qualifier lead capture (name, email, phone, yes/no question). Pre-submit: PostHog identify + API call before form submit. Redirect determined by API response.
│   │   ├ PhoneField.tsx      # intl-tel-input wrapper
│   │   └ ConsentCheckboxes.tsx # SMS consent (optional, not required to submit)
│   ├ layout/
│   │   ├ WebinarLayout.tsx   # Webinar funnel layout: announcement bar + header + footer + reg modal
│   │   ├ SimpleHarpLayout.tsx # Minimal layout for legal pages (tracks funnel: 'site')
│   │   ├ VslLayout.tsx       # VSL funnel layout: no-chrome flex-col + scroll reveal
│   │   ├ VslFooter.tsx       # Shared footer for VSL funnel pages
│   │   ├ HarpHeader.tsx      # Sticky header: logo, webinar countdown, CTA
│   │   ├ HarpFooter.tsx      # Footer: social links, legal, disclaimer
│   │   └ AnnouncementBar.tsx # Top banner
│   ├ icons/
│   │   └ BenefitIcons.tsx   # PuzzleIcon, DollarCircleIcon, ChartIcon, PeopleIcon, SlidersIcon, ClockIcon
│   └ ui/
│       ├ UtmLink.tsx         # Drop-in <Link> that auto-appends all persisted URL search params to every internal navigation
│       ├ CtaButton.tsx       # Reusable CTA button: desktop opens modal, mobile scrolls to #registration-form
│       ├ CountdownTimer.tsx  # Webinar countdown (reads useWebinarDate)
│       ├ Modal.tsx           # Portal modal (ESC, backdrop click, scroll lock)
│       ├ WistiaPlayer.tsx    # Lazy Wistia embed
│       ├ IClosedWidget.tsx   # Booking calendar embed
│       ├ ProofCarousel.tsx   # Carousel + lightbox. Dead code — zero imports, replaced by LiquidGlassProofGallery everywhere
│       ├ TestimonialGrid.tsx # Text testimonial cards grid
│       ├ LiquidGlassProofGallery.tsx # Glassmorphism masonry of proof WebPs (HomePage, ConfirmationPage, CallConfirmedPage, WatchPage)
│       └ VideoTestimonialGrid.tsx # Video testimonial grid (3 Wistia players)
│
├ pages/
│   ├ webinar/                # Webinar funnel pages
│   │   ├ HomePage.tsx
│   │   ├ QualifierPage.tsx   # Minimal qualifier landing — just the QualifierForm card, no hero/benefits/testimonials
│   │   └ ConfirmationPage.tsx
│   ├ vsl/                    # VSL funnel pages
│   │   ├ TrainingPage.tsx
│   │   ├ WatchPage.tsx
│   │   ├ ApplyPage.tsx
│   │   └ CallConfirmedPage.tsx
│   ├ ContactPage.tsx
│   ├ PrivacyPolicyPage.tsx
│   ├ RefundPolicyPage.tsx
│   └ TermsPage.tsx
│
├ hooks/
│   ├ useWebinarDate.ts       # Webinar date/time from Sanity → labels + timestamp
│   ├ useUtmParams.ts         # UTM parse from URL + sessionStorage persistence
│   ├ useSanityPage.ts        # Type-safe CMS data from prefetch cache
│   ├ usePhoneInput.ts        # intl-tel-input init, geo-IP, validation
│   ├ useRevealOnScroll.ts    # IntersectionObserver + MutationObserver scroll-reveal
│   └ useProofWallColumnCount.ts # 1 / 2 / 3 cols at 640px & 1280px for proof wall
│
├ data/
│   ├ homePageData.tsx        # HomePage benefits, testimonials, bonuses arrays (imports BenefitIcons)
│   ├ testimonials.ts         # Shared testimonial text, video IDs, proof images, wall order
│   └ proofScreenshots.ts     # Filenames for `public/screenshot assets Harp/*.webp` (shared proof wall)
│
├ utils/
│   ├ logger.ts               # Structured logger: createLogger(namespace) → debug/info/warn/error
│   └ window.ts               # openEmailProvider(), openCalendarLink()
│
├ analytics/
│   ├ posthog.ts              # Init + trackFormSubmit + trackOptIn + identifyUser + trackFunnelPageView + trackPageView + flushPostHog
│   ├ meta-pixel.ts           # Init + trackMetaEvent
│   └ hyros.ts                # Script loader
│
├ sanity/
│   ├ client.ts               # Sanity client init
│   ├ prefetch.ts             # Boot-time fetch: cache + defaults + 3s timeout
│   ├ queries.ts              # Single GROQ query for all singletons
│   └ types.ts                # TS interfaces for CMS types + SanityPageMap
│
├ styles/
│   └ global.css              # Theme vars, animations, utility classes, font-faces
│
└ supabase/
    ├ client.ts               # Supabase client (scaled_landings schema)
    ├ optIn.ts                # insertOptIn() → opt_ins table
    └ types.ts                # Auto-generated DB types
```

---

## 4. Routes

| Path | Page | Layout |
|------|------|--------|
| `/` | HomePage | WebinarLayout |
| `/b` | HomePage | WebinarLayout (`consentMode='text'`) — single consent text instead of 2 checkboxes. Swap-ready variant. |
| `/dm` | QualifierPage | SimpleHarpLayout — Minimal page: just the QualifierForm card (no hero, benefits, testimonials). Pre-submit credit check API + PostHog identify before form submit. score >= 700 + "yes" → IG DM, else → /watch. |
| `/confirmation` | ConfirmationPage | WebinarLayout |
| `/contact` | ContactPage | SimpleHarpLayout |
| `/privacy-policy` | PrivacyPolicyPage | SimpleHarpLayout |
| `/refund-policy` | RefundPolicyPage | SimpleHarpLayout |
| `/terms` | TermsPage | SimpleHarpLayout |
| `/training` | TrainingPage | VslLayout |
| `/watch` | WatchPage | VslLayout |
| `/apply` | ApplyPage | VslLayout |
| `/call-confirmed` | CallConfirmedPage | VslLayout |

All pages except `HomePage` are lazy-loaded via the `lazyPage` helper in `router.tsx`.

**Funnel flows:**
- Webinar: `/` → `/confirmation`
- VSL: `/training` → `/watch` → `/apply` → `/call-confirmed`

---

## 5. Components

### Form Components

| Component | Props | Used By |
|-----------|-------|---------|
| `OptInForm` | `variant`, `webhookUrl`, `redirectPath`, `buttonText?`, `consentVariant?`, `consentMode?: 'checkboxes' \| 'text'` | WebinarLayout, HomePage, TrainingPage. `consentMode='text'` renders a single combined consent paragraph (no checkboxes, both consents auto-true). Used by `/b` variant. |
| `QualifierForm` | (none) | WebinarLayout, HomePage. Collects name, email, phone + yes/no qualifier question. **Pre-submit:** as soon as all contact fields are filled (on blur), fires PostHog `identifyUser` + mock API call (`fetchQualifierRedirect`) to determine redirect path. On submit: Zapier + Supabase + PostHog + Meta Pixel, then navigates to API-determined path. Used by `/c` variant. |
| `PhoneField` | `onPhoneReady: (getNumber, isValid) => void`, `onPhoneBlur?` | OptInForm, QualifierForm |
| `ConsentCheckboxes` | `variant: 'harp'`, `onConsentChange?` | OptInForm — checkboxes are optional (not required to submit) |

### UI Components

| Component | Props | Notes |
|-----------|-------|-------|
| `UtmLink` | Same as React Router `<Link>` (`to`, etc.) | Drop-in `<Link>` replacement that auto-appends all persisted URL search params (UTMs, fbclid, etc.) to every internal navigation. **Use `<UtmLink>` instead of `<Link>` or `<a href>` for all internal links.** |
| `CtaButton` | `openRegModal`, `children`, `className?` | Desktop (>=1024px): calls `openRegModal()`. Mobile (<1024px): scrolls to `#registration-form`. Base classes: `btn-glow cta-btn font-black uppercase tracking-wider`. Pass sizing/shadow via `className`. |
| `Modal` | `isOpen`, `onClose`, `children`, `size?: 'md' \| 'lg'` | Portal-based, ESC/backdrop close, scroll lock. `md` (default) = `max-w-md` padded (opt-in forms). `lg` = `max-w-2xl` no padding (survey/embed iframes like Typeform). |
| `CountdownTimer` | none | Reads `useWebinarDate()`, shows "We're Live Now!" when expired |
| `WistiaPlayer` | `mediaId`, `name?`, `aspect?`, `className?` | Lazy-loads Wistia scripts. Auto-tracks `form_submit` PostHog event (form_name: `video_watched`) on pause/end with video_name, seconds_watched, percent_watched, duration. Uses native DOM events on `<wistia-player>` web component (not `window._wq`). |
| `IClosedWidget` | `url`, `title?`, `height?`, `className?` | MutationObserver for iframe resize |
| `ProofCarousel` | none | Dead code — zero imports across the codebase. All proof sections now use `LiquidGlassProofGallery`. |
| `TestimonialGrid` | `ctaCard: ReactNode` | Renders text testimonials + custom CTA card |
| `LiquidGlassProofGallery` | `className?`, `imageSrcs?`, `distribution?` | Liquid glass + independent flex columns + lightbox. `distribution=round-robin` (default) interleaves items across columns; `distribution=sequential` fills columns in order and gives last col(s) extra items. `/watch` uses `imageSrcs={proofImagesWallOrder}` + `distribution=sequential` (LEFT=3, MID=3, RIGHT=4) so the 4 shorter cards fill the right column gap. Column count from `useProofWallColumnCount` (1/2/3 at 640/1280px). Exports `proofScreenshotSrc()`. |
| `VideoTestimonialGrid` | none | Three interview embeds; `max-w-7xl` to align with proof sections. Headline: "agency owner" + `text-gradient` on "interviews...". Used on **`/watch`**. |

### Layout Components

| Component | Purpose |
|-----------|---------|
| `WebinarLayout` | Webinar funnel layout: announcement bar + header + footer + registration modal. Passes `openRegModal`, `consentMode` via outlet context. |
| `SimpleHarpLayout` | Minimal layout for legal pages. |
| `VslLayout` | VSL funnel layout: no-chrome flex-col (min-h-screen) + scroll reveal. |
| `VslFooter` | Shared Harp footer for VSL pages. `compact?` prop for shorter disclaimer. |

---

## 6. Hooks

| Hook | Returns | Notes |
|------|---------|-------|
| `useSanityPage<K>(type)` | `SanityPageMap[K]` | Always returns data (prefetch cache with defaults) |
| `useWebinarDate()` | `{ date, dateLabel, timeLabel, timezoneLabel, fullLabel, shortLabel, dayOfWeek, timestamp }` | Also exports `getWebinarDate()` for non-React use |
| `useUtmParams()` | `{ utm_source, utm_medium, utm_campaign, utm_content }` | Persists ALL URL search params to sessionStorage (not just UTMs). Also exports `getUtmParams()`, `buildUtmQueryString()`, `buildPersistedSearch()` |
| `usePhoneInput()` | `{ inputRef, isValid(), getNumber(), getValidationError() }` | Wraps intl-tel-input |
| `useRevealOnScroll()` | void (side-effect) | IntersectionObserver + MutationObserver to handle child route elements. Mobile: instantly adds `.visible` class without animation. |
| `useProofWallColumnCount()` | `1 \| 2 \| 3` | Window width breakpoints 640 / 1280 — used by `LiquidGlassProofGallery` |

---

## 7. Data Flow

### Form Submission
1. HTML5 validation → phone validation (consent checkboxes are optional — values still captured in payload)
2. Build payload (name, email, phone, consent, UTMs, page info)
3. `identifyUser(email, {first_name, last_name, phone})` — links anonymous PostHog user to their email
4. **Parallel:** Zapier webhook (no-cors) + Supabase insert + PostHog `opt_in` event + PostHog `form_submit` event + Meta Pixel Lead
5. 450ms delay → navigate with UTM query string

### Analytics Events
| Event | Trigger | Properties |
|-------|---------|------------|
| `funnel_pageview` | Page component mount (fired by each page's own `useEffect` + `flushPostHog()`) | `funnel` (webinar/vsl/site), `path` |
| `opt_in` | Form submission | `funnel`, full form payload |
| `form_submit` | Form submission OR video pause/end | `form_name` (variant or `video_watched`), full payload |

### User Identification
On form submission, `identifyUser(email, {first_name, last_name, phone})` is called to link the anonymous PostHog user to their identity. All subsequent events are attributed to that user.

### CMS Content
1. `index.html` starts Sanity fetch inline (parallel with JS bundle download via `window.__sanityPrefetch`)
2. `main.tsx` calls `fetchAllContent()` which awaits the inline prefetch (800ms race timeout)
3. Single GROQ query fetches all 8 singletons (3s timeout)
4. CMS data overlaid on hardcoded defaults
5. `useSanityPage('type')` reads from cache — never null, no loading states

### Logging
Structured logger via `createLogger(namespace)`:
```typescript
const log = createLogger('MyModule')
log.info('action_name', { key: 'value' })
// Output: [MyModule] action_name { key: 'value' }
```
- Only `error` level logs in production (debug/info/warn suppressed)
- Logging added to: boot sequence, CMS prefetch, form submissions, analytics init, Supabase operations

---

## 8. Key Patterns

**CMS + Defaults:** Every page uses `useSanityPage('type')`. No loading states needed — prefetched with fallbacks.

**Headline structure:** `headline` + `headlineHighlight` (gold gradient via `text-gradient` class) + `headlineAfter` (optional). Interview sections use `Check out these agency owner` + `<span className="text-gradient">interviews...</span>`; "More Proof." uses `text-2xl sm:text-4xl` to match.

**Layout → Outlet → Page:** Layouts wrap pages via React Router `<Outlet>`. WebinarLayout passes `openRegModal` via outlet context.

**Lazy loading:** All pages except HomePage are lazy-loaded via the `lazyPage` helper in `router.tsx`. Layout components are also lazy-loaded (except WebinarLayout). Dynamic `import()` is used for analytics in WistiaPlayer to avoid bundling posthog-js in the video chunk.

**Scroll reveal:** Add `reveal` class to any element. Handled by `useRevealOnScroll()` in layouts. Uses MutationObserver to pick up elements added by child routes after layout mount. Mobile: instantly visible (no animation).

**Modal + Form:** `useState` toggle → `<Modal>` → `<OptInForm>` with variant props. Desktop only — on mobile, no modals.

**CTA behavior (mobile vs desktop):** All CTA buttons use `<CtaButton>`. Desktop (>=1024px) opens the registration modal. Mobile (<1024px) smooth-scrolls to the inline `#registration-form` in the hero. The hero registration card has `id="registration-form"` as the scroll target. Hero pills are 2 on mobile (combined date+time, limited seats) and 3 on desktop (date, time, limited seats). A mobile-only CTA appears under the pills.

**Shared testimonials:** All testimonial data lives in `src/data/testimonials.ts`. Used by `TestimonialGrid`, `VideoTestimonialGrid`, `LiquidGlassProofGallery` (via `proofImages`).

**Proof screenshot gallery:** WebP list in `src/data/proofScreenshots.ts` must match files under `public/screenshot assets Harp/`. After adding or renaming files, update the array (or regenerate via a small Node `readdir` script) so every asset is included. Same wall is reused on webinar home, confirmation, and call-confirmed pages.

**Watch `/assets/t*.webp` wall:** `proofImagesWallOrder` in `testimonials.ts` is the explicit column order for `LiquidGlassProofGallery` on **`/watch`** with `distribution='sequential'`. Left col: t1,t4,t3. Mid col: t2,t5,t8. Right col: t6,t7,t9,t10 (4 items — fills the gap). Adjust the array if you change which images go where.

**URL param persistence:** All URL search params (UTMs, fbclid, gclid, etc.) are persisted in sessionStorage and auto-appended to every internal navigation. Use `<UtmLink>` for links and `buildPersistedSearch()` for programmatic `navigate()` calls. Never use bare `<a href>` or `<Link>` for internal routes — params will be lost.

**Inline Sanity prefetch:** `index.html` starts the Sanity GROQ fetch in a `<script>` block before React boots, storing the promise on `window.__sanityPrefetch`. This allows CMS data to arrive in parallel with the JS bundle download.

**Self-hosted fonts:** Inter and Space Grotesk are self-hosted with woff2 preloads in `index.html`. Material Symbols Outlined is loaded via `@font-face` in `global.css` with `font-display: swap`.

---

## 9. Config Reference (`src/config.ts`)

```
config.supabase.{url, anonKey, schema}
config.sanity.{projectId, dataset, apiVersion, useCdn}
config.posthog.{apiKey, apiHost, uiHost}
config.metaPixel.pixelId
config.hyros.{scriptUrl, ph}
config.zapier.{webinarWebhook, vslWebhook}
config.iclosed.{harpBookingUrl, widgetScript, embedUrl}
config.social.{youtube, instagram, tiktok}
config.workspaceId                               # Currently 88
```

---

## 10. Database

**`scaled_landings.opt_ins`** (Supabase):

| Column | Type |
|--------|------|
| `id` | UUID (auto) |
| `created_at` | timestamp (auto) |
| `form_data` | JSONB |
| `url` | text |
| `url_params` | JSONB |
| `utms` | JSONB |
| `workspace_id` | number (currently 88) |

---

## 11. Sanity CMS Types

| Type | Key Fields |
|------|-----------|
| `harpHomePage` | headline, headlineHighlight, headlineAfter, subheadline, announcementBarText, announcementBarMobileText |
| `harpConfirmationPage` | headline, headlineHighlight, subheadline |
| `harpTrainingPage` | headline, headlineHighlight, subheadline, subtext |
| `harpWatchPage` | headline, headlineHighlight, headlineAfter, subheadline, ctaButtonText |
| `harpApplyPage` | qualifierText, headline, headlineHighlight, headlineAfter, subheadline |
| `harpCallConfirmedPage` | headline, headlineHighlight, subheadline |
| `harpSettings` | webinarDate, webinarTime, webinarTimezone, iClosedBookingUrl |
| `videoLibrary` | harpVslVideoId, harpPreCallVideoId, harpConfirmationVideoId, interview1-3Id, faq1-6Id |

**ConfirmationPage integrations:**
- Survey (Step 01) opens Typeform `01KKJDGT595J1XNJB6T4198GNK` in a `<Modal size="lg">`. Typeform SDK is loaded/unloaded dynamically by the component (not globally).
- Calendar add via AddEvent.com (`y3lyq8w28fgb`).

---

## 12. Theme

```
--color-primary: #c5a059          (gold)
--color-background-dark: #1c1816  (harp dark)
```

Fonts: Inter (body), Space Grotesk (headings), Material Symbols Outlined (icons). All self-hosted.

Animations defined in `global.css`: fadeInUp, pulseGlow, shimmer, breathe, tickFlash, checkPop, gradientShine, pulse-soft, float-slow.

Key utility classes: `text-gradient` (gold gradient text), `reveal` (scroll animation), `btn-glow`, `cta-btn`, `card-hover`, `benefits-glass`.

---

## 13. Do's and Don'ts

**Do:**
- Use `useSanityPage()` for CMS content
- Use `<UtmLink>` for all internal links (preserves URL params across navigation)
- Use `buildPersistedSearch()` for programmatic `navigate()` calls
- Add `reveal` class for scroll animations
- Use `config.ts` for all external URLs/keys
- Use named exports (no default exports)
- Add defaults in `prefetch.ts` for all CMS fields
- Use `createLogger()` for structured logging

**Don't:**
- Use bare `<a href>` or `<Link>` for internal routes (URL params will be lost)
- Add loading states for CMS content (it's prefetched)
- Use global state libraries
- Use default exports
- Hardcode copy in JSX (use Sanity or prefetch defaults)
- Skip `mode: 'no-cors'` on Zapier webhooks
- Create new Supabase tables without running `maintain.sh`

---

## 14. Adding New Pages

1. Create component in `src/pages/`
2. Add route in `src/router.tsx` under appropriate layout (use `lazyPage` helper)
3. Add TS interface in `src/sanity/types.ts` + `SanityPageMap`
4. Add GROQ fields to `src/sanity/queries.ts`
5. Add defaults in `src/sanity/prefetch.ts`
6. Add Sanity schema in `sanity/schemas/` + register in `index.ts`
