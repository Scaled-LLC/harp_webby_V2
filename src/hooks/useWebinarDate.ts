import { useMemo } from 'react'
import { fetchSingleton } from '@/sanity/prefetch'

/**
 * Maps timezone abbreviations the user sets in Sanity to IANA zone IDs.
 * We intentionally treat EST/EDT (and siblings) as the same IANA zone so
 * DST is always applied automatically for the webinar date — users
 * colloquially write "EST" year-round and expect it to mean "Eastern time".
 */
const TZ_MAP: Record<string, string> = {
  EST: 'America/New_York',
  EDT: 'America/New_York',
  CST: 'America/Chicago',
  CDT: 'America/Chicago',
  MST: 'America/Denver',
  MDT: 'America/Denver',
  PST: 'America/Los_Angeles',
  PDT: 'America/Los_Angeles',
}

/**
 * Returns the UTC timestamp for the instant when the wall-clock in `iana`
 * reads the given date + time. Handles DST correctly for any date.
 */
function zonedWallClockToTimestamp(dateStr: string, hours: number, minutes: number, iana: string): number {
  const [y, mo, d] = dateStr.split('-').map(Number)
  const naiveUtc = Date.UTC(y, mo - 1, d, hours, minutes, 0)
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: iana,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(naiveUtc))
  const p = Object.fromEntries(parts.map(x => [x.type, x.value])) as Record<string, string>
  const hour = p.hour === '24' ? 0 : Number(p.hour)
  const zonedAsUtc = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), hour, Number(p.minute), Number(p.second))
  const offsetMs = zonedAsUtc - naiveUtc
  return naiveUtc - offsetMs
}

export interface WebinarDateInfo {
  /** Full Date object for countdown math */
  date: Date
  /** e.g. "Sunday, April 5" */
  dateLabel: string
  /** e.g. "7:00 PM" — exactly what the user typed in Sanity */
  timeLabel: string
  /** e.g. "EST" or "EDT" — derived from the webinar date so DST flips automatically */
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
  const iana = TZ_MAP[tzAbbr] ?? TZ_MAP.EST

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

  const timestamp = zonedWallClockToTimestamp(dateStr, hours, minutes, iana)
  const date = new Date(timestamp)

  const dateLabel = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: iana,
  })

  const dayOfWeek = date.toLocaleDateString('en-US', {
    weekday: 'long',
    timeZone: iana,
  })

  const timeLabel = timeStr // Show exactly what the user typed: "7:00 PM"
  // Derive the abbreviation from the webinar date itself, so EST/EDT flips
  // automatically across DST boundaries regardless of what the user typed.
  const tzParts = new Intl.DateTimeFormat('en-US', { timeZone: iana, timeZoneName: 'short' }).formatToParts(date)
  const timezoneLabel = tzParts.find(p => p.type === 'timeZoneName')?.value ?? tzAbbr

  return {
    date,
    dateLabel,
    timeLabel,
    timezoneLabel,
    fullLabel: `${dateLabel} at ${timeLabel} ${timezoneLabel}`,
    shortLabel: `${dayOfWeek} @ ${timeLabel} ${timezoneLabel}`,
    dayOfWeek,
    timestamp,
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
