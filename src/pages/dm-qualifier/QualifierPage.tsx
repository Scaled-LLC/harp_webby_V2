import { QualifierForm } from '@/components/forms/QualifierForm'
import { useFunnelPageTracking } from '@/hooks/useFunnelPageTracking'
import { useSanityPage } from '@/hooks/useSanityPage'

export function QualifierPage() {
  const page = useSanityPage('harpDmQualifierPage')
  useFunnelPageTracking('dm-qualifier')

  return (
    <section className='min-h-[60vh] flex items-center justify-center py-12 sm:py-20'>
      <div className='w-full max-w-md lg:max-w-lg mx-auto px-4 sm:px-6'>
        <div id='registration-form' className='relative bg-zinc-900/80 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50'>
          <div className='h-1 w-full bg-primary' />
          <div className='p-6 sm:p-8'>
            <h1 className='text-xl sm:text-2xl font-black text-white text-center leading-tight mb-2'>
              {page.headline} <span className='text-gradient'>{page.headlineHighlight}</span>
            </h1>
            <p className='text-zinc-400 text-sm text-center leading-relaxed mb-6'>{page.subtext}</p>
            <QualifierForm />
          </div>
        </div>
      </div>
    </section>
  )
}
