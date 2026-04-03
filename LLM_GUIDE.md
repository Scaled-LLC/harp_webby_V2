# Harp Webby - LLM Guide

> **Last updated:** 2026-04-03

---

## 1. Project Overview

React SPA marketing funnel for **Harp Media Method** (agency coaching). Captures leads via webinar/training opt-ins, funnels to VSL, then strategy call booking.

**Two funnels:** Harp Media Method (primary) + Sam Zia / Levgen Labs (partner).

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
| Analytics | PostHog, Meta Pixel, Hyros | - |
| Phone Input | intl-tel-input | 17.0.8 |
| Video | Wistia | - |
| Booking | iClosed | - |
| Webhooks | Zapier | - |
| Deploy | Vercel | - |

---

## 3. Folder Structure

```
src/
├── main.tsx                    # Boot: prefetch CMS → init analytics → mount React
├── App.tsx                     # <RouterProvider>
├── router.tsx                  # 4 layout groups, 12 routes
├── config.ts                   # All API keys, URLs, webhooks
│
├── components/
│   ├── forms/
│   │   ├── OptInForm.tsx       # Lead capture (name, email, phone, consent → Zapier + Supabase)
│   │   ├── PhoneField.tsx      # intl-tel-input wrapper
│   │   └── ConsentCheckboxes.tsx # SMS consent (harp/sam-zia variants)
│   ├── layout/
│   │   ├── HarpLayout.tsx      # Announcement bar + header + footer + reg modal
│   │   ├── SimpleHarpLayout.tsx # Minimal layout for legal pages
│   │   ├── VslFunnelLayout.tsx  # No-chrome layout for VSL funnel
│   │   ├── SamZiaLayout.tsx    # Alt-brand layout
│   │   ├── VslFooter.tsx       # Shared footer for VSL funnel pages
│   │   ├── SamZiaFooter.tsx    # Shared footer for Sam Zia pages
│   │   ├── HarpHeader.tsx      # Sticky header: logo, webinar time, CTA
│   │   ├── HarpFooter.tsx      # Footer: social links, legal, disclaimer
│   │   └── AnnouncementBar.tsx # Top banner
│   └── ui/
│       ├── CountdownTimer.tsx  # Webinar countdown (reads useWebinarDate)
│       ├── Modal.tsx           # Portal modal (ESC, backdrop click, scroll lock)
│       ├── WistiaPlayer.tsx    # Lazy Wistia embed
│       ├── IClosedWidget.tsx   # Booking calendar embed
│       ├── ProofCarousel.tsx   # Image carousel with lightbox + touch/keyboard nav
│       ├── TestimonialGrid.tsx # Text testimonial cards grid
│       └── VideoTestimonialGrid.tsx # Video testimonial grid (3 Wistia players)
│
├── pages/
│   ├── harp/                   # HomePage, ConfirmationPage, TrainingPage, WatchPage,
│   │                           # ApplyPage, CallConfirmedPage, ContactPage,
│   │                           # RefundPolicyPage, TermsPage
│   └── sam-zia/                # LandingPage, VslApplyPage, CallConfirmedPage
│
├── hooks/
│   ├── useWebinarDate.ts       # Webinar date/time from Sanity → labels + timestamp
│   ├── useUtmParams.ts         # UTM parse from URL + sessionStorage persistence
│   ├── useSanityPage.ts        # Type-safe CMS data from prefetch cache
│   ├── usePhoneInput.ts        # intl-tel-input init, geo-IP, validation
│   └── useRevealOnScroll.ts    # IntersectionObserver scroll-reveal
│
├── data/
│   └── testimonials.ts         # Shared testimonial text, video IDs, proof images
│
├── utils/
│   ├── logger.ts               # Structured logger: createLogger(namespace) → debug/info/warn/error
│   └── window.ts               # openEmailProvider(), openCalendarLink()
│
├── analytics/
│   ├── posthog.ts              # Init + trackFormSubmit + trackPageView
│   ├── meta-pixel.ts           # Init + trackMetaEvent
│   └── hyros.ts                # Script loader
│
├── sanity/
│   ├── client.ts               # Sanity client init
│   ├── prefetch.ts             # Boot-time fetch: cache + defaults + 3s timeout
│   ├── queries.ts              # Single GROQ query for all singletons
│   └── types.ts                # TS interfaces for CMS types + SanityPageMap
│
└── supabase/
    ├── client.ts               # Supabase client (scaled_landings schema)
    ├── optIn.ts                # insertOptIn() → opt_ins table
    └── types.ts                # Auto-generated DB types
```

---

## 4. Routes

| Path | Page | Layout |
|------|------|--------|
| `/` | HomePage | HarpLayout |
| `/confirmation` | ConfirmationPage | HarpLayout |
| `/contact` | ContactPage | SimpleHarpLayout |
| `/refund-policy` | RefundPolicyPage | SimpleHarpLayout |
| `/terms` | TermsPage | SimpleHarpLayout |
| `/training` | TrainingPage | VslFunnelLayout |
| `/watch` | WatchPage | VslFunnelLayout |
| `/apply` | ApplyPage | VslFunnelLayout |
| `/call-confirmed` | CallConfirmedPage | VslFunnelLayout |
| `/sam_zia_funnel` | SamZiaLandingPage | SamZiaLayout |
| `/sam_zia_funnel/vsl-apply` | SamZiaVslApplyPage | SamZiaLayout |
| `/sam_zia_funnel/call-confirmed` | SamZiaCallConfirmedPage | SamZiaLayout |

**Funnel flows:**
- Webinar: `/` → `/confirmation`
- VSL: `/training` → `/watch` → `/apply` → `/call-confirmed`
- Sam Zia: `/sam_zia_funnel` → `/sam_zia_funnel/vsl-apply` → `/sam_zia_funnel/call-confirmed`

---

## 5. Components

### Form Components

| Component | Props | Used By |
|-----------|-------|---------|
| `OptInForm` | `variant`, `webhookUrl`, `redirectPath`, `buttonText?`, `consentVariant?` | HarpLayout, TrainingPage, SamZiaLandingPage |
| `PhoneField` | `onPhoneReady: (getNumber, isValid) => void` | OptInForm |
| `ConsentCheckboxes` | `variant: 'harp'\|'sam-zia'`, `onConsentChange`, `showError` | OptInForm |

### UI Components

| Component | Props | Notes |
|-----------|-------|-------|
| `Modal` | `isOpen`, `onClose`, `children` | Portal-based, ESC/backdrop close, scroll lock |
| `CountdownTimer` | none | Reads `useWebinarDate()`, shows "We're Live Now!" when expired |
| `WistiaPlayer` | `mediaId`, `aspect?`, `className?` | Lazy-loads Wistia scripts |
| `IClosedWidget` | `url`, `title?`, `height?`, `className?` | MutationObserver for iframe resize |
| `ProofCarousel` | none | Reads from `data/testimonials.ts`, touch/keyboard nav, lightbox |
| `TestimonialGrid` | `ctaCard: ReactNode` | Renders text testimonials + custom CTA card |
| `VideoTestimonialGrid` | `title?` | 3-column Wistia video grid |

### Layout Components

| Component | Purpose |
|-----------|---------|
| `HarpLayout` | Full layout: announcement bar + header + footer + registration modal. Passes `openRegModal` via outlet context. |
| `SimpleHarpLayout` | Minimal layout for legal pages |
| `VslFunnelLayout` | No-chrome layout + scroll reveal |
| `SamZiaLayout` | Alt-brand (#120808 bg, Space Grotesk) + scroll reveal |
| `VslFooter` | Shared Harp footer for VSL pages. `compact?` prop for shorter disclaimer. |
| `SamZiaFooter` | Shared Levgen Labs footer |

---

## 6. Hooks

| Hook | Returns | Notes |
|------|---------|-------|
| `useSanityPage<K>(type)` | `SanityPageMap[K]` | Always returns data (prefetch cache with defaults) |
| `useWebinarDate()` | `{ date, dateLabel, timeLabel, timezoneLabel, fullLabel, shortLabel, dayOfWeek, timestamp }` | Also exports `getWebinarDate()` for non-React use |
| `useUtmParams()` | `{ utm_source, utm_medium, utm_campaign, utm_content }` | Persists to sessionStorage. Also exports `getUtmParams()`, `buildUtmQueryString()` |
| `usePhoneInput()` | `{ inputRef, isValid(), getNumber(), getValidationError() }` | Wraps intl-tel-input |
| `useRevealOnScroll()` | void (side-effect) | Adds `.visible` class to `.reveal` elements on scroll |

---

## 7. Data Flow

### Form Submission
1. HTML5 validation → phone validation → consent check
2. Build payload (name, email, phone, consent, UTMs, page info)
3. **Parallel:** Zapier webhook (no-cors) + Supabase insert + PostHog event + Meta Pixel Lead
4. 450ms delay → navigate with UTM query string

### CMS Content
1. `main.tsx` calls `fetchAllContent()` at boot
2. Single GROQ query fetches all singletons (3s timeout)
3. CMS data overlaid on hardcoded defaults
4. `useSanityPage('type')` reads from cache — never null, no loading states

### Logging
Structured logger via `createLogger(namespace)`:
```typescript
const log = createLogger('MyModule')
log.info('action_name', { key: 'value' })
// Output: [MyModule] action_name { key: 'value' }
```
- `debug` level suppressed in production
- Logging added to: boot sequence, CMS prefetch, form submissions, analytics init, Supabase operations

---

## 8. Key Patterns

**CMS + Defaults:** Every page uses `useSanityPage('type')`. No loading states needed — prefetched with fallbacks.

**Headline structure:** `headline` + `headlineHighlight` (gold gradient via `text-gradient` class) + `headlineAfter` (optional).

**Layout → Outlet → Page:** Layouts wrap pages via React Router `<Outlet>`. HarpLayout passes `openRegModal` via outlet context.

**Scroll reveal:** Add `reveal` class to any element. Handled by `useRevealOnScroll()` in layouts.

**Modal + Form:** `useState` toggle → `<Modal>` → `<OptInForm>` with variant props.

**Shared testimonials:** All testimonial data lives in `src/data/testimonials.ts`. Used by `ProofCarousel`, `TestimonialGrid`, `VideoTestimonialGrid`.

---

## 9. Config Reference (`src/config.ts`)

```
config.supabase.{url, anonKey, schema}
config.sanity.{projectId, dataset, apiVersion}
config.posthog.{apiKey, apiHost, uiHost}
config.metaPixel.pixelId
config.hyros.{scriptUrl, ph}
config.zapier.{harpWebinarWebhook, harpTrainingWebhook, samZiaWebhook}
config.iclosed.{harpBookingUrl, samZiaBookingUrl, widgetScript}
config.social.{youtube, instagram, tiktok}
config.workspaceId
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
| `workspace_id` | number (always 1) |

---

## 11. Sanity CMS Types

| Type | Key Fields |
|------|-----------|
| `harpHomePage` | headline, headlineHighlight, headlineAfter, subheadline, announcementBarText/Mobile |
| `harpConfirmationPage` | headline, headlineHighlight, subheadline |
| `harpTrainingPage` | headline, headlineHighlight, subheadline, subtext |
| `harpWatchPage` | headline, headlineHighlight, headlineAfter, subheadline, ctaButtonText |
| `harpApplyPage` | qualifierText, headline, headlineHighlight, headlineAfter, subheadline |
| `harpCallConfirmedPage` | headline, headlineHighlight, subheadline |
| `samZiaLandingPage` | headline, headlineHighlight, subheadline, ctaButtonText |
| `samZiaVslApplyPage` | headline, headlineHighlight |
| `samZiaCallConfirmedPage` | headline, headlineHighlight, subheadline |
| `harpSettings` | webinarDate, webinarTime, webinarTimezone, iClosedBookingUrl |
| `samZiaSettings` | iClosedBookingUrl |
| `videoLibrary` | harpVslVideoId, harpPreCallVideoId, harpConfirmationVideoId, samZia*, interview1-3Id, faq1-6Id |

---

## 12. Theme

```
--color-primary: #c5a059  (gold)
--color-bg:      #1c1816  (harp dark)
--color-bg-alt:  #120808  (sam zia dark)
```

---

## 13. Do's and Don'ts

**Do:**
- Use `useSanityPage()` for CMS content
- Add `reveal` class for scroll animations
- Use `config.ts` for all external URLs/keys
- Use named exports (no default exports)
- Add defaults in `prefetch.ts` for all CMS fields
- Use `createLogger()` for structured logging

**Don't:**
- Add loading states for CMS content (it's prefetched)
- Use global state libraries
- Use default exports
- Hardcode copy in JSX (use Sanity or prefetch defaults)
- Skip `mode: 'no-cors'` on Zapier webhooks
- Create new Supabase tables without running `maintain.sh`

---

## 14. Adding New Pages

1. Create component in `src/pages/harp/` or `src/pages/sam-zia/`
2. Add route in `src/router.tsx` under appropriate layout
3. Add TS interface in `src/sanity/types.ts` + `SanityPageMap`
4. Add GROQ fields to `src/sanity/queries.ts`
5. Add defaults in `src/sanity/prefetch.ts`
6. Add Sanity schema in `sanity/schemas/` + register in `index.ts`
