import type { PostHog } from 'posthog-js'
import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('PostHog')

let ph: PostHog | null = null
const pendingEvents: Array<{ name: string; properties?: Record<string, unknown> }> = []
const IDENTITY_KEY = 'harp_identity'

function capture(eventName: string, properties?: Record<string, unknown>) {
  if (ph) {
    ph.capture(eventName, properties)
  } else {
    pendingEvents.push({ name: eventName, properties })
  }
}

export async function initPostHog() {
  if (config.posthog.apiKey.startsWith('PLACEHOLDER')) {
    log.warn('init_skipped', { reason: 'placeholder config' })
    return
  }
  const { default: posthog } = await import('posthog-js')
  posthog.init(config.posthog.apiKey, {
    api_host: config.posthog.apiHost,
    ui_host: config.posthog.uiHost,
    person_profiles: 'always',
    capture_pageview: 'history_change',
    capture_pageleave: true,
    autocapture: true,
  })
  ph = posthog
  log.info('init_success')

  // Replay any events that fired before PostHog was ready
  while (pendingEvents.length) {
    const evt = pendingEvents.shift()!
    ph.capture(evt.name, evt.properties)
  }

  reidentifyFromCache()
}

export function captureEvent(eventName: string, properties?: Record<string, unknown>) {
  log.info(eventName, properties)
  capture(eventName, properties)
}

export function trackFormSubmit(formName: string, fields: Record<string, unknown>) {
  log.info('form_submit', { formName, ...fields })
  capture('form_submit', {
    form_name: formName,
    ...fields,
  })
}

export function trackOptIn(funnel: string, fields: Record<string, unknown>) {
  log.info('opt_in', { funnel, ...fields })
  capture('opt_in', {
    funnel,
    ...fields,
  })
}

export function identifyUser(email: string, properties?: Record<string, unknown>) {
  log.info('identify', { email, ...properties })
  ph?.identify(email, { email, ...properties })

  try {
    localStorage.setItem(IDENTITY_KEY, JSON.stringify({ email, ...properties }))
  } catch {}
}

function reidentifyFromCache() {
  try {
    const raw = localStorage.getItem(IDENTITY_KEY)
    if (!raw) return
    const { email, ...properties } = JSON.parse(raw)
    if (email) {
      log.info('reidentify_from_cache', { email })
      ph?.identify(email, { email, ...properties })
    }
  } catch {}
}

export function trackFunnelPageView(funnel: string, path: string) {
  log.info('funnel_pageview', { funnel, path })
  capture('funnel_pageview', {
    funnel,
    path,
  })
}

export function trackPageView(path: string) {
  log.info('$pageview', { path })
  capture('$pageview', { $current_url: window.location.origin + path })
}

/** Flush the PostHog event queue. Call before hard redirects (window.location.href) to avoid event loss. */
export function flushPostHog(): Promise<void> {
  if (!ph) return Promise.resolve()
  return new Promise(resolve => {
    try {
      // posthog-js exposes an internal flush — use it if available
      const flush = (ph as any)._requestQueue?.flush ?? (ph as any).flush
      if (typeof flush === 'function') {
        flush.call((ph as any)._requestQueue ?? ph)
      }
    } catch {}
    // Allow time for the network request to complete
    setTimeout(resolve, 600)
  })
}
