import { useMemo } from 'react'
import type { WebinarDateInfo } from './useWebinarDate'

const IANA_EASTERN = 'America/New_York'
const EVERGREEN_HOUR = 19 // 7 PM
const EVERGREEN_MINUTE = 0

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

/**
 * Compute the next occurrence of 7:00 PM Eastern Time.
 * If it's before 7PM ET today → today at 7PM ET.
 * If it's after 7PM ET today → tomorrow at 7PM ET.
 */
function computeNextEvergreenDate(): string {
  const now = new Date()
  // Get current date in Eastern time
  const eastern = new Intl.DateTimeFormat('en-CA', {
    timeZone: IANA_EASTERN,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now) // "2026-04-23"

  // Get current hour in Eastern time
  const hourParts = new Intl.DateTimeFormat('en-US', {
    timeZone: IANA_EASTERN,
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(now)
  const currentHour = Number(hourParts.find(p => p.type === 'hour')?.value ?? '0')
  const currentMinute = Number(hourParts.find(p => p.type === 'minute')?.value ?? '0')

  const isPast = currentHour > EVERGREEN_HOUR || (currentHour === EVERGREEN_HOUR && currentMinute >= EVERGREEN_MINUTE)

  if (isPast) {
    // Use tomorrow
    const tomorrow = new Date(now.getTime() + 86_400_000)
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: IANA_EASTERN,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(tomorrow)
  }

  return eastern
}

function buildEvergreenDate(): WebinarDateInfo {
  const dateStr = computeNextEvergreenDate()
  const timeStr = '7:00 PM'
  const iana = IANA_EASTERN

  const timestamp = zonedWallClockToTimestamp(dateStr, EVERGREEN_HOUR, EVERGREEN_MINUTE, iana)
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

  const timeLabel = timeStr
  const tzParts = new Intl.DateTimeFormat('en-US', { timeZone: iana, timeZoneName: 'short' }).formatToParts(date)
  const timezoneLabel = tzParts.find(p => p.type === 'timeZoneName')?.value ?? 'EST'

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
 * Hook: computes the next 7 PM ET occurrence and returns WebinarDateInfo.
 */
export function useEvergreenDate(): WebinarDateInfo {
  return useMemo(() => buildEvergreenDate(), [])
}

/**
 * Non-hook version for use outside React components.
 */
export function getEvergreenDate(): WebinarDateInfo {
  return buildEvergreenDate()
}
