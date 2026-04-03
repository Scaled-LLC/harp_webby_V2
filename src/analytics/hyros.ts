import { config } from '@/config'

export function initHyros() {
  const script = document.createElement('script')
  script.type = 'text/javascript'
  script.src = `${config.hyros.scriptUrl}?ph=${config.hyros.ph}&tag=!clicked&ref_url=${encodeURI(document.URL)}`
  document.head.appendChild(script)
}
