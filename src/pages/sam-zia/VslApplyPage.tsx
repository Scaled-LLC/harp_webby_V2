import { config } from '@/config'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { IClosedWidget } from '@/components/ui/IClosedWidget'

export function SamZiaVslApplyPage() {
  return (
    <div className='bg-mesh min-h-screen'>
      <header className='relative z-10 border-b border-white/10 bg-black/40 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center'>
          <span className='text-xl font-bold text-white tracking-wider'>LEVGEN LABS</span>
        </div>
      </header>

      <main className='relative z-10'>
        <section className='py-12 sm:py-16'>
          <div className='max-w-4xl mx-auto px-4 sm:px-6'>
            <h1 className='text-2xl sm:text-4xl font-black text-center mb-6 text-white'>
              Watch This Training, Then <span className='gradient-text-samzia'>Book Your Call</span>
            </h1>
            <div className='embed-shell mb-8'>
              <WistiaPlayer mediaId='x8qmfp1o6b' />
            </div>
          </div>
        </section>

        <section className='py-12 sm:py-16 bg-black/20'>
          <div className='max-w-[480px] mx-auto px-4 sm:px-6'>
            <h2 className='text-2xl font-black text-center mb-6 text-white'>Book Your Strategy Call</h2>
            <div className='bg-zinc-900/90 border border-white/10 rounded-2xl overflow-hidden p-4 sm:p-0'>
              <IClosedWidget url={config.iclosed.samZiaBookingUrl} title='Strategy Call' />
            </div>
          </div>
        </section>
      </main>

      <footer className='relative z-10 py-12 px-4 sm:px-6 border-t border-white/8'>
        <div className='max-w-5xl mx-auto text-center space-y-5'>
          <span className='text-lg font-bold text-white tracking-wider'>LEVGEN LABS</span>
          <p className='text-zinc-600 text-xs'>*Individual results vary. For educational purposes only.</p>
          <p className='text-zinc-500 text-sm'>&copy; 2026 All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
