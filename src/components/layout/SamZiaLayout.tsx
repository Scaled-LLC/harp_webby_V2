import { Outlet } from 'react-router'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'

export function SamZiaLayout() {
  useRevealOnScroll()

  return (
    <div className='bg-[#120808] text-slate-100 antialiased' style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <Outlet />
    </div>
  )
}
