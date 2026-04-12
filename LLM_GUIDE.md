# Harp Webby - LLM Guide

> **Last updated:** 2026-04-10 (2)

---

## 1. Project Overview

React SPA marketing funnel for **Harp Media Method** (agency coaching). Captures leads via webinar/training opt_ins, funnels to VSL, then strategy call booking. Also includes a **bridge product page** (`/bridge`) that sells directly via FanBasis embedded checkout.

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
| Analytics | PostHog, Meta Pixel, Hyros, Vercel Analytics | - |
| Phone Input | intl-tel-input | 17.0.8 |
| Video | Wistia | - |
| Booking | iClosed | - |
| Checkout | FanBasis embedded checkout SDK | - |
| Survey | Typeform live embed | - |
| Webhooks | Zapier | - |
| Deploy | Vercel | - |

---

## 3. Folder Structure

```
src/
??? main.tsx                    # Boot: prefetch CMS ? init analytics ? mount React
??? App.tsx                     # <RouterProvider> + <Analytics /> (Vercel)
??? router.tsx                  # 3 layout groups, 9 routes
??? config.ts                   # All API keys, URLs, webhooks
?
??? components/
?   ??? FanbasisCheckoutButton.tsx  # FanBasis embedded checkout CTA (bridge page)
?   ??? forms/
?   ?   ??? OptInForm.tsx       # Lead capture (name, email, phone, consent ? Zapier + Supabase)
?   ?   ??? PhoneField.tsx      # intl-tel-input wrapper
?   ?   ??? ConsentCheckboxes.tsx # SMS consent
?   ??? layout/
?   ?   ??? WebinarLayout.tsx   # Webinar funnel layout: announcement bar + header + footer + reg modal
?   ?   ??? SimpleHarpLayout.tsx # Minimal layout for legal pages
?   ?   ??? VslLayout.tsx       # VSL funnel layout: no-chrome flex-col + scroll reveal
?   ?   ??? VslFooter.tsx       # Shared footer for VSL funnel pages
?   ?   ??? HarpHeader.tsx      # Sticky header: logo, webinar time, CTA
?   ?   ??? HarpFooter.tsx      # Footer: social links, legal, disclaimer
?   ?   ??? AnnouncementBar.tsx # Top banner
?   ??? ui/
?       ??? CountdownTimer.tsx  # Webinar countdown (reads useWebinarDate)
?       ??? Modal.tsx           # Portal modal (ESC, backdrop click, scroll lock)
?       ??? WistiaPlayer.tsx    # Lazy Wistia embed
?       ??? IClosedWidget.tsx   # Booking calendar embed
?       ??? ProofCarousel.tsx   # Carousel + lightbox. Unused on all funnel pages � replaced by LiquidGlassProofGallery everywhere
?       ??? TestimonialGrid.tsx # Text testimonial cards grid
?       ??? LiquidGlassProofGallery.tsx # Glassmorphism masonry of proof PNGs (HomePage, ConfirmationPage, CallConfirmedPage)
?       ??? VideoTestimonialGrid.tsx # Video testimonial grid (3 Wistia players)
?
??? pages/
?   ??? BridgePage.tsx          # Bridge product page (ad ? checkout modal ? confirmation)
?   ??? webinar/                # Webinar funnel pages
?   ?   ??? HomePage.tsx
?   ?   ??? ConfirmationPage.tsx
?   ??? vsl/                    # VSL funnel pages
?   ?   ??? TrainingPage.tsx
?   ?   ??? WatchPage.tsx
?   ?   ??? ApplyPage.tsx
?   ?   ??? CallConfirmedPage.tsx
?   ??? ContactPage.tsx
?   ??? PrivacyPolicyPage.tsx
?   ??? RefundPolicyPage.tsx
?   ??? TermsPage.tsx
?
??? hooks/
?   ??? useWebinarDate.ts       # Webinar date/time from Sanity ? labels + timestamp
?   ??? useUtmParams.ts         # UTM parse from URL + sessionStorage persistence
?   ??? useSanityPage.ts        # Type-safe CMS data from prefetch cache
?   ??? usePhoneInput.ts        # intl-tel-input init, geo-IP, validation
?   ??? useRevealOnScroll.ts    # IntersectionObserver + MutationObserver scroll-reveal
?   ??? useProofWallColumnCount.ts # 1 / 2 / 3 cols at 640px & 1280px for proof wall
?
??? data/
?   ??? testimonials.ts         # Shared testimonial text, video IDs, proof images
?   ??? proofScreenshots.ts     # Filenames for `public/screenshot assets Harp/*.png` (shared proof wall)
?
??? utils/
?   ??? logger.ts               # Structured logger: createLogger(namespace) ? debug/info/warn/error
?   ??? window.ts               # openEmailProvider(), openCalendarLink()
?
??? analytics/
?   ??? posthog.ts              # Init + trackFormSubmit + trackPageView
?   ??? meta-pixel.ts           # Init + trackMetaEvent
?   ??? hyros.ts                # Script loader
?
??? sanity/
?   ??? client.ts               # Sanity client init
?   ??? prefetch.ts             # Boot-time fetch: cache + defaults + 3s timeout
?   ??? queries.ts              # Single GROQ query for all singletons
?   ??? types.ts                # TS interfaces for CMS types + SanityPageMap
?
??? supabase/
    ??? client.ts               # Supabase client (scaled_landings schema)
    ??? optIn.ts                # insertOptIn() ? opt_ins table
    ??? types.ts                # Auto-generated DB types
```

---

## 4. Routes

| Path | Page | Layout |
|------|------|--------|
| `/` | HomePage | HarpLayout |
| `/confirmation` | ConfirmationPage | HarpLayout |
| `/contact` | ContactPage | SimpleHarpLayout |
| `/privacy-policy` | PrivacyPolicyPage | SimpleHarpLayout |
| `/refund-policy` | RefundPolicyPage | SimpleHarpLayout |
| `/terms` | TermsPage | SimpleHarpLayout |
| `/training` | TrainingPage | VslFunnelLayout |
| `/watch` | WatchPage | VslFunnelLayout |
| `/apply` | ApplyPage | VslFunnelLayout |
| `/call-confirmed` | CallConfirmedPage | VslFunnelLayout |
| `/bridge` | BridgePage | VslFunnelLayout |

**Funnel flows:**
- Webinar: `/` ? `/confirmation`
- VSL: `/training` ? `/watch` ? `/apply` ? `/call-confirmed`
- Bridge: `/bridge` ? FanBasis checkout modal ? `%%FANBASIS_SUCCESS_URL%%`

---

## 5. Components

### Form Components

| Component | Props | Used By |
|-----------|-------|---------|
| `OptInForm` | `variant`, `webhookUrl`, `redirectPath`, `buttonText?`, `consentVariant?` | WebinarLayout, HomePage, TrainingPage |
| `PhoneField` | `onPhoneReady: (getNumber, isValid) => void` | OptInForm |
| `ConsentCheckboxes` | `variant: 'harp'`, `onConsentChange?` | OptInForm ? checkboxes are optional (not required to submit) |

### UI Components

| Component | Props | Notes |
|-----------|-------|-------|
| `Modal` | `isOpen`, `onClose`, `children`, `size?: 'md' \| 'lg'` | Portal-based, ESC/backdrop close, scroll lock. `md` (default) = `max-w-md` padded (opt-in forms). `lg` = `max-w-2xl` no padding (survey/embed iframes like Typeform). |
| `CountdownTimer` | none | Reads `useWebinarDate()`, shows "We're Live Now!" when expired |
| `WistiaPlayer` | `mediaId`, `name?`, `aspect?`, `className?` | Lazy-loads Wistia scripts. Auto-tracks `video_watched` PostHog events on pause/end (video_name, seconds_watched, percent_watched, duration). Uses native DOM events on `<wistia-player>` web component (not `window._wq`). |
| `IClosedWidget` | `url`, `title?`, `height?`, `className?` | MutationObserver for iframe resize |
| `ProofCarousel` | none | Reads from `data/testimonials.ts`, touch/keyboard nav, lightbox. No longer used on any funnel page � all proof sections now use `LiquidGlassProofGallery`. |
| `TestimonialGrid` | `ctaCard: ReactNode` | Renders text testimonials + custom CTA card |
| LiquidGlassProofGallery | className?, imageSrcs?, distribution? | Liquid glass + independent flex columns + lightbox. distribution=round-robin (default) interleaves items across columns; distribution=sequential fills columns in order and gives last col(s) extra items. /watch uses imageSrcs={proofImagesWallOrder} + distribution=sequential (LEFT=3, MID=3, RIGHT=4) so the 4 shorter Slack cards fill the right column gap. Column count from useProofWallColumnCount (1/2/3 at 640/1280px). Exports proofScreenshotSrc(). |
| `VideoTestimonialGrid` | none | Three interview embeds; `max-w-7xl` to align with proof sections. Headline: ?agency owner? + `text-gradient` on ?interviews...?. Used on **`/watch`**. |

### Layout Components

| Component | Purpose |
|-----------|---------|
| `WebinarLayout` | Webinar funnel layout: announcement bar + header + footer + registration modal. Passes `openRegModal` via outlet context. Tracks `funnel_pageview` with `funnel: 'webinar'`. |
| `SimpleHarpLayout` | Minimal layout for legal pages |
| `VslLayout` | VSL funnel layout: no-chrome flex-col (min-h-screen) + scroll reveal. Tracks `funnel_pageview` with `funnel: 'vsl'`. |
| `VslFooter` | Shared Harp footer for VSL pages. `compact?` prop for shorter disclaimer. |

---

## 6. Hooks

| Hook | Returns | Notes |
|------|---------|-------|
| `useSanityPage<K>(type)` | `SanityPageMap[K]` | Always returns data (prefetch cache with defaults) |
| `useWebinarDate()` | `{ date, dateLabel, timeLabel, timezoneLabel, fullLabel, shortLabel, dayOfWeek, timestamp }` | Also exports `getWebinarDate()` for non-React use |
| `useUtmParams()` | `{ utm_source, utm_medium, utm_campaign, utm_content }` | Persists to sessionStorage. Also exports `getUtmParams()`, `buildUtmQueryString()` |
| `usePhoneInput()` | `{ inputRef, isValid(), getNumber(), getValidationError() }` | Wraps intl-tel-input |
| `useRevealOnScroll()` | void (side-effect) | IntersectionObserver + MutationObserver to handle child route elements |
| `useProofWallColumnCount()` | `1 \| 2 \| 3` | Window width breakpoints 640 / 1280 ? used by `LiquidGlassProofGallery` |

---

## 7. Data Flow

### Form Submission
1. HTML5 validation ? phone validation (consent checkboxes are optional ? values still captured in payload)
2. Build payload (name, email, phone, consent, UTMs, page info)
3. `posthog.identify(email)` ? links anonymous user to their email
4. **Parallel:** Zapier webhook (no-cors) + Supabase insert + PostHog `opt_in` event + PostHog `form_submit` event + Meta Pixel Lead
5. 450ms delay ? navigate with UTM query string

### Analytics Events
| Event | Trigger | Properties |
|-------|---------|------------|
| `funnel_pageview` | Every route change (fired by layouts) | `funnel` (webinar/vsl), `path` |
| `opt_in` | Form submission | `funnel`, full form payload |
| `form_submit` | Form submission | `form_name` (variant), full form payload |
| `video_watched` | Video pause or end | `wistia_media_id`, `seconds_watched`, `percent_watched`, `duration`, `visitor_key` |

### User Identification
On form submission, `posthog.identify(email, {first_name, last_name, phone})` is called to link the anonymous PostHog user to their identity. All subsequent events are attributed to that user.

### CMS Content
1. `main.tsx` calls `fetchAllContent()` at boot
2. Single GROQ query fetches all singletons (3s timeout)
3. CMS data overlaid on hardcoded defaults
4. `useSanityPage('type')` reads from cache ? never null, no loading states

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

**CMS + Defaults:** Every page uses `useSanityPage('type')`. No loading states needed ? prefetched with fallbacks.

**Headline structure:** `headline` + `headlineHighlight` (gold gradient via `text-gradient` class) + `headlineAfter` (optional). Interview sections use `Check out these agency owner` + `<span className="text-gradient">interviews...</span>`; ?More Proof.? uses `text-2xl sm:text-4xl` to match.

**Layout ? Outlet ? Page:** Layouts wrap pages via React Router `<Outlet>`. HarpLayout passes `openRegModal` via outlet context.

**Scroll reveal:** Add `reveal` class to any element. Handled by `useRevealOnScroll()` in layouts. Uses MutationObserver to pick up elements added by child routes after layout mount.

**Modal + Form:** `useState` toggle ? `<Modal>` ? `<OptInForm>` with variant props.

**Shared testimonials:** All testimonial data lives in `src/data/testimonials.ts`. Used by `ProofCarousel`, `TestimonialGrid`, `VideoTestimonialGrid`.

**Proof screenshot gallery:** PNG list in `src/data/proofScreenshots.ts` must match files under `public/screenshot assets Harp/`. After adding or renaming files, update the array (or regenerate via a small Node `readdir` script) so every asset is included. Same wall is reused on webinar home and call-confirmed (not `ProofCarousel` screenshots).

**Watch `/assets/t*.png` wall:** `proofImagesWallOrder` in `testimonials.ts` is the explicit column order for `LiquidGlassProofGallery` on **`/watch`** with `distribution='sequential'`. Left col: t1,t4,t10. Mid col: t2,t5,t8. Right col: t3,t6,t7,t9 (4 items ? fills the gap). Adjust the array if you change which images go where.

---

## 9. Config Reference (`src/config.ts`)

```
config.supabase.{url, anonKey, schema}
config.sanity.{projectId, dataset, apiVersion}
config.posthog.{apiKey, apiHost, uiHost}
config.metaPixel.pixelId
config.hyros.{scriptUrl, ph}
config.zapier.{webinarWebhook, vslWebhook}
config.iclosed.{harpBookingUrl, widgetScript, embedUrl}
config.social.{youtube, instagram, tiktok}
config.fanbasis.{creatorId, productId, amountCents, checkoutType, successUrl}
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
| `harpConfirmationPage` | headline, headlineHighlight, subheadline | Survey (Step 01) opens Typeform `01KKJDGT595J1XNJB6T4198GNK` in a `<Modal size="lg">`. Typeform SDK loaded globally via `index.html`. |
| `harpTrainingPage` | headline, headlineHighlight, subheadline, subtext |
| `harpWatchPage` | headline, headlineHighlight, headlineAfter, subheadline, ctaButtonText |
| `harpApplyPage` | qualifierText, headline, headlineHighlight, headlineAfter, subheadline |
| `harpCallConfirmedPage` | headline, headlineHighlight, subheadline |
| `harpSettings` | webinarDate, webinarTime, webinarTimezone, iClosedBookingUrl |
| `videoLibrary` | harpVslVideoId, harpPreCallVideoId, harpConfirmationVideoId, interview1-3Id, faq1-6Id |

---

## 12. Theme

```
--color-primary: #c5a059  (gold)
--color-bg:      #1c1816  (harp dark)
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

## 14. Bridge Product Page (FanBasis Checkout)

The `/bridge` route is a standalone sales page that opens a **FanBasis embedded checkout modal** instead of an opt-in form.

### Key files
| File | Purpose |
|------|---------|
| `src/pages/BridgePage.tsx` | 8-section bridge page (nav → hero → proof bar → pitch → testimonials → pricing → FAQ → footer) |
| `src/components/FanbasisCheckoutButton.tsx` | Reusable CTA button — fetches checkout session secret, opens `window.PaymentCheckout` modal, fires PostHog + Meta Pixel events |
| `api/fanbasis-checkout-session.js` | Vercel serverless proxy — reads `FANBASIS_API_KEY` server-side, calls FanBasis API, returns `checkoutSessionSecret` |
| `.env.example` | Lists all required env vars (copy to `.env` locally, set in Vercel dashboard) |

### Checkout flow
1. User clicks CTA → `FanbasisCheckoutButton` POSTs to `/api/fanbasis-checkout-session`
2. Serverless function calls FanBasis API with server-only `FANBASIS_API_KEY`
3. Returns `{ checkoutSessionSecret }` to the browser
4. Browser calls `window.PaymentCheckout.create({ ... })` — modal appears
5. On success → redirect to `config.fanbasis.successUrl`

### FanBasis SDK
Loaded globally in `index.html` via `<script src="https://cdn.fanbasis.com/sdk/payment-checkout.js"></script>`.
Declared as `window.PaymentCheckout` in `FanbasisCheckoutButton.tsx`.

### Analytics events (bridge funnel)
| Event | When |
|-------|------|
| `bridge_cta_clicked` | CTA button click |
| `bridge_checkout_opened` | After `PaymentCheckout.create` |
| `bridge_purchase_complete` | `onSuccess` callback |
| Meta `Lead` | Same as `bridge_cta_clicked` |
| Meta `Purchase` | Same as `bridge_purchase_complete` |

### Phase 2 checklist (copy + credentials)
All copy tokens in `BridgePage.tsx` use `%%PLACEHOLDER%%` syntax wrapped in a yellow `<PH>` component so they're visually obvious. Replace them when final copy + product details are ready. See `BRIDGE-PRODUCT-PAGE-GUIDE.md` for the full checklist.

### Env vars required
```
FANBASIS_API_KEY              # Server-only (Vercel env var, no VITE_ prefix)
FANBASIS_ALLOWED_ORIGIN       # CORS origin for the proxy (optional)
VITE_FANBASIS_CREATOR_ID
VITE_FANBASIS_PRODUCT_ID
VITE_FANBASIS_AMOUNT_CENTS    # Integer cents, e.g. 9700 = $97
VITE_FANBASIS_CHECKOUT_TYPE   # e.g. standard
VITE_FANBASIS_SUCCESS_URL     # Full URL of post-purchase confirmation page
```

---

## 16. Adding New Pages

1. Create component in `src/pages/`
2. Add route in `src/router.tsx` under appropriate layout
3. Add TS interface in `src/sanity/types.ts` + `SanityPageMap`
4. Add GROQ fields to `src/sanity/queries.ts`
5. Add defaults in `src/sanity/prefetch.ts`
6. Add Sanity schema in `sanity/schemas/` + register in `index.ts`
