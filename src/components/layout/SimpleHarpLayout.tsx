import { Outlet } from 'react-router'
import { UtmLink } from '@/components/ui/UtmLink'

export function SimpleHarpLayout() {
  return (
    <div className='bg-[#1c1816] text-slate-100 antialiased' style={{ fontFamily: "'Inter', sans-serif" }}>
      <header className='sticky top-0 z-50 w-full border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-4xl mx-auto px-6 py-4'>
          <UtmLink to='/'>
            <img src='/assets/Harp_Logo_tsp.webp' alt='Harp Media Company' className='h-10 w-auto' style={{ filter: 'invert(1)' }} />
          </UtmLink>
        </div>
      </header>
      <Outlet />
      <footer className='border-t border-white/8 py-8 px-6'>
        <div className='max-w-4xl mx-auto flex flex-col items-center gap-4 text-center'>
          <img src='/assets/Harp_Logo_tsp.webp' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
          <div className='flex flex-wrap justify-center gap-6 text-sm text-zinc-500 font-medium'>
            <UtmLink className='hover:text-primary transition-colors' to='/terms'>
              Terms of Service
            </UtmLink>
            <UtmLink className='hover:text-primary transition-colors' to='/privacy-policy'>
              Privacy Policy
            </UtmLink>
            <UtmLink className='hover:text-primary transition-colors' to='/refund-policy'>
              Refund Policy
            </UtmLink>
            <UtmLink className='hover:text-primary transition-colors' to='/contact'>
              Contact
            </UtmLink>
          </div>
          <span className='text-sm text-zinc-600'>Harp Media Company &copy; 2026. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}
