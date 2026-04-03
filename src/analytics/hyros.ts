import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('Hyros')

export function initHyros() {
  const script = document.createElement('script')
  script.type = 'text/javascript'
  script.src = `${config.hyros.scriptUrl}?ph=${config.hyros.ph}&tag=!clicked&ref_url=${encodeURI(document.URL)}`
  script.onload = () => log.info('init_success')
  script.onerror = () => log.error('init_failed', { src: script.src })
  document.head.appendChild(script)
}
