import { Outlet } from 'react-router'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'

export function VslFunnelLayout() {
  useRevealOnScroll()

  return (
    <div className='bg-[#1c1816] text-slate-100 antialiased' style={{ fontFamily: "'Inter', sans-serif" }}>
      <Outlet />
    </div>
  )
}
