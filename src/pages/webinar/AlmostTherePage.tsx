import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router'
import { useFunnelPageTracking } from '@/hooks/useFunnelPageTracking'
import { useWebinarDate } from '@/hooks/useWebinarDate'
import { useSanityPage } from '@/hooks/useSanityPage'
import { buildPersistedSearch } from '@/hooks/useUtmParams'
import { UtmLink } from '@/components/ui/UtmLink'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'

const FANBASIS_EMBED_ORIGIN = 'https://scaled-srv01.vercel.app'
const FANBASIS_EMBED_PATH = '/api/fanbasis-embed/88'

export function AlmostTherePage() {
  const webinar = useWebinarDate()
  const videos = useSanityPage('videoLibrary')
  const navigate = useNavigate()
  useFunnelPageTracking('webinar')

  // Build iframe src once per mount, carrying all persisted URL params (UTMs, fbclid, gclid, etc.)
  const iframeSrc = useMemo(() => `${FANBASIS_EMBED_ORIGIN}${FANBASIS_EMBED_PATH}${buildPersistedSearch()}`, [])

  // Listen for fanbasis:success postMessage from the iframe → redirect to /confirmation (with params preserved)
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.origin !== FANBASIS_EMBED_ORIGIN) return
      if (e.data?.type === 'fanbasis:success') {
        navigate(`/confirmation${buildPersistedSearch()}`)
      }
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [navigate])

  const kitItems = [
    {
      icon: 'quiz',
      title: 'The Agency Bottleneck Analysis',
      desc: "A 2-minute quiz that pinpoints which of the 4 agency bottlenecks is keeping you stuck — then delivers a personalized video series breaking down your exact problem, what's causing it, why everything you've tried hasn't worked, and the specific order to fix it. This is the same diagnostic framework we use with every client we take on.",
    },
    {
      icon: 'stacks',
      title: '3 Done-For-You Pitch Deck Templates',
      desc: 'The same decks our agency owners use to close $10K-$30K/month retainer clients. A quick 5-pager for intro calls, an 11-page deck for standard pitches, and a full 17-page deep dive for high-ticket closes. Just plug in your details and go.',
    },
    {
      icon: 'menu_book',
      title: 'Pre-Training Clarity',
      desc: `Show up on ${webinar.dayOfWeek} already knowing your #1 bottleneck, what to focus on, and what questions to ask. You'll get 10x more out of the live training than everyone else in the room.`,
    },
  ]

  return (
    <>
      {/* ════════════════════ HERO ════════════════════ */}
      <section className='relative pt-8 sm:pt-14 pb-12 sm:pb-16 overflow-hidden'>
        <div className='section-glow w-[600px] h-[600px] -top-32 -left-32' />
        <div className='section-glow w-[500px] h-[500px] -bottom-24 -right-24 opacity-[0.04]' />

        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          {/* Main headline */}
          <h1 className='fade-in-up text-center text-2xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.1] tracking-tight mb-6 sm:mb-8'>
            <span className='text-gradient'>One More Step Before Your Spot Is Confirmed...</span>
          </h1>

          {/* Progress bar — "Almost There" */}
          <div className='fade-in-up delay-1 mb-8 sm:mb-10'>
            <div className='relative bg-zinc-800/80 border border-white/10 rounded-full overflow-hidden h-10 sm:h-12 shadow-lg shadow-black/40'>
              <div aria-hidden='true' className='absolute inset-y-0 left-0 cta-btn rounded-full' style={{ width: '55%' }} />
              <div className='relative h-full'>
                <span className='absolute top-1/2 left-[27%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-white font-black italic uppercase tracking-widest text-xs sm:text-sm'>
                  Almost There
                </span>
              </div>
            </div>
          </div>

          {/* One-Time Offer headline */}
          <h2 className='fade-in-up delay-2 text-center text-xl sm:text-3xl lg:text-4xl font-black uppercase leading-tight tracking-tight mb-4 sm:mb-5 max-w-4xl mx-auto'>
            <span className='text-primary'>One-Time Offer:</span>{' '}
            <span className='text-white'>Get Your Personalized Agency Bottleneck Analysis + 3 Done-For-You Pitch Decks</span>
          </h2>

          {/* Price line */}
          <p className='fade-in-up delay-3 text-center font-black uppercase text-base sm:text-xl lg:text-2xl mb-6 sm:mb-8'>
            <span className='text-gradient'>(Normally $97 — Yours Today For $27)</span>
          </p>

          {/* Subtext */}
          <p className='fade-in-up delay-3 text-center text-zinc-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-10'>
            <span className='underline underline-offset-4 decoration-primary/60'>Before {webinar.dayOfWeek}</span>, you need to know exactly what's holding your agency back.
            <br className='hidden sm:block' />
            <span className='sm:hidden'> </span>
            Not a guess. Not generic advice. <span className='text-white font-bold'>YOUR</span> specific bottleneck.
          </p>

          {/* Video embed */}
          <div className='fade-in-up delay-4 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60 max-w-4xl mx-auto'>
            <WistiaPlayer mediaId={videos.harpConfirmationVideoId} name='almost-there-video' />
          </div>
        </div>
      </section>

      {/* ════════════════════ HERE'S WHAT YOU'RE GETTING (3-card grid + separate pricing card + NO THANK YOU) ════════════════════ */}
      <section className='py-12 sm:py-16 reveal relative'>
        <div className='section-glow w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-black text-gradient text-center uppercase tracking-tight mb-10 sm:mb-12'>
            Here's What You're Getting
          </h2>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {kitItems.map((item, i) => (
              <div
                key={i}
                className='relative bg-zinc-950/70 border border-primary/30 rounded-2xl p-6 sm:p-7 overflow-hidden card-hover'
                style={{ boxShadow: '0 0 32px rgba(197, 160, 89, 0.06) inset' }}
              >
                <div className='flex items-start gap-3 mb-3'>
                  <span className='material-symbols-outlined text-primary text-2xl shrink-0 leading-none mt-0.5'>{item.icon}</span>
                  <h3 className='text-lg sm:text-xl font-black text-white leading-tight'>{item.title}</h3>
                </div>
                <p className='text-zinc-400 text-sm leading-relaxed'>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Pricing / CTA card — centered below grid */}
          <div
            className='relative bg-zinc-950/80 border border-primary/40 rounded-2xl p-6 sm:p-8 overflow-hidden max-w-3xl mx-auto mt-8 sm:mt-10'
            style={{ boxShadow: '0 0 40px rgba(197, 160, 89, 0.1) inset' }}
          >
            <p className='text-2xl sm:text-3xl font-black text-primary mb-2'>
              TODAY: <span className='text-gradient'>$27</span>
            </p>
            <p className='text-zinc-400 text-sm mb-6'>This offer expires when you leave this page.</p>

            <a
              href='#checkout'
              className='btn-glow cta-btn flex items-center justify-center font-black py-4 px-6 rounded-xl text-xs sm:text-sm uppercase tracking-wide shadow-xl shadow-primary/20 max-w-xl mx-auto text-center mb-4 leading-tight'
            >
              Yes, Give Me The Bottleneck Analysis For $27
            </a>

            <div className='text-center text-xs text-zinc-500 leading-relaxed space-y-0.5'>
              <p className='flex items-center justify-center gap-1.5'>
                <span className='material-symbols-outlined text-green-500 text-sm'>lock</span>
                Secure checkout. Instant access.
              </p>
              <p>100% money-back guarantee.</p>
            </div>
          </div>

          {/* NO THANK YOU button — routes to /confirmation */}
          <div className='max-w-md mx-auto mt-6 sm:mt-8'>
            <UtmLink
              to='/confirmation'
              className='btn-glow cta-btn flex flex-col items-center justify-center font-black py-3 px-6 rounded-xl uppercase shadow-xl shadow-primary/20 w-full text-center leading-tight'
            >
              <span className='text-base sm:text-lg tracking-wide'>No Thank You</span>
              <span className='text-[10px] sm:text-xs tracking-wider opacity-75 font-bold mt-1'>Confirm My Spot Without Bottleneck Analysis</span>
            </UtmLink>
          </div>
        </div>
      </section>

      {/* ════════════════════ CHECKOUT IFRAME ════════════════════ */}
      <section id='checkout' className='py-12 sm:py-16 reveal relative scroll-mt-24'>
        <div className='section-glow w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-6 sm:mb-8'>
            <p className='text-primary text-xs font-bold uppercase tracking-widest mb-3'>Secure Checkout</p>
            <h2 className='text-2xl sm:text-3xl font-black text-white'>
              Get The <span className='text-gradient'>Agency Accelerator Prep Kit</span>
            </h2>
            <p className='text-zinc-400 text-sm mt-2'>Complete your order below — instant access after purchase.</p>
          </div>

          <div className='embed-shell bg-white'>
            <iframe src={iframeSrc} title='Fanbasis Checkout' style={{ width: '100%', height: '800px', border: 0, display: 'block' }} />
          </div>
        </div>
      </section>
    </>
  )
}
