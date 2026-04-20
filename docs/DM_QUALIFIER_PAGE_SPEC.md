# DM Qualifier Page — Portable Build Spec

A spec for recreating the `/dm` qualifier page in a different React + TypeScript project. Describes the UI, form fields, submission pipeline, pre-submit credit check, conditional redirect, and analytics wiring — including the specific Tailwind classes so the visual output matches.

---

## 1. Purpose

A single-page lead qualifier for a cold-traffic DM funnel. A prospect lands on `/dm`, answers one qualifier question, and submits name/email/phone. Based on an async credit-check score + their answer, they are either:

- **score ≥ 700 AND answered "yes"** → hard-redirect to an Instagram DM link (`https://ig.me/m/<handle>`)
- **Otherwise** → SPA-navigate to an internal VSL (`/watch`), carrying UTM params

A "pre-submit" credit-check call is fired as soon as name + email + valid phone are present (on blur), so the API response is already in flight while the user answers the qualifier. The submit handler `await`s the in-flight promise.

---

## 2. Tech stack assumed

| Concern | Tool |
|---------|------|
| Framework | React 19+ |
| Language | TypeScript (strict) |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 (JIT) |
| Phone input | `intl-tel-input` v17 |
| Analytics | PostHog (`posthog-js`) |
| Pixel | Meta Pixel (`fbq`) |
| Webhook | Zapier catch-hook (no-cors fetch POST) |
| Lead storage | Supabase (optional — drop if not needed) |
| Icons | Material Symbols Outlined (web font) |

If the target project uses a different analytics / storage stack, only the "Submission pipeline" step 4 changes — everything else is framework-agnostic.

---

## 3. Route + layout

- **Path:** `/dm`
- **Layout:** minimal header + footer (logo + legal links). No announcement bar, no countdown, no CTA chrome.
- **Page tracking:** fire a `funnel_pageview` event on mount with `funnel: 'dm-qualifier'` and flush PostHog immediately.

```tsx
// pages/dm-qualifier/QualifierPage.tsx
import { QualifierForm } from '@/components/forms/QualifierForm'
import { useFunnelPageTracking } from '@/hooks/useFunnelPageTracking'

export function QualifierPage() {
  useFunnelPageTracking('dm-qualifier')

  return (
    <section className='min-h-[60vh] flex items-center justify-center py-12 sm:py-20'>
      <div className='w-full max-w-md lg:max-w-lg mx-auto px-4 sm:px-6'>
        <div id='registration-form' className='relative bg-zinc-900/80 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50'>
          <div className='h-1 w-full bg-primary' />
          <div className='p-6 sm:p-8'>
            <h1 className='text-xl sm:text-2xl font-black text-white text-center leading-tight mb-2'>
              {/* Headline copy — use `<span className='text-gradient'>` for the highlighted phrase */}
              The Exact System Agency Owners Are Using to Scale to <span className='text-gradient'>30K+ Months</span> in 2025
            </h1>
            <p className='text-zinc-400 text-sm text-center leading-relaxed mb-6'>
              {/* Subhead with CTA instruction */}
              For agency owners ready to go from operator to CEO. Fill in the questions below then click the button to DM me "clients" to claim the system.
            </p>
            <QualifierForm />
          </div>
        </div>
      </div>
    </section>
  )
}
```

---

## 4. Visual design

Dark theme, single centered card on `min-h-[60vh]`.

| Element | Classes / detail |
|---------|------------------|
| Page bg | inherited from layout: `bg-[#1c1816]` (near-black, warm) |
| Card | `bg-zinc-900/80 border border-white/10 rounded-2xl shadow-2xl shadow-black/50` |
| Card top accent | 1px high strip: `h-1 w-full bg-primary` (gold `#c5a059`) |
| Card inner padding | `p-6 sm:p-8` |
| Headline | `text-xl sm:text-2xl font-black text-white text-center leading-tight mb-2` |
| Highlighted span | `text-gradient` utility → linear-gradient from gold to lighter gold |
| Sub-copy | `text-zinc-400 text-sm text-center leading-relaxed mb-6` |
| Inputs | `bg-zinc-800/80 border border-zinc-600/60 rounded-xl text-white placeholder-zinc-500 px-4 py-3.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm` |
| Input labels | `block text-sm font-semibold text-slate-300 mb-1.5` |
| First/last name row | `grid grid-cols-1 min-[420px]:grid-cols-2 gap-3` |
| Qualifier radio buttons | see section 6 |
| Submit button | `btn-glow cta-btn w-full font-black py-4 rounded-xl flex items-center justify-center gap-2 text-base mt-1 shadow-xl shadow-primary/20 uppercase tracking-wider` — primary-colored filled button with glow animation |
| Submit arrow | `<span className='material-symbols-outlined text-[18px]'>arrow_forward</span>` |

### Required Tailwind theme extensions

```css
/* global.css */
:root {
  --color-primary: #c5a059;              /* gold */
  --color-background-dark: #1c1816;
}

.text-gradient {
  background: linear-gradient(90deg, #c5a059 0%, #d9b96e 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.cta-btn {
  background: var(--color-primary);
  color: #1c1816;
}

.btn-glow {
  /* subtle glow animation; target project can use a `box-shadow` transition */
  transition: box-shadow 0.25s ease;
}
.btn-glow:hover { box-shadow: 0 0 24px rgba(197, 160, 89, 0.45); }
```

### Fonts

Self-hosted. Body: **Inter**. Headings: **Space Grotesk** (optional — `font-black` on Inter also works). Icons: **Material Symbols Outlined**.

---

## 5. Form fields (in order)

| Field | Type | Required | autoComplete |
|-------|------|----------|--------------|
| First name | `text` | yes | `given-name` |
| Last name | `text` | yes | `family-name` |
| Email | `email` | yes | `email` |
| Phone | `tel` | yes, with `intl-tel-input` validation | `tel` |
| Qualifier radio (`yes` / `no`) | custom pill buttons | yes | — |

### Phone input (intl-tel-input v17)

- `separateDialCode: true`
- `initialCountry: 'auto'` with an `ipapi.co` geoIP fallback to `'us'`
- `nationalMode: true`
- `autoPlaceholder: 'aggressive'`
- `preferredCountries: ['us', 'gb', 'ca', 'au']`
- Load utilities script + CSS from cdnjs (see original `usePhoneInput.ts`)
- Validate via `iti.isValidNumber()` — map `getValidationError()` code → human string (`['Invalid number','Invalid country code','Too short','Too long','Invalid number']`)
- On blur, if value is present and `!isValid()`, show the mapped error below the input.

### Qualifier question (radio pills)

```tsx
const QUALIFIER_QUESTION =
  'Are you ready to install the exact systems that agency owners are using to go from stuck at $5K to $10K a month to consistently hitting $30K to $50K months... without working more hours or chasing referrals?'
```

Two full-width pill buttons, side by side:

```tsx
<div className='flex gap-3'>
  <label className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer transition-all text-sm font-bold ${
    answer === 'yes'
      ? 'bg-primary/15 border-primary text-primary'
      : 'bg-zinc-800/80 border-zinc-600/60 text-zinc-400 hover:border-zinc-500'
  }`}>
    <input type='radio' name='qualifier' value='yes' required className='sr-only' onChange={() => setAnswer('yes')} />
    Yes
  </label>
  {/* repeat for "No" */}
</div>
```

### Legal paragraph (above submit button)

```tsx
<p className='text-[11px] text-zinc-400 leading-relaxed'>
  By submitting, you agree to receive automated transactional and promotional SMS messages with varying frequency from {COMPANY}.
  Text and data rates may apply. Reply STOP to end. Text HELP for help.
  <Link to='/terms' className='text-primary underline hover:text-[#d9b96e]'>Terms of Service</Link> and
  <Link to='/privacy-policy' className='text-primary underline hover:text-[#d9b96e]'>Privacy Policy</Link>.
</p>
```

SMS consent is **implicit** (no checkbox) on this page — the legal paragraph doubles as the consent disclosure. Include this in the Zapier payload as `sms_consent_transactional: true, sms_consent_promotional: true`.

---

## 6. Submission pipeline

### Constants

```ts
const CREDIT_CHECK_URL = 'https://<your>/api/credit-check'     // POST JSON
const HIGH_SCORE_REDIRECT = 'https://ig.me/m/<handle>'         // hard redirect
const SCORE_THRESHOLD = 700
```

### Stage 1 — Pre-submit (runs on blur of any contact field)

A `useCallback` called `tryPreSubmit` gates itself with a `preSubmitFired` ref so it runs exactly once per page life.

Triggers the moment `firstName && lastName && email && phoneIsValid()` are all present:

1. `identifyUser(email, { first_name, last_name, phone })` — PostHog `identify()` + persist to `localStorage` under `harp_identity` for cross-page re-identify on next load.
2. Kick off `fetchCreditCheck({ first_name, last_name, email, phone })` — store the promise on a ref.
3. On resolve, save `result` to a ref + `captureEvent('highsale_credit_check', { ...result })`.
4. On error, log + store `null`.

### Stage 2 — Submit handler

Assumes HTML5 + phone validation pass first:

```ts
e.preventDefault()
if (!form.checkValidity()) { form.reportValidity(); return }
if (!phoneIsValid()) return
```

Build the payload (all fields + UTMs + landing_page + referrer + `submitted_at`):

```ts
const payload = {
  first_name, last_name, email, phone,
  qualifier_answer,                            // 'yes' | 'no'
  sms_consent_transactional: true,
  sms_consent_promotional: true,
  utm_source, utm_medium, utm_campaign, utm_content,
  landing_page: window.location.href,
  referrer: document.referrer || '',
  submitted_at: new Date().toISOString(),
}
```

**Safety net:** if pre-submit never fired (e.g. user tabbed oddly), fire `identifyUser()` + `fetchCreditCheck()` now.

Fire three parallel promises:

1. `sendToZapier(DM_WEBHOOK_URL, payload)` — `fetch` with `mode: 'no-cors'`, `method: 'POST'`, `Content-Type: application/json`. Swallow errors.
2. `insertOptIn({ url, formData, utms, urlParams })` — Supabase insert into `opt_ins`. Swallow errors.
3. Synchronous analytics queue (fire before the await so they're in the PostHog queue):
   ```ts
   trackOptIn('dm-qualifier', payload)          // PostHog opt_in event
   trackFormSubmit('dm-qualifier', payload)     // PostHog form_submit event
   trackMetaEvent('Lead', { content_name: 'dm-qualifier' })  // fbq('track', 'Lead', ...)
   ```

Then:

```ts
await Promise.all([creditCheckPromise, zapierPromise, supabasePromise, flushPostHog()])
```

`flushPostHog()` must be awaited **before** any hard redirect — otherwise Meta Pixel + PostHog events are dropped on `window.location.href` assignment.

### Stage 3 — Conditional redirect

```ts
const score = typeof creditCheckResult?.score === 'number' ? creditCheckResult.score : 0
if (score >= SCORE_THRESHOLD && qualifierAnswer === 'yes') {
  window.location.href = HIGH_SCORE_REDIRECT        // IG DM
} else {
  navigate('/watch' + buildPersistedSearch())       // VSL — SPA nav, UTMs preserved
}
```

`buildPersistedSearch()` reads ALL current + cached URL search params from `sessionStorage` and returns `?key=val&...` so UTMs survive the funnel hop. Bare `<Link>` / `navigate('/watch')` would drop them.

---

## 7. Analytics events fired

| Event | Where | Props |
|-------|-------|-------|
| `funnel_pageview` | page mount | `{ funnel: 'dm-qualifier', path }` |
| `highsale_credit_check` | credit-check resolve | full `result` payload |
| `opt_in` | submit | `{ funnel: 'dm-qualifier', ...payload }` |
| `form_submit` | submit | `{ form_name: 'dm-qualifier', ...payload }` |
| `Lead` (Meta Pixel) | submit | `{ content_name: 'dm-qualifier' }` |

PostHog `identify(email, { first_name, last_name, phone })` fires on the first pre-submit completion, BEFORE any of the above — so all events attribute to the user.

---

## 8. Helper modules required

Minimal contract each helper must satisfy:

```ts
// hooks/useFunnelPageTracking.ts
export function useFunnelPageTracking(funnel: string): void
// Fires `funnel_pageview` + flushPostHog on mount and on path change.

// hooks/useUtmParams.ts
export function useUtmParams(): { utm_source; utm_medium; utm_campaign; utm_content }
export function buildPersistedSearch(): string  // '' or '?foo=bar&...'
// Merges current URL search params with sessionStorage-stored params and persists them.

// hooks/usePhoneInput.ts
export function usePhoneInput(): { inputRef, isValid, getNumber, getValidationError }

// analytics/posthog.ts
export function identifyUser(email: string, props?: Record<string, unknown>): void
export function captureEvent(name: string, props?: Record<string, unknown>): void
export function trackOptIn(funnel: string, fields: Record<string, unknown>): void
export function trackFormSubmit(formName: string, fields: Record<string, unknown>): void
export function flushPostHog(): Promise<void>      // resolves after ~600ms delay

// analytics/meta-pixel.ts
export function trackMetaEvent(event: string, data?: Record<string, unknown>): void

// utils/formSubmit.ts
export function sendToZapier(webhookUrl: string, payload: Record<string, unknown>): Promise<void>
// fetch POST with mode: 'no-cors'. Swallows errors.

// supabase/optIn.ts  (optional)
export async function insertOptIn({ url, formData, utms, urlParams }): Promise<void>
```

---

## 9. Supabase schema (optional)

If using Supabase for lead persistence:

```sql
create table if not exists opt_ins (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  workspace_id int,
  url text,
  form_data jsonb,
  utms jsonb,
  url_params jsonb
);
```

---

## 10. Credit-check API contract

The page expects a POST endpoint that accepts:

```json
{ "first_name": "...", "last_name": "...", "email": "...", "phone": "+15551234567" }
```

And returns at least:

```json
{ "score": 742 /* arbitrary additional fields passed through to PostHog */ }
```

Any non-numeric / missing `score` is treated as `0` (→ VSL redirect branch).

---

## 11. Acceptance checklist

- [ ] `/dm` renders the qualifier card, centered, on dark background
- [ ] All 4 inputs + qualifier radio are required to submit
- [ ] Phone validates via `intl-tel-input` + country auto-detected via geo-IP
- [ ] Blurring past the phone field (with valid contact data) triggers the credit-check API exactly once
- [ ] Submit fires Zapier POST (no-cors), PostHog `opt_in`+`form_submit`+`identify`, Meta Pixel `Lead`, Supabase insert
- [ ] All promises settle (incl. `flushPostHog`) before any redirect
- [ ] High-score yes → hard redirect to `HIGH_SCORE_REDIRECT`
- [ ] Anything else → SPA-navigate to `/watch` with UTMs preserved
- [ ] Button disables during submit, shows "Processing..." text
- [ ] Tabbing, HTML5 validation, and phone error messaging all work
- [ ] `funnel_pageview` with `funnel='dm-qualifier'` fires on every mount
