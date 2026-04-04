import { useMemo } from 'react'
import { fetchSingleton } from '@/sanity/prefetch'

/**
 * Maps timezone abbreviations the user sets in Sanity
 * to IANA timezone IDs (for Date computation) and UTC offsets.
 */
const TZ_MAP: Record<string, { iana: string; offset: string }> = {
  EST: { iana: 'America/New_York', offset: '-05:00' },
  EDT: { iana: 'America/New_York', offset: '-04:00' },
  CST: { iana: 'America/Chicago', offset: '-06:00' },
  CDT: { iana: 'America/Chicago', offset: '-05:00' },
  MST: { iana: 'America/Denver', offset: '-07:00' },
  MDT: { iana: 'America/Denver', offset: '-06:00' },
  PST: { iana: 'America/Los_Angeles', offset: '-08:00' },
  PDT: { iana: 'America/Los_Angeles', offset: '-07:00' },
}

export interface WebinarDateInfo {
  /** Full Date object for countdown math */
  date: Date
  /** e.g. "Sunday, April 5" */
  dateLabel: string
  /** e.g. "7:00 PM" — exactly what the user typed in Sanity */
  timeLabel: string
  /** e.g. "EST" — exactly what the user set */
  timezoneLabel: string
  /** e.g. "Sunday, April 5 at 7:00 PM EST" */
  fullLabel: string
  /** e.g. "Sunday @ 7:00 PM EST" */
  shortLabel: string
  /** e.g. "Sunday" */
  dayOfWeek: string
  /** Timestamp in ms for countdown */
  timestamp: number
}

/**
 * Builds a WebinarDateInfo from the 3 Sanity fields.
 * All display values are derived — no hardcoded "Sunday" or "7 PM EST".
 */
function buildWebinarDate(
  dateStr: string, // "2026-04-05"
  timeStr: string, // "7:00 PM"
  tzAbbr: string, // "EST"
): WebinarDateInfo {
  const tz = TZ_MAP[tzAbbr] ?? TZ_MAP.EST

  // Parse "7:00 PM" → 24h
  const match = timeStr.match(/^(\d{1,2}):(\d{2})\s?(AM|PM)$/i)
  let hours = 19
  let minutes = 0
  if (match) {
    hours = parseInt(match[1], 10)
    const ampm = match[3].toUpperCase()
    if (ampm === 'PM' && hours !== 12) hours += 12
    if (ampm === 'AM' && hours === 12) hours = 0
    minutes = parseInt(match[2], 10)
  }

  // Build ISO string with the correct offset
  const h = String(hours).padStart(2, '0')
  const m = String(minutes).padStart(2, '0')
  const iso = `${dateStr}T${h}:${m}:00${tz.offset}`
  const date = new Date(iso)

  // Format the date label in the webinar's timezone
  const dateLabel = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: tz.iana,
  })

  const dayOfWeek = date.toLocaleDateString('en-US', {
    weekday: 'long',
    timeZone: tz.iana,
  })

  const timeLabel = timeStr // Show exactly what the user typed: "7:00 PM"
  const timezoneLabel = tzAbbr // Show exactly: "EST"

  return {
    date,
    dateLabel,
    timeLabel,
    timezoneLabel,
    fullLabel: `${dateLabel} at ${timeLabel} ${timezoneLabel}`,
    shortLabel: `${dayOfWeek} @ ${timeLabel} ${timezoneLabel}`,
    dayOfWeek,
    timestamp: date.getTime(),
  }
}

/**
 * Hook: reads the 3 Sanity fields from prefetched settings and returns
 * all computed webinar date values. Use this everywhere instead of
 * reading config.webinarDate directly.
 */
export function useWebinarDate(): WebinarDateInfo {
  const settings = fetchSingleton('harpSettings')

  return useMemo(() => {
    const d = settings.webinarDate || '2026-04-05'
    const t = settings.webinarTime || '7:00 PM'
    const tz = settings.webinarTimezone || 'EST'
    return buildWebinarDate(d, t, tz)
  }, [settings.webinarDate, settings.webinarTime, settings.webinarTimezone])
}

/**
 * Non-hook version for use outside React components (e.g. module-level).
 */
export function getWebinarDate(): WebinarDateInfo {
  const settings = fetchSingleton('harpSettings')
  const d = settings.webinarDate || '2026-04-05'
  const t = settings.webinarTime || '7:00 PM'
  const tz = settings.webinarTimezone || 'EST'
  return buildWebinarDate(d, t, tz)
}
