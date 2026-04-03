import { Outlet } from 'react-router'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'

export function VslFunnelLayout() {
  useRevealOnScroll()

  return (
    <div className='flex min-h-screen flex-col bg-background-dark text-slate-100 antialiased' style={{ fontFamily: "'Inter', sans-serif" }}>
      <Outlet />
    </div>
  )
}
