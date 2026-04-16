import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { UtmLink } from '@/components/ui/UtmLink'
import { config } from '@/config'
import { IClosedWidget } from '@/components/ui/IClosedWidget'
import { trackFunnelPageView, flushPostHog } from '@/analytics/posthog'
import { VslFooter } from '@/components/layout/VslFooter'
import { useSanityPage } from '@/hooks/useSanityPage'

export function ApplyPage() {
  const page = useSanityPage('harpApplyPage')
  const location = useLocation()

  useEffect(() => {
    trackFunnelPageView('vsl', location.pathname)
    flushPostHog()
  }, [location.pathname])

  return (
    <>
      <header className='sticky top-0 z-40 border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between'>
          <img src='/assets/Harp_Logo_tsp.webp' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
          <UtmLink to='/watch' className='text-sm text-zinc-400 hover:text-primary'>
            Back to training
          </UtmLink>
        </div>
      </header>

      <main className='relative py-14 reveal'>
        <div className='section-glow w-[560px] h-[560px] -top-40 left-1/2 -translate-x-1/2' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <p className='text-center text-primary italic font-semibold mb-3'>{page.qualifierText}</p>
          <h1 className='text-center text-3xl sm:text-5xl font-black leading-tight mb-4'>
            {page.headline} <span className='text-gradient'>{page.headlineHighlight}</span> {page.headlineAfter}
          </h1>
          <p className='text-center text-slate-300 max-w-2xl mx-auto mb-10'>{page.subheadline}</p>
          <section className='bg-zinc-900/90 border border-white/10 rounded-2xl overflow-hidden p-4 sm:p-0 max-w-[480px] mx-auto'>
            <IClosedWidget url={config.iclosed.harpBookingUrl} title='Harp Media Strategy Call' />
          </section>
        </div>
      </main>

      <VslFooter compact />
    </>
  )
}
