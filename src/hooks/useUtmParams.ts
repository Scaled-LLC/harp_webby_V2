import { useMemo } from 'react'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const
const SESSION_KEY = 'harp_utms'

export interface UtmParams {
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_content: string
}

function parseUtmsFromUrl(): UtmParams {
  const params = new URLSearchParams(window.location.search)
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
  }
}

function hasAnyUtm(utms: UtmParams): boolean {
  return UTM_KEYS.some(k => !!utms[k])
}

export function useUtmParams(): UtmParams {
  return useMemo(() => {
    const fromUrl = parseUtmsFromUrl()
    if (hasAnyUtm(fromUrl)) {
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(fromUrl))
      } catch {}
      return fromUrl
    }
    try {
      const stored = sessionStorage.getItem(SESSION_KEY)
      if (stored) return JSON.parse(stored) as UtmParams
    } catch {}
    return fromUrl
  }, [])
}

export function getUtmParams(): UtmParams {
  const fromUrl = parseUtmsFromUrl()
  if (hasAnyUtm(fromUrl)) return fromUrl
  try {
    const stored = sessionStorage.getItem(SESSION_KEY)
    if (stored) return JSON.parse(stored) as UtmParams
  } catch {}
  return fromUrl
}

export function buildUtmQueryString(utms: UtmParams): string {
  const params = new URLSearchParams()
  UTM_KEYS.forEach(k => {
    if (utms[k]) params.set(k, utms[k])
  })
  const str = params.toString()
  return str ? `?${str}` : ''
}
