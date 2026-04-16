import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { QualifierForm } from '@/components/forms/QualifierForm'
import { trackFunnelPageView, flushPostHog } from '@/analytics/posthog'

export function QualifierPage() {
  const location = useLocation()

  useEffect(() => {
    trackFunnelPageView('dm', location.pathname)
    flushPostHog()
  }, [location.pathname])

  return (
    <section className='min-h-[60vh] flex items-center justify-center py-12 sm:py-20'>
      <div className='w-full max-w-md lg:max-w-lg mx-auto px-4 sm:px-6'>
        <div id='registration-form' className='relative bg-zinc-900/80 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50'>
          <div className='h-1 w-full bg-primary' />
          <div className='p-6 sm:p-8'>
            <h1 className='text-xl sm:text-2xl font-black text-white text-center leading-tight mb-2'>
              The Exact System Agency Owners Are Using to Scale to <span className='text-gradient'>30K+ Months</span> in 2025
            </h1>
            <p className='text-zinc-400 text-sm text-center leading-relaxed mb-6'>
              For agency owners ready to go from operator to CEO. Fill in the questions below then click the button to DM me "clients" to claim the system.
            </p>
            <QualifierForm />
          </div>
        </div>
      </div>
    </section>
  )
}
