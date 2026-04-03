import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { fetchAllContent, prefetchReady } from '@/sanity/prefetch'
import { initPostHog } from '@/analytics/posthog'
import { initMetaPixel } from '@/analytics/meta-pixel'
import { initHyros } from '@/analytics/hyros'
import { App } from './App'
import './styles/global.css'

async function boot() {
  // Start prefetch — don't block forever if Sanity is slow
  fetchAllContent()
  await Promise.race([prefetchReady, new Promise(resolve => setTimeout(resolve, 800))])

  // Initialize analytics
  initPostHog()
  initMetaPixel()
  initHyros()

  // Mount React
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

boot()
