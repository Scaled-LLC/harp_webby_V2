import { useMemo } from 'react'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const
const SESSION_KEY = 'harp_search_params'

export interface UtmParams {
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_content: string
}

/** Merge current URL search params with stored params and persist the result. */
function getMergedParams(): URLSearchParams {
  const current = new URLSearchParams(window.location.search)
  try {
    const stored = sessionStorage.getItem(SESSION_KEY)
    if (stored) {
      const base = new URLSearchParams(stored)
      // Carry forward stored params that aren't in the current URL
      base.forEach((val, key) => {
        if (!current.has(key)) current.set(key, val)
      })
    }
    if (current.size > 0) {
      sessionStorage.setItem(SESSION_KEY, current.toString())
    }
  } catch {}
  return current
}

/** React hook — returns UTM-specific params (for analytics payloads). */
export function useUtmParams(): UtmParams {
  return useMemo(() => {
    const params = getMergedParams()
    return {
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
    }
  }, [])
}

/** Non-hook — returns UTM-specific params (for analytics payloads). */
export function getUtmParams(): UtmParams {
  const params = getMergedParams()
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
  }
}

/** Build a query string with only UTM params (for analytics/webhook payloads). */
export function buildUtmQueryString(utms: UtmParams): string {
  const params = new URLSearchParams()
  UTM_KEYS.forEach(k => {
    if (utms[k]) params.set(k, utms[k])
  })
  const str = params.toString()
  return str ? `?${str}` : ''
}

/** Build a query string with ALL persisted search params (for navigation). */
export function buildPersistedSearch(): string {
  const params = getMergedParams()
  const str = params.toString()
  return str ? `?${str}` : ''
}
