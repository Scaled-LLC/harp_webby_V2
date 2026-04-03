import posthog from 'posthog-js'
import { config } from '@/config'

export function initPostHog() {
  if (config.posthog.apiKey.startsWith('PLACEHOLDER')) return
  posthog.init(config.posthog.apiKey, {
    api_host: config.posthog.apiHost,
    ui_host: config.posthog.uiHost,
    person_profiles: 'always',
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: true,
  })
}

export function trackFormSubmit(formName: string, fields: Record<string, unknown>) {
  posthog.capture('form_submit', {
    form_name: formName,
    ...fields,
  })
}

export function trackPageView(path: string) {
  posthog.capture('$pageview', { $current_url: window.location.origin + path })
}
