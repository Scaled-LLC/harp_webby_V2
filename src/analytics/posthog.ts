import type { PostHog } from 'posthog-js'
import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('PostHog')

let ph: PostHog | null = null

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
}

export function captureEvent(eventName: string, properties?: Record<string, unknown>) {
  log.info(eventName, properties)
  ph?.capture(eventName, properties)
}

export function trackFormSubmit(formName: string, fields: Record<string, unknown>) {
  log.info('form_submit', { formName, ...fields })
  ph?.capture('form_submit', {
    form_name: formName,
    ...fields,
  })
}

export function trackOptIn(funnel: string, fields: Record<string, unknown>) {
  log.info('opt_in', { funnel, ...fields })
  ph?.capture('opt_in', {
    funnel,
    ...fields,
  })
}

export function identifyUser(email: string, properties?: Record<string, unknown>) {
  log.info('identify', { email, ...properties })
  ph?.identify(email, { email, ...properties })
}

export function trackFunnelPageView(funnel: string, path: string) {
  log.info('funnel_pageview', { funnel, path })
  ph?.capture('funnel_pageview', {
    funnel,
    path,
  })
}

export function trackPageView(path: string) {
  log.info('$pageview', { path })
  ph?.capture('$pageview', { $current_url: window.location.origin + path })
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
