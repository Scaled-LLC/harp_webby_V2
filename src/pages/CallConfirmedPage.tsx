import { config } from '@/config'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { IClosedWidget } from '@/components/ui/IClosedWidget'
import { ProofCarousel } from '@/components/ui/ProofCarousel'
import { TestimonialGrid } from '@/components/ui/TestimonialGrid'
import { VideoTestimonialGrid } from '@/components/ui/VideoTestimonialGrid'
import { VslFooter } from '@/components/layout/VslFooter'
import { openEmailProvider, openCalendarLink } from '@/utils/window'

/* ───────────────────────── next-step cards ─────────────────────────── */

const nextSteps = [
  {
    step: '02',
    icon: 'mail',
    title: 'Check Your Email',
    description: 'We sent you an email with your call details and preparation materials. Check your inbox (and spam) now.',
    actionLabel: 'Open Email',
    action: openEmailProvider,
  },
  {
    step: '03',
    icon: 'calendar_add_on',
    title: 'Add to Calendar',
    description: "Add the call to your calendar so you don't miss it. Set a reminder 15 minutes before.",
    actionLabel: 'Add to Calendar',
    action: openCalendarLink,
  },
  {
    step: '04',
    icon: 'reply',
    title: 'Respond to Confirm',
    description: 'Reply to our confirmation email with "CONFIRMED" so we know you\'re serious and can prepare for your call.',
    actionLabel: 'Open Email',
    action: openEmailProvider,
  },
]

/* ───────────────────────── main page ──────────────────────────────── */

export function CallConfirmedPage() {
  return (
    <>
      {/* header */}
      <header className='sticky top-0 z-40 border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between'>
          <img src='/assets/Harp_Logo_tsp.png' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
          <div className='flex items-center gap-3'>
            <button
              type='button'
              onClick={openCalendarLink}
              className='hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-white hover:bg-white/10 transition'
            >
              <span className='material-symbols-outlined text-[18px]'>calendar_add_on</span>
              Add to Calendar
            </button>
            <button type='button' onClick={openEmailProvider} className='cta-btn inline-flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm'>
              <span className='material-symbols-outlined text-[18px]'>mail</span>
              Check Email
            </button>
          </div>
        </div>
      </header>

      {/* hero */}
      <section className='relative py-14 sm:py-20 overflow-hidden reveal'>
        <div className='absolute inset-0 bg-cover bg-center opacity-15' style={{ backgroundImage: 'url(/assets/thankyoupage_bg.png)' }} />
        <div className='absolute inset-0 bg-gradient-to-b from-[#1c1816]/60 via-[#1c1816]/80 to-[#1c1816]' />
        <div className='relative max-w-5xl mx-auto px-4 sm:px-6 text-center'>
          <p className='fade-in-up inline-flex items-center gap-2 bg-red-500/10 border border-red-500/25 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-red-400 mb-5'>
            <span className='size-2 rounded-full bg-red-400 animate-pulse' />
            Action Required
          </p>
          <h1 className='fade-in-up delay-1 text-3xl sm:text-5xl font-black leading-tight mb-4'>
            YOUR CALL IS NOT CONFIRMED: <span className='text-gradient'>Complete The Steps Below To Lock In Your Time</span>
          </h1>
          <p className='fade-in-up delay-2 text-slate-300 max-w-3xl mx-auto'>
            Your spot is reserved but NOT confirmed. Complete the steps below to make sure your call happens and we can prepare properly.
          </p>
        </div>
      </section>

      {/* step 1: pre-call video */}
      <section className='py-14 reveal'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-8'>
            <span className='inline-flex items-center justify-center size-10 rounded-full bg-primary/10 border border-primary/25 text-primary font-black text-sm mb-3'>
              01
            </span>
            <h2 className='text-2xl sm:text-3xl font-black'>Watch This Before Your Call</h2>
            <p className='text-slate-400 mt-2'>This short video will help you get the most out of your strategy call.</p>
          </div>
          <div className='embed-shell rounded-2xl overflow-hidden border border-white/10'>
            <WistiaPlayer mediaId='y698bt6lcl' />
          </div>
        </div>
      </section>

      {/* next steps cards */}
      <section className='py-14 reveal'>
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-3xl font-black text-center mb-10'>Your Next Steps</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
            {nextSteps.map(step => (
              <div key={step.step} className='c-card card-hover p-6 rounded-2xl border border-white/10 bg-zinc-900/60 flex flex-col'>
                <span className='inline-flex items-center justify-center size-10 rounded-full bg-primary/10 border border-primary/25 text-primary font-black text-sm mb-4'>
                  {step.step}
                </span>
                <div className='flex items-center gap-2 mb-2'>
                  <span className='material-symbols-outlined text-primary text-[22px]'>{step.icon}</span>
                  <h3 className='text-white font-bold'>{step.title}</h3>
                </div>
                <p className='text-slate-400 text-sm leading-relaxed mb-5 flex-1'>{step.description}</p>
                <button
                  type='button'
                  onClick={step.action}
                  className='w-full py-2.5 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 transition flex items-center justify-center gap-2'
                >
                  {step.actionLabel}
                  <span className='material-symbols-outlined text-[16px]'>open_in_new</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* text testimonials */}
      <TestimonialGrid
        ctaCard={
          <div className='c-card card-hover p-6 rounded-2xl border border-primary/30 bg-primary/5 flex flex-col items-center justify-center text-center'>
            <p className='text-white font-black text-lg mb-2'>Your Story Is Next</p>
            <p className='text-slate-400 text-sm mb-4'>Join 200+ agency owners who transformed their business with the Harp Media Method.</p>
            <button
              type='button'
              onClick={openEmailProvider}
              className='cta-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs'
            >
              Confirm Your Call
              <span className='material-symbols-outlined text-[16px]'>arrow_forward</span>
            </button>
          </div>
        }
      />

      {/* video testimonials */}
      <VideoTestimonialGrid />

      {/* proof carousel */}
      <section className='py-14 reveal'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-3xl font-black text-center mb-10'>Real Results from Real Clients</h2>
          <ProofCarousel />
        </div>
      </section>

      {/* iClosed embed for call details */}
      <section className='py-14 reveal'>
        <div className='max-w-[480px] mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl font-black text-center mb-2'>Your Call Details</h2>
          <p className='text-slate-400 text-sm text-center mb-8'>Need to reschedule? Use the widget below.</p>
          <div className='bg-zinc-900/90 border border-white/10 rounded-2xl overflow-hidden p-4 sm:p-0'>
            <IClosedWidget url={config.iclosed.harpBookingUrl} title='Harp Media Strategy Call' />
          </div>
        </div>
      </section>

      <VslFooter />
    </>
  )
}
