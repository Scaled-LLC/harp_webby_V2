import posthog from 'posthog-js'
import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('PostHog')

const PH_STYLE = 'background: #6c47ff; color: #fff; padding: 2px 8px; border-radius: 4px; font-weight: bold;'

function phLog(event: string, data: Record<string, unknown>) {
  console.log(`%c[PostHog] ${event}`, PH_STYLE, data)
}

export function initPostHog() {
  if (config.posthog.apiKey.startsWith('PLACEHOLDER')) {
    log.warn('init_skipped', { reason: 'placeholder config' })
    return
  }
  posthog.init(config.posthog.apiKey, {
    api_host: config.posthog.apiHost,
    ui_host: config.posthog.uiHost,
    person_profiles: 'always',
    capture_pageview: 'history_change',
    capture_pageleave: true,
    autocapture: true,
  })
  log.info('init_success')
}

export function trackFormSubmit(formName: string, fields: Record<string, unknown>) {
  phLog('form_submit', { formName, ...fields })
  posthog.capture('form_submit', {
    form_name: formName,
    ...fields,
  })
}

export function trackOptIn(funnel: string, fields: Record<string, unknown>) {
  phLog('opt_in', { funnel, ...fields })
  posthog.capture('opt_in', {
    funnel,
    ...fields,
  })
}

export function identifyUser(email: string, properties?: Record<string, unknown>) {
  phLog('identify', { email, ...properties })
  posthog.identify(email, properties)
}

export function trackFunnelPageView(funnel: string, path: string) {
  phLog('funnel_pageview', { funnel, path })
  posthog.capture('funnel_pageview', {
    funnel,
    path,
  })
}

export function trackPageView(path: string) {
  phLog('$pageview', { path })
  posthog.capture('$pageview', { $current_url: window.location.origin + path })
}
