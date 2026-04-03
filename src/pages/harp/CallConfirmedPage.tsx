import { useState, useRef, useCallback, useEffect } from 'react'
import { Link } from 'react-router'
import { config } from '@/config'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { IClosedWidget } from '@/components/ui/IClosedWidget'

/* ───────────────────────── helpers ─────────────────────────────────── */

function openEmailProvider() {
  window.open('https://mail.google.com', '_blank', 'noopener')
}

function openCalendarLink() {
  window.open('https://calendar.google.com', '_blank', 'noopener')
}

/* ───────────────────────── testimonial data ───────────────────────── */

const textTestimonials = [
  {
    name: 'Isaiah',
    result: '$32K month',
    quote:
      'Before joining I was stuck at $8K/month doing everything myself. Within 60 days I hit my first $32K month and finally have systems that run without me.',
  },
  {
    name: 'Ben',
    result: '$41K month',
    quote: 'I went from burning out at $12K/month to consistently hitting $40K+. The offer positioning alone was worth 10x the investment.',
  },
  {
    name: 'Michael',
    result: '$28K month',
    quote: 'Went from $6K months to $28K in under 90 days. The scaling system gave me clarity on exactly what to focus on and what to cut.',
  },
  {
    name: 'Luke',
    result: '$50K month',
    quote: 'Hit $50K last month for the first time ever. The fulfillment systems alone saved me 20+ hours a week so I could focus on growth.',
  },
  {
    name: 'Jake',
    result: '$37K month',
    quote: 'I was skeptical but the results speak for themselves. $37K month with better margins than when I was doing $15K. Game changer.',
  },
]

const videoTestimonialIds = ['07glrx95lp', 'uflp867pdl', 'i7dwts84ut']

const proofImages = Array.from({ length: 10 }, (_, i) => `/assets/t${i + 1}.png`)

/* ───────────────────────── proof carousel ──────────────────────────── */

function ProofCarousel() {
  const [current, setCurrent] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const touchStart = useRef(0)

  const total = proofImages.length

  const go = useCallback((dir: 1 | -1) => setCurrent(p => (p + dir + total) % total), [total])

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1)
  }

  useEffect(() => {
    if (lightbox === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setLightbox(p => ((p ?? 0) + 1) % total)
      if (e.key === 'ArrowLeft') setLightbox(p => ((p ?? 0) - 1 + total) % total)
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, total])

  return (
    <>
      <div className='relative overflow-hidden rounded-2xl'>
        <div
          className='flex transition-transform duration-500 ease-out'
          style={{ transform: `translateX(-${current * 100}%)` }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {proofImages.map((src, i) => (
            <button key={src} type='button' onClick={() => setLightbox(i)} className='w-full flex-shrink-0 cursor-zoom-in'>
              <img src={src} alt={`Client result screenshot ${i + 1}`} className='w-full rounded-xl border border-white/10' loading='lazy' />
            </button>
          ))}
        </div>

        <button
          type='button'
          onClick={() => go(-1)}
          className='absolute left-2 top-1/2 -translate-y-1/2 size-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-black/80 transition'
          aria-label='Previous'
        >
          <span className='material-symbols-outlined text-[20px]'>chevron_left</span>
        </button>
        <button
          type='button'
          onClick={() => go(1)}
          className='absolute right-2 top-1/2 -translate-y-1/2 size-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-black/80 transition'
          aria-label='Next'
        >
          <span className='material-symbols-outlined text-[20px]'>chevron_right</span>
        </button>
      </div>

      <div className='flex items-center justify-center gap-2 mt-4'>
        {proofImages.map((_, i) => (
          <button
            key={i}
            type='button'
            onClick={() => setCurrent(i)}
            className={`size-2.5 rounded-full transition-colors ${i === current ? 'bg-primary' : 'bg-zinc-600 hover:bg-zinc-500'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {lightbox !== null && (
        <div className='fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4' onClick={() => setLightbox(null)}>
          <button type='button' onClick={() => setLightbox(null)} className='absolute top-4 right-4 text-white/70 hover:text-white' aria-label='Close'>
            <span className='material-symbols-outlined text-[32px]'>close</span>
          </button>
          <button
            type='button'
            onClick={e => {
              e.stopPropagation()
              setLightbox(p => ((p ?? 0) - 1 + total) % total)
            }}
            className='absolute left-4 top-1/2 -translate-y-1/2 size-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition'
            aria-label='Previous'
          >
            <span className='material-symbols-outlined'>chevron_left</span>
          </button>
          <img
            src={proofImages[lightbox]}
            alt={`Client result ${lightbox + 1}`}
            className='max-w-full max-h-[85vh] rounded-xl'
            onClick={e => e.stopPropagation()}
          />
          <button
            type='button'
            onClick={e => {
              e.stopPropagation()
              setLightbox(p => ((p ?? 0) + 1) % total)
            }}
            className='absolute right-4 top-1/2 -translate-y-1/2 size-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition'
            aria-label='Next'
          >
            <span className='material-symbols-outlined'>chevron_right</span>
          </button>
          <p className='absolute bottom-4 text-zinc-400 text-sm'>
            {lightbox + 1} / {total}
          </p>
        </div>
      )}
    </>
  )
}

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
      <section className='py-14 reveal'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-3xl font-black text-center mb-10'>What Agency Owners Are Saying</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {textTestimonials.map(t => (
              <div key={t.name} className='c-card card-hover p-6 rounded-2xl border border-white/10 bg-zinc-900/60'>
                <p className='text-primary text-sm font-bold mb-2'>{t.result}</p>
                <p className='text-slate-300 text-sm leading-relaxed mb-4'>"{t.quote}"</p>
                <p className='text-white font-semibold text-sm'>- {t.name}</p>
              </div>
            ))}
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
          </div>
        </div>
      </section>

      {/* video testimonials */}
      <section className='py-14 reveal'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-3xl font-black text-center mb-10'>Hear Directly from Our Members</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {videoTestimonialIds.map(id => (
              <div key={id} className='embed-shell rounded-2xl overflow-hidden border border-white/10'>
                <WistiaPlayer mediaId={id} />
              </div>
            ))}
          </div>
        </div>
      </section>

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

      {/* footer */}
      <footer className='py-12 px-4 sm:px-6 reveal'>
        <div className='max-w-5xl mx-auto text-center space-y-5'>
          <img src='/assets/Harp_Logo_tsp.png' alt='Harp Media Company' className='h-9 w-auto mx-auto' style={{ filter: 'invert(1)' }} />
          <p className='legal-copy'>
            *Individual results vary. The testimonials and results shared on this page are case studies and do not guarantee similar outcomes. We do not make
            any financial claims or guarantees of any kind. This training is for educational purposes only. This site is not affiliated with Meta, Facebook, or
            Instagram in any way.
          </p>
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
