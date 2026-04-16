import { createLogger } from './logger'

const log = createLogger('FormSubmit')

/** Fire-and-forget POST to a Zapier webhook (no-cors). Swallows errors. */
export function sendToZapier(webhookUrl: string, payload: Record<string, unknown>): Promise<void> {
  if (!webhookUrl || webhookUrl.startsWith('PLACEHOLDER')) {
    log.debug('zapier_skipped', { reason: 'no webhook url' })
    return Promise.resolve()
  }

  log.info('zapier_send', { url: webhookUrl })
  return fetch(webhookUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
    .then(() => {
      log.info('zapier_sent')
    })
    .catch(err => {
      log.error('zapier_error', { error: String(err) })
    })
}
