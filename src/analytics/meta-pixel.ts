import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('MetaPixel')

declare global {
  interface Window {
    fbq: (...args: unknown[]) => void
    _fbq: unknown
  }
}

export function initMetaPixel() {
  if (typeof window.fbq === 'function') {
    log.debug('init_skipped', { reason: 'already loaded' })
    return
  }
  const n = (window.fbq = function (...args: unknown[]) {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args)
  } as any)
  if (!window._fbq) window._fbq = n
  n.push = n
  n.loaded = true
  n.version = '2.0'
  n.queue = [] as unknown[][]

  const t = document.createElement('script')
  t.async = true
  t.src = 'https://connect.facebook.net/en_US/fbevents.js'
  const s = document.getElementsByTagName('script')[0]
  s.parentNode?.insertBefore(t, s)

  window.fbq('init', config.metaPixel.pixelId)
  window.fbq('track', 'PageView')
  log.info('init_success', { pixelId: config.metaPixel.pixelId })
}

export function trackMetaEvent(event: string, data?: Record<string, unknown>) {
  if (window.fbq) {
    log.debug('track_event', { event, data })
    window.fbq('track', event, data)
  }
}
