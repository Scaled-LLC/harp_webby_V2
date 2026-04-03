import { sanityClient } from './client'
import { ALL_CONTENT_QUERY } from './queries'
import type { FunnelPageContent, SiteSettings, SanityContent } from './types'
import { config } from '@/config'

// Default content fallback (current hardcoded values)
const DEFAULT_CONTENT: SanityContent = {
  pages: {
    'harp-home': {
      slug: 'harp-home',
      headline: {
        before: 'How Agency Owners Are Scaling From',
        highlight: '$5K to $30K+',
        after: 'Months Using a System That Runs Without Them',
      },
      subheadline:
        'The exact framework behind 200+ agency transformations... from offer restructuring to predictable client acquisition to fully removing yourself from operations.',
    },
    'harp-watch': {
      slug: 'harp-watch',
      headline: {
        before: 'The Agency Scaling System: How I Went from',
        highlight: '$5K to $75K/Month',
        after: 'and How You Can Too',
      },
      subheadline:
        'Watch this video to discover the exact 5-step system I use today to run my agency on autopilot and personally help 200+ agency owners do the same.',
      videoEmbedId: 'o4zxix04ho',
    },
    'harp-training': {
      slug: 'harp-training',
      headline: {
        before: 'Learn How to Scale Your Agency to',
        highlight: '$30K-$50K Months',
        after: '',
      },
      subheadline:
        'How I scaled my agency from $5K to $75K/month and how 200+ agency owners are using this same system to hit $30K-$50K months in 90 days or less.',
    },
    'harp-apply': {
      slug: 'harp-apply',
      headline: {
        before: 'Apply to Join',
        highlight: 'The Harp Media Method',
        after: 'Below',
      },
      subheadline: 'For agency owners ready to go from operator to CEO. Fill out the application and book your free scaling call.',
    },
    'harp-call-confirmed': {
      slug: 'harp-call-confirmed',
      headline: {
        before: 'YOUR CALL IS NOT CONFIRMED:',
        highlight: 'Complete The Steps Below To Lock In Your Time',
        after: '',
      },
      subheadline:
        'Watch this short prep video now so you know exactly what to expect, how to show up prepared, and how to get the most from your strategy call.',
      videoEmbedId: 'y698bt6lcl',
    },
  },
  settings: {
    harp: {
      funnel: 'harp',
      announcementBarText: "LIVE WEBINAR - LIMITED SPOTS AVAILABLE. REGISTER NOW BEFORE THEY'RE GONE.",
      webinarDate: '2026-04-05',
      webinarTime: '7:00 PM',
      webinarTimezone: 'EST',
      iClosedBookingUrl: config.iclosed.harpBookingUrl,
    },
    'sam-zia': {
      funnel: 'sam-zia',
      announcementBarText: '',
      webinarDate: '',
      webinarTime: '',
      webinarTimezone: '',
      iClosedBookingUrl: config.iclosed.samZiaBookingUrl,
    },
  },
}

let cache: SanityContent | null = null

export async function fetchAllContent(): Promise<SanityContent> {
  if (cache) return cache

  // Skip Sanity fetch if project ID is placeholder
  if (config.sanity.projectId.startsWith('PLACEHOLDER')) {
    cache = DEFAULT_CONTENT
    return cache
  }

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3000)

    const raw = await sanityClient.fetch(ALL_CONTENT_QUERY, {}, { signal: controller.signal })
    clearTimeout(timeout)

    const pages: Record<string, FunnelPageContent> = {}
    for (const page of raw.pages || []) {
      pages[page.slug] = page
    }

    const settings: Record<string, SiteSettings> = {}
    for (const s of raw.settings || []) {
      settings[s.funnel] = s
    }

    cache = {
      pages: { ...DEFAULT_CONTENT.pages, ...pages },
      settings: { ...DEFAULT_CONTENT.settings, ...settings },
    }
  } catch (err) {
    console.warn('[Sanity] Prefetch failed, using defaults:', err)
    cache = DEFAULT_CONTENT
  }

  return cache
}

export function getContent(): SanityContent {
  if (!cache) return DEFAULT_CONTENT
  return cache
}

export function getPageContent(slug: string): FunnelPageContent | undefined {
  return getContent().pages[slug]
}

export function getSettings(funnel: 'harp' | 'sam-zia'): SiteSettings | undefined {
  return getContent().settings[funnel]
}
