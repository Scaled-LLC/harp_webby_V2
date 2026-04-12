import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { trackFunnelPageView } from '@/analytics/posthog'

export function SimpleHarpLayout() {
  const location = useLocation()

  useEffect(() => {
    trackFunnelPageView('site', location.pathname)
  }, [location.pathname])

  return (
    <div className='bg-[#1c1816] text-slate-100 antialiased' style={{ fontFamily: "'Inter', sans-serif" }}>
      <header className='sticky top-0 z-50 w-full border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-4xl mx-auto px-6 py-4'>
          <a href='/'>
            <img src='/assets/Harp_Logo_tsp.webp' alt='Harp Media Company' className='h-10 w-auto' style={{ filter: 'invert(1)' }} />
          </a>
        </div>
      </header>
      <Outlet />
      <footer className='border-t border-white/8 py-8 px-6'>
        <div className='max-w-4xl mx-auto flex flex-col items-center gap-4 text-center'>
          <img src='/assets/Harp_Logo_tsp.webp' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
          <div className='flex flex-wrap justify-center gap-6 text-sm text-zinc-500 font-medium'>
            <a className='hover:text-primary transition-colors' href='/terms'>
              Terms of Service
            </a>
            <a className='hover:text-primary transition-colors' href='/privacy-policy'>
              Privacy Policy
            </a>
            <a className='hover:text-primary transition-colors' href='/refund-policy'>
              Refund Policy
            </a>
            <a className='hover:text-primary transition-colors' href='/contact'>
              Contact
            </a>
          </div>
          <span className='text-sm text-zinc-600'>Harp Media Company &copy; 2026. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}
