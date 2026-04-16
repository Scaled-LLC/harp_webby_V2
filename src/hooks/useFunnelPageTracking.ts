import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { trackFunnelPageView, flushPostHog } from '@/analytics/posthog'

/** Track a funnel page view on mount/path change and flush PostHog. */
export function useFunnelPageTracking(funnel: string) {
  const location = useLocation()

  useEffect(() => {
    trackFunnelPageView(funnel, location.pathname)
    flushPostHog()
  }, [funnel, location.pathname])
}
