import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { fetchAllContent } from '@/sanity/prefetch'
import { initPostHog } from '@/analytics/posthog'
import { initMetaPixel } from '@/analytics/meta-pixel'
import { initHyros } from '@/analytics/hyros'
import { App } from './App'
import './styles/global.css'

async function boot() {
  // Prefetch CMS content before React renders
  await fetchAllContent()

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
