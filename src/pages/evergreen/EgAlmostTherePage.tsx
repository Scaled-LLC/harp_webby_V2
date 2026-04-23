import { useEffect, useMemo } from 'react'
import { useNavigate, useOutletContext } from 'react-router'
import { useFunnelPageTracking } from '@/hooks/useFunnelPageTracking'
import { buildPersistedSearch } from '@/hooks/useUtmParams'
import { UtmLink } from '@/components/ui/UtmLink'
import { useSanityPage } from '@/hooks/useSanityPage'
import { withTokens } from '@/utils/tokens'
import type { WebinarDateInfo } from '@/hooks/useWebinarDate'

const FANBASIS_EMBED_ORIGIN = 'https://scaled-srv01.vercel.app'
const FANBASIS_EMBED_PATH = '/api/fanbasis-embed/88'

export function EgAlmostTherePage() {
  const { evergreenDate } = useOutletContext<{ evergreenDate: WebinarDateInfo }>()
  const webinar = evergreenDate
  const page = useSanityPage('harpAlmostTherePage')
  const navigate = useNavigate()
  useFunnelPageTracking('evergreen')

  const tokens = { day: webinar.dayOfWeek }

  const iframeSrc = useMemo(() => `${FANBASIS_EMBED_ORIGIN}${FANBASIS_EMBED_PATH}${buildPersistedSearch()}`, [])

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.origin !== FANBASIS_EMBED_ORIGIN) return
      if (e.data?.type === 'fanbasis:success') {
        navigate(`/eg/confirmation${buildPersistedSearch()}`)
      }
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [navigate])

  return (
    <>
      <section className='relative pt-8 sm:pt-14 pb-12 sm:pb-16 overflow-hidden'>
        <div className='section-glow w-[600px] h-[600px] -top-32 -left-32' />
        <div className='section-glow w-[500px] h-[500px] -bottom-24 -right-24 opacity-[0.04]' />

        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <h1 className='fade-in-up text-center text-2xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.1] tracking-tight mb-6 sm:mb-8'>
            <span className='text-gradient'>{page.heroHeadline}</span>
          </h1>

          <div className='fade-in-up delay-1 mb-8 sm:mb-10'>
            <div className='relative bg-zinc-800/80 border border-white/10 rounded-full overflow-hidden h-10 sm:h-12 shadow-lg shadow-black/40'>
              <div aria-hidden='true' className='absolute inset-y-0 left-0 cta-btn rounded-full' style={{ width: '55%' }} />
              <div className='relative h-full'>
                <span className='absolute top-1/2 left-[27%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-white font-black italic uppercase tracking-widest text-xs sm:text-sm'>
                  {page.progressBarLabel}
                </span>
              </div>
            </div>
          </div>

          <h2 className='fade-in-up delay-2 text-center text-xl sm:text-3xl lg:text-4xl font-black uppercase leading-tight tracking-tight mb-4 sm:mb-5 max-w-4xl mx-auto'>
            <span className='text-primary'>{page.otoEyebrow}</span> <span className='text-white'>{page.otoHeadline}</span>
          </h2>

          <p className='fade-in-up delay-3 text-center font-black uppercase text-base sm:text-xl lg:text-2xl mb-6 sm:mb-8'>
            <span className='text-gradient'>{page.priceLine}</span>
          </p>

          <p className='fade-in-up delay-3 text-center text-zinc-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto'>
            <span className='underline underline-offset-4 decoration-primary/60'>{withTokens(page.subtextIntro, tokens)}</span>
            {page.subtextBody}
          </p>
        </div>
      </section>

      <section className='py-12 sm:py-16 reveal relative'>
        <div className='section-glow w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-black text-gradient text-center uppercase tracking-tight mb-10 sm:mb-12'>{page.kitHeading}</h2>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {page.kitItems.map((item, i) => (
              <div
                key={i}
                className='relative bg-zinc-950/70 border border-primary/30 rounded-2xl p-6 sm:p-7 overflow-hidden card-hover'
                style={{ boxShadow: '0 0 32px rgba(197, 160, 89, 0.06) inset' }}
              >
                <div className='flex items-start gap-3 mb-3'>
                  <span className='material-symbols-outlined text-primary text-2xl shrink-0 leading-none mt-0.5'>{item.icon}</span>
                  <h3 className='text-lg sm:text-xl font-black text-white leading-tight'>{item.title}</h3>
                </div>
                <p className='text-zinc-400 text-sm leading-relaxed'>{withTokens(item.desc, tokens)}</p>
              </div>
            ))}
          </div>

          <div
            className='relative bg-zinc-950/80 border border-primary/40 rounded-2xl p-6 sm:p-8 overflow-hidden max-w-3xl mx-auto mt-8 sm:mt-10'
            style={{ boxShadow: '0 0 40px rgba(197, 160, 89, 0.1) inset' }}
          >
            <p className='text-2xl sm:text-3xl font-black text-primary mb-2'>
              {page.priceCardTodayLabel} <span className='text-gradient'>{page.priceCardPrice}</span>
            </p>
            <p className='text-zinc-400 text-sm mb-6'>{page.priceCardExpiry}</p>

            <a
              href='#checkout'
              className='btn-glow cta-btn flex items-center justify-center font-black py-4 px-6 rounded-xl text-xs sm:text-sm uppercase tracking-wide shadow-xl shadow-primary/20 max-w-xl mx-auto text-center mb-4 leading-tight'
            >
              {page.priceCardCta}
            </a>

            <div className='text-center text-xs text-zinc-500 leading-relaxed space-y-0.5'>
              <p className='flex items-center justify-center gap-1.5'>
                <span className='material-symbols-outlined text-green-500 text-sm'>lock</span>
                {page.priceCardSecureText}
              </p>
              <p>{page.priceCardGuaranteeText}</p>
            </div>
          </div>

          <div className='max-w-md mx-auto mt-6 sm:mt-8'>
            <UtmLink
              to='/eg/confirmation'
              className='btn-glow cta-btn flex flex-col items-center justify-center font-black py-3 px-6 rounded-xl uppercase shadow-xl shadow-primary/20 w-full text-center leading-tight'
            >
              <span className='text-base sm:text-lg tracking-wide'>{page.noThanksLabel}</span>
              <span className='text-[10px] sm:text-xs tracking-wider opacity-75 font-bold mt-1'>{page.noThanksSublabel}</span>
            </UtmLink>
          </div>
        </div>
      </section>

      <section id='checkout' className='py-12 sm:py-16 reveal relative scroll-mt-24'>
        <div className='section-glow w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-6 sm:mb-8'>
            <p className='text-primary text-xs font-bold uppercase tracking-widest mb-3'>{page.checkoutEyebrow}</p>
            <h2 className='text-2xl sm:text-3xl font-black text-white'>
              {page.checkoutHeading} <span className='text-gradient'>{page.checkoutHeadingHighlight}</span>
            </h2>
            <p className='text-zinc-400 text-sm mt-2'>{page.checkoutSubtext}</p>
          </div>

          <div className='embed-shell bg-white'>
            <iframe src={iframeSrc} title='Fanbasis Checkout' style={{ width: '100%', height: '800px', border: 0, display: 'block' }} />
          </div>
        </div>
      </section>
    </>
  )
}
