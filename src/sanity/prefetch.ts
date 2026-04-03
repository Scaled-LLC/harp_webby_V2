import { sanityClient } from './client'
import { ALL_CONTENT_QUERY } from './queries'
import type { SanityPageMap } from './types'
import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('Sanity')

const cache = new Map<string, unknown>()

let _resolve: () => void
export const prefetchReady = new Promise<void>(resolve => {
  _resolve = resolve
})

// Default fallback values so site never breaks if CMS is down
const DEFAULTS: SanityPageMap = {
  harpHomePage: {
    headline: 'How Agency Owners Are Scaling From',
    headlineHighlight: '$5K to $30K+',
    headlineAfter: 'Months Using a System That Runs Without Them',
    subheadline:
      'The exact framework behind 200+ agency transformations... from offer restructuring to predictable client acquisition to fully removing yourself from operations.',
    announcementBarText: "LIVE WEBINAR - LIMITED SPOTS AVAILABLE. REGISTER NOW BEFORE THEY'RE GONE.",
    announcementBarMobileText: 'LIVE WEBINAR - LIMITED SPOTS. REGISTER NOW.',
  },
  harpConfirmationPage: {
    headline: "You're In!",
    headlineHighlight: 'Registration Confirmed',
    subheadline: 'Check your inbox for your confirmation email with all the details.',
  },
  harpTrainingPage: {
    headline: 'Learn How to Scale Your Agency to',
    headlineHighlight: '$30K-$50K Months',
    subheadline:
      'How I scaled my agency from $5K to $75K/month and how 200+ agency owners are using this same system to hit $30K-$50K months in 90 days or less.',
    subtext: 'Without needing a huge following, a massive team, or burning yourself out doing everything alone.',
  },
  harpWatchPage: {
    headline: 'The Agency Scaling System: How I Went from',
    headlineHighlight: '$5K to $75K/Month',
    headlineAfter: 'and How You Can Too',
    subheadline:
      'Watch this video to discover the exact 5-step system I use today to run my agency on autopilot and personally help 200+ agency owners do the same.',
    ctaButtonText: 'Apply For A Free Scaling Call',
  },
  harpApplyPage: {
    qualifierText: '*Only for agency owners serious about scaling to $30K-$50K months*',
    headline: 'Apply to Join',
    headlineHighlight: 'The Harp Media Method',
    headlineAfter: 'Below',
    subheadline: 'For agency owners ready to go from operator to CEO. Fill out the application and book your free scaling call.',
  },
  harpCallConfirmedPage: {
    headline: 'YOUR CALL IS NOT CONFIRMED:',
    headlineHighlight: 'Complete The Steps Below To Lock In Your Time',
    subheadline:
      'Watch this short prep video now so you know exactly what to expect, how to show up prepared, and how to get the most from your strategy call.',
  },
  samZiaLandingPage: {
    headline: 'Scale Your Agency with',
    headlineHighlight: 'Proven Systems',
    subheadline: 'Watch the free training to discover how agency owners are hitting $30K-$50K months using our battle-tested framework.',
    ctaButtonText: 'WATCH FREE TRAINING',
  },
  samZiaVslApplyPage: {
    headline: 'Watch This Training, Then',
    headlineHighlight: 'Book Your Call',
  },
  samZiaCallConfirmedPage: {
    headline: 'YOUR CALL IS NOT CONFIRMED:',
    headlineHighlight: 'Complete The Steps Below',
    subheadline: 'Watch this short prep video so you know exactly what to expect and how to get the most from your strategy call.',
  },
  harpSettings: {
    webinarDate: '2026-04-05',
    webinarTime: '7:00 PM',
    webinarTimezone: 'EST',
    iClosedBookingUrl: 'https://app.iclosed.io/e/harpmediamethod/harp-media-strategy-call',
  },
  samZiaSettings: {
    iClosedBookingUrl: 'https://app.iclosed.io/e/Levgen/levgen-1-1-strategy-call',
  },
  videoLibrary: {
    harpVslVideoId: 'o4zxix04ho',
    harpPreCallVideoId: 'y698bt6lcl',
    harpConfirmationVideoId: 'ac8ihrfz73',
    samZiaVslVideoId: 'x8qmfp1o6b',
    samZiaPreCallVideoId: '775qx8jaus',
    interview1Id: '07glrx95lp',
    interview2Id: 'uflp867pdl',
    interview3Id: 'i7dwts84ut',
    faq1Id: 'o4bsd6z5ts',
    faq2Id: 'di63b46a43',
    faq3Id: 'kb76xoi0bv',
    faq4Id: 'ibmddtosgk',
    faq5Id: 'mcx5uzj31w',
    faq6Id: 'k4mcj0l8m1',
  },
}

export async function fetchAllContent(): Promise<void> {
  // Seed cache with defaults first
  for (const [key, value] of Object.entries(DEFAULTS)) {
    cache.set(key, value)
  }

  if (config.sanity.projectId.startsWith('PLACEHOLDER')) {
    log.warn('prefetch_skipped', { reason: 'placeholder config' })
    _resolve()
    return
  }

  try {
    log.debug('prefetch_start')
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3000)
    const data = await sanityClient.fetch(ALL_CONTENT_QUERY, {}, { signal: controller.signal })
    clearTimeout(timeout)

    // Overlay CMS data on top of defaults (null fields fall back to default)
    let overlayCount = 0
    for (const [key, value] of Object.entries(data)) {
      if (value) {
        const defaultVal = DEFAULTS[key as keyof SanityPageMap]
        cache.set(key, { ...defaultVal, ...value })
        overlayCount++
      }
    }
    log.info('prefetch_success', { pagesLoaded: overlayCount })
  } catch (err) {
    log.warn('prefetch_failed', { error: String(err) })
  }

  _resolve()
}

/**
 * Get a singleton page's data from cache. Always returns data (defaults if CMS failed).
 */
export function fetchSingleton<K extends keyof SanityPageMap>(type: K): SanityPageMap[K] {
  return (cache.get(type) as SanityPageMap[K]) ?? DEFAULTS[type]
}
