import { config } from '@/config'
import { IClosedWidget } from '@/components/ui/IClosedWidget'

export function ApplyPage() {
  return (
    <>
      <header className='sticky top-0 z-40 border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between'>
          <img src='/assets/Harp_Logo_tsp.png' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
          <a href='/watch' className='text-sm text-zinc-400 hover:text-primary'>
            Back to training
          </a>
        </div>
      </header>

      <main className='relative py-14 reveal'>
        <div className='section-glow w-[560px] h-[560px] -top-40 left-1/2 -translate-x-1/2' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <p className='text-center text-primary italic font-semibold mb-3'>*Only for agency owners serious about scaling to $30K-$50K months*</p>
          <h1 className='text-center text-3xl sm:text-5xl font-black leading-tight mb-4'>
            Apply to Join <span className='text-gradient'>The Harp Media Method</span> Below
          </h1>
          <p className='text-center text-slate-300 max-w-2xl mx-auto mb-10'>
            For agency owners ready to go from operator to CEO. Fill out the application and book your free scaling call.
          </p>
          <section className='bg-zinc-900/90 border border-white/10 rounded-2xl overflow-hidden p-4 sm:p-0 max-w-[480px] mx-auto'>
            <IClosedWidget url={config.iclosed.harpBookingUrl} title='Harp Media Strategy Call' />
          </section>
        </div>
      </main>

      <footer className='py-12 px-4 sm:px-6 reveal'>
        <div className='max-w-5xl mx-auto text-center space-y-5'>
          <img src='/assets/Harp_Logo_tsp.png' alt='Harp Media Company' className='h-9 w-auto mx-auto' style={{ filter: 'invert(1)' }} />
          <p className='legal-copy'>*Individual results vary. This training is for educational purposes only. Not affiliated with Meta.</p>
          <p className='text-zinc-500 text-sm'>&copy; 2026 Harp Media Company. All rights reserved.</p>
          <div className='flex items-center justify-center gap-6 text-sm text-zinc-500'>
            <a href='/terms' className='hover:text-primary'>
              Terms of Service
            </a>
            <a href='/contact' className='hover:text-primary'>
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
