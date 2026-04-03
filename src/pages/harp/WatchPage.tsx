import { useState, useRef, useCallback, useEffect } from 'react'
import { Link } from 'react-router'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { Modal } from '@/components/ui/Modal'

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
  const trackRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef(0)

  const total = proofImages.length

  const go = useCallback((dir: 1 | -1) => setCurrent(p => (p + dir + total) % total), [total])

  /* touch swipe */
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1)
  }

  /* keyboard nav for lightbox */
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
          ref={trackRef}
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

        {/* prev / next */}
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

      {/* dots */}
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

      {/* lightbox */}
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

/* ───────────────────────── main page ──────────────────────────────── */

export function WatchPage() {
  return (
    <>
      {/* header */}
      <header className='sticky top-0 z-40 border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-center'>
          <img src='/assets/Harp_Logo_tsp.png' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
        </div>
      </header>

      {/* hero + video */}
      <section className='relative py-12 sm:py-16 reveal'>
        <div className='section-glow w-[520px] h-[520px] -top-44 left-1/2 -translate-x-1/2' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <div className='text-center space-y-4 mb-8'>
            <h1 className='fade-in-up text-3xl sm:text-5xl font-black leading-tight'>
              The Agency Scaling System: How I Went from <span className='text-gradient'>$5K to $75K/Month</span> and How You Can Too
            </h1>
            <p className='fade-in-up delay-1 text-slate-400 italic max-w-3xl mx-auto'>
              Watch the full training below, then book your free scaling call to see how this system can work for your agency.
            </p>
          </div>

          <div className='embed-shell max-w-4xl mx-auto fade-in-up delay-2'>
            <WistiaPlayer mediaId='o4zxix04ho' />
          </div>

          <div className='text-center mt-8 reveal'>
            <Link to='/apply' className='btn-glow cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm'>
              Apply For A Free Scaling Call
              <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
            </Link>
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
            {/* CTA card */}
            <div className='c-card card-hover p-6 rounded-2xl border border-primary/30 bg-primary/5 flex flex-col items-center justify-center text-center'>
              <p className='text-white font-black text-lg mb-2'>Ready to Scale?</p>
              <p className='text-slate-400 text-sm mb-4'>Join 200+ agency owners who transformed their business.</p>
              <Link to='/apply' className='cta-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs'>
                Apply Now
                <span className='material-symbols-outlined text-[16px]'>arrow_forward</span>
              </Link>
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

      {/* final CTA */}
      <section className='py-16 reveal'>
        <div className='max-w-3xl mx-auto px-4 sm:px-6 text-center'>
          <div className='section-glow w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
          <h2 className='text-2xl sm:text-4xl font-black mb-4'>
            Ready to Scale Your Agency to <span className='text-gradient'>$30K-$50K Months</span>?
          </h2>
          <p className='text-slate-400 mb-8 max-w-xl mx-auto'>Book a free scaling call to see how the Harp Media Method can work for your agency.</p>
          <Link to='/apply' className='btn-glow cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm'>
            Apply For A Free Scaling Call
            <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
          </Link>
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
