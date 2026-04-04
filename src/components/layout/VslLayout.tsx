import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'
import { trackFunnelPageView } from '@/analytics/posthog'

export function VslLayout() {
  const location = useLocation()
  useRevealOnScroll()

  useEffect(() => {
    trackFunnelPageView('vsl', location.pathname)
  }, [location.pathname])

  return (
    <div className='flex min-h-screen flex-col bg-background-dark text-slate-100 antialiased' style={{ fontFamily: "'Inter', sans-serif" }}>
      <Outlet />
    </div>
  )
}
