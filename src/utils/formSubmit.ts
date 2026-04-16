import { createLogger } from './logger'

const log = createLogger('FormSubmit')

/** Fire-and-forget POST to a Zapier webhook (no-cors). Swallows errors. */
export function sendToZapier(webhookUrl: string, payload: Record<string, unknown>): Promise<void> {
  if (!webhookUrl || webhookUrl.startsWith('PLACEHOLDER')) {
    log.warn('zapier_skipped', { reason: 'no webhook url', receivedUrl: webhookUrl || '(empty)' })
    return Promise.resolve()
  }

  const body = JSON.stringify(payload)
  log.debug('zapier_request', { url: webhookUrl, payloadKeys: Object.keys(payload), bodyLength: body.length })
  log.debug('zapier_payload', payload)

  const t0 = performance.now()
  return fetch(webhookUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body,
  })
    .then(res => {
      const ms = Math.round(performance.now() - t0)
      log.debug('zapier_response', { type: res.type, status: res.status, ok: res.ok, ms })
      if (res.type === 'opaque') {
        log.info('zapier_sent_opaque', { ms, note: 'no-cors response — status hidden by browser. Check Zapier task history to confirm receipt.' })
      } else {
        log.info('zapier_sent', { status: res.status, ms })
      }
    })
    .catch(err => {
      const ms = Math.round(performance.now() - t0)
      log.error('zapier_error', { error: String(err), stack: (err as Error)?.stack, ms, url: webhookUrl })
    })
}
