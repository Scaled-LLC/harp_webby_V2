import posthog from 'posthog-js'
import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('PostHog')

export function initPostHog() {
  if (config.posthog.apiKey.startsWith('PLACEHOLDER')) {
    log.warn('init_skipped', { reason: 'placeholder config' })
    return
  }
  posthog.init(config.posthog.apiKey, {
    api_host: config.posthog.apiHost,
    ui_host: config.posthog.uiHost,
    person_profiles: 'always',
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: true,
  })
  log.info('init_success')
}

export function trackFormSubmit(formName: string, fields: Record<string, unknown>) {
  log.debug('track_form_submit', { formName })
  posthog.capture('form_submit', {
    form_name: formName,
    ...fields,
  })
}

export function trackPageView(path: string) {
  log.debug('track_page_view', { path })
  posthog.capture('$pageview', { $current_url: window.location.origin + path })
}
