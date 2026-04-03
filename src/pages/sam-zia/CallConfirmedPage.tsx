import { config } from '@/config'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { IClosedWidget } from '@/components/ui/IClosedWidget'

function openEmailProvider() {
  window.open('https://mail.google.com', '_blank')
}

export function SamZiaCallConfirmedPage() {
  return (
    <div className='bg-mesh min-h-screen'>
      <header className='relative z-10 sticky top-0 border-b border-white/10 bg-black/40 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between'>
          <span className='text-xl font-bold text-white tracking-wider'>LEVGEN LABS</span>
          <button
            onClick={openEmailProvider}
            className='px-4 py-2 rounded-xl font-black text-xs uppercase tracking-wider bg-[#7e1417] text-white hover:bg-[#9a1a1d] transition-colors inline-flex items-center gap-1.5'
          >
            <span className='material-symbols-outlined text-[16px]'>mail</span>
            Check Email
          </button>
        </div>
      </header>

      <main className='relative z-10'>
        <section className='py-12 sm:py-20'>
          <div className='max-w-5xl mx-auto px-4 sm:px-6'>
            <div className='max-w-3xl'>
              <div className='inline-flex items-center gap-2.5 bg-[#7e1417]/20 border border-[#7e1417]/40 px-4 py-2 rounded-full mb-6'>
                <span className='size-2 rounded-full bg-[#7e1417]' />
                <span className='text-[#e63946] text-xs font-bold uppercase tracking-widest'>Action Required</span>
              </div>
              <h1 className='text-3xl sm:text-5xl font-black leading-tight mb-5 text-white'>
                YOUR CALL IS NOT CONFIRMED: <span className='gradient-text-samzia'>Complete The Steps Below</span>
              </h1>
              <p className='text-slate-300 text-base sm:text-lg leading-relaxed'>
                Watch this short prep video so you know exactly what to expect and how to get the most from your strategy call.
              </p>
            </div>
          </div>
        </section>

        <section className='py-12 sm:py-16 bg-black/20'>
          <div className='max-w-5xl mx-auto px-4 sm:px-6'>
            <div className='text-center mb-6'>
              <p className='text-[#e63946] text-xs uppercase tracking-widest font-black mb-2'>Step 1</p>
              <h2 className='text-2xl sm:text-4xl font-black text-white'>Watch This Before Your Call</h2>
            </div>
            <div className='embed-shell'>
              <WistiaPlayer mediaId='775qx8jaus' />
            </div>
          </div>
        </section>

        <section className='py-12 sm:py-16'>
          <div className='max-w-6xl mx-auto px-4 sm:px-6'>
            <h2 className='text-3xl font-black mb-3 text-white'>Your Next Steps</h2>
            <p className='text-zinc-400 mb-8'>Follow these to lock your slot.</p>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6'>
                <span className='text-[#7e1417] text-4xl font-black opacity-30 leading-none'>02</span>
                <h3 className='font-black text-xl mb-2 mt-4 text-white'>Check Your Email</h3>
                <p className='text-zinc-300 text-sm leading-relaxed mb-5'>You'll receive your exact date, time, and meeting link. Move it to primary.</p>
                <button
                  onClick={openEmailProvider}
                  className='w-full bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl text-sm font-black uppercase tracking-wider text-white'
                >
                  Open Inbox
                </button>
              </article>
              <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6'>
                <span className='text-[#7e1417] text-4xl font-black opacity-30 leading-none'>03</span>
                <h3 className='font-black text-xl mb-2 mt-4 text-white'>Add To Calendar</h3>
                <p className='text-zinc-300 text-sm leading-relaxed mb-5'>Add your call to Google, Apple, or Outlook now.</p>
                <button className='w-full bg-[#7e1417] text-white py-3 rounded-xl text-sm font-black uppercase tracking-wider hover:bg-[#9a1a1d] transition-colors'>
                  Add Calendar
                </button>
              </article>
              <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6'>
                <span className='text-[#7e1417] text-4xl font-black opacity-30 leading-none'>04</span>
                <h3 className='font-black text-xl mb-2 mt-4 text-white'>Respond To Confirm</h3>
                <p className='text-zinc-300 text-sm leading-relaxed mb-5'>
                  A team member will text/call to confirm. You must reply or your slot can be released.
                </p>
                <p className='text-[#e63946] text-xs font-bold uppercase tracking-wider'>No response = no confirmation</p>
              </article>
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
