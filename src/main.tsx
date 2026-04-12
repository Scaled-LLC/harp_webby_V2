import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { fetchAllContent, prefetchReady } from '@/sanity/prefetch'
import { initPostHog } from '@/analytics/posthog'
import { initMetaPixel } from '@/analytics/meta-pixel'
import { initHyros } from '@/analytics/hyros'
import { createLogger } from '@/utils/logger'
import { App } from './App'
import './styles/global.css'

const log = createLogger('Boot')

async function boot() {
  const bootStart = performance.now()
  console.log('[Harp Webby] boot_start')
  log.info('boot_start')

  // Start prefetch — don't block forever if Sanity is slow
  fetchAllContent()
  await Promise.race([prefetchReady, new Promise(resolve => setTimeout(resolve, 800))])
  log.info('prefetch_ready', { elapsed: Math.round(performance.now() - bootStart) })

  // Defer all analytics initialization — don't block rendering
  const deferAnalytics = async () => {
    await initPostHog()
    log.info('posthog_initialized')
    initMetaPixel()
    initHyros()
    log.info('deferred_analytics_initialized')
  }
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => deferAnalytics(), { timeout: 3000 })
  } else {
    setTimeout(() => deferAnalytics(), 2000)
  }

  // Mount React
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  console.log('[Harp Webby] app_mounted')
  log.info('app_mounted', { totalBootTime: Math.round(performance.now() - bootStart) })
}

boot()
