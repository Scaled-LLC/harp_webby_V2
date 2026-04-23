import { lazy, Suspense } from 'react'
import { useOutletContext } from 'react-router'
import { useFunnelPageTracking } from '@/hooks/useFunnelPageTracking'
import { config } from '@/config'
import { OptInForm } from '@/components/forms/OptInForm'
import { CountdownTimer } from '@/components/ui/CountdownTimer'
import { CtaButton } from '@/components/ui/CtaButton'
import { useSanityPage } from '@/hooks/useSanityPage'
import { PuzzleIcon, DollarCircleIcon, ChartIcon, PeopleIcon, SlidersIcon, ClockIcon } from '@/components/icons/BenefitIcons'
import { withTokens } from '@/utils/tokens'
import type { WebinarDateInfo } from '@/hooks/useWebinarDate'

const LiquidGlassProofGallery = lazy(() => import('@/components/ui/LiquidGlassProofGallery').then(m => ({ default: m.LiquidGlassProofGallery })))

const BENEFIT_ICONS: Record<string, React.ReactNode> = {
  puzzle: <PuzzleIcon />,
  dollar: <DollarCircleIcon />,
  chart: <ChartIcon />,
  people: <PeopleIcon />,
  sliders: <SlidersIcon />,
  clock: <ClockIcon />,
}

const AGGREGATE_AVATAR_GRADIENTS = [
  'from-amber-400 to-amber-600',
  'from-stone-400 to-stone-600',
  'from-yellow-500 to-yellow-700',
  'from-orange-400 to-orange-600',
  'from-emerald-400 to-emerald-600',
]

export function EgHomePage() {
  const { openRegModal, consentMode = 'checkboxes', evergreenDate } = useOutletContext<{
    openRegModal: () => void
    consentMode?: 'checkboxes' | 'text'
    isEvergreen: boolean
    evergreenDate: WebinarDateInfo
  }>()
  const webinar = evergreenDate
  const page = useSanityPage('harpHomePage')
  useFunnelPageTracking('evergreen')

  const tokens = { day: webinar.dayOfWeek, date: webinar.shortLabel }

  return (
    <>
      {/* ════════════════════ HERO ════════════════════ */}
      <section className='relative pt-8 sm:pt-14 pb-16 sm:pb-24 overflow-hidden'>
        <div className='section-glow w-[600px] h-[600px] -top-32 -left-32' />
        <div className='section-glow w-[500px] h-[500px] -bottom-24 -right-24 opacity-[0.04]' />

        <div className='max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start'>
          <div>
            <div className='fade-in-up inline-flex items-center gap-2 bg-primary/10 border border-primary/25 rounded-full px-4 py-1.5 mb-6'>
              <span className='size-2 rounded-full bg-primary animate-pulse' />
              <span className='text-primary text-xs font-bold uppercase tracking-widest'>{page.heroBadgeLabel}</span>
            </div>

            <h1 className='fade-in-up delay-1 text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.1] mb-5'>
              {page.headline} <span className='text-gradient'>{page.headlineHighlight}</span> {page.headlineAfter}
            </h1>

            <p className='fade-in-up delay-2 text-zinc-400 text-base sm:text-lg leading-relaxed mb-6 max-w-xl'>{page.subheadline}</p>

            <div className='fade-in-up delay-3 flex flex-wrap gap-3 mb-6'>
              <div className='flex lg:hidden items-center gap-2 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm'>
                <span className='material-symbols-outlined text-primary text-base'>calendar_today</span>
                <span className='text-white font-bold'>
                  {webinar.dayOfWeek} · {webinar.timeLabel}
                </span>
              </div>
              <div className='hidden lg:flex items-center gap-2 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm'>
                <span className='material-symbols-outlined text-primary text-base'>calendar_today</span>
                <span className='text-white font-bold'>{webinar.dateLabel}</span>
              </div>
              <div className='hidden lg:flex items-center gap-2 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm'>
                <span className='material-symbols-outlined text-primary text-base'>schedule</span>
                <span className='text-white font-bold'>
                  {webinar.timeLabel} {webinar.timezoneLabel}
                </span>
              </div>
              <div className='flex items-center gap-2 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm'>
                <span className='material-symbols-outlined text-primary text-base'>group</span>
                <span className='text-white font-bold'>{page.heroLimitPillLabel}</span>
              </div>
            </div>

            <div className='fade-in-up delay-4 lg:hidden mb-6'>
              <CtaButton openRegModal={openRegModal} className='py-3 px-8 rounded-xl text-sm w-full shadow-xl shadow-primary/20'>
                {page.heroMobileCtaText}
              </CtaButton>
            </div>

            <div className='fade-in-up delay-4 max-w-md'>
              <CountdownTimer />
            </div>
          </div>

          <div
            id='registration-form'
            className='fade-in-up delay-2 relative bg-zinc-900/80 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50'
          >
            <div className='h-1 w-full bg-primary' />
            <div className='p-6 sm:p-8'>
              <div className='flex justify-center mb-4'>
                <span className='inline-flex items-center gap-1.5 bg-red-950/30 border border-red-800/40 rounded-full px-3 py-1 text-xs font-bold text-red-400 uppercase tracking-wider'>
                  <span className='size-1.5 rounded-full bg-red-500 animate-pulse' />
                  {page.regCardBadge}
                </span>
              </div>

              <h2 className='text-2xl font-black text-white text-center mb-1'>{page.regCardTitle}</h2>
              <p className='text-primary text-sm font-bold text-center mb-6'>{webinar.fullLabel}</p>

              <OptInForm variant='webinar' webhookUrl={config.zapier.webinarWebhook} redirectPath='/eg/almost-there' consentMode={consentMode} />

              <div className='mt-5 flex items-center justify-center gap-5 text-[11px] text-zinc-500 font-medium'>
                <span className='flex items-center gap-1'>
                  <span className='material-symbols-outlined text-green-500 text-sm'>verified</span>
                  100% Free
                </span>
                <span className='flex items-center gap-1'>
                  <span className='material-symbols-outlined text-green-500 text-sm'>credit_card_off</span>
                  No Credit Card
                </span>
                <span className='flex items-center gap-1'>
                  <span className='material-symbols-outlined text-green-500 text-sm'>block</span>
                  No Spam
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ BENEFITS ════════════════════ */}
      <section className='py-16 sm:py-24 reveal relative'>
        <div className='section-glow w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-black text-white mb-3'>
              {page.benefitsHeading} <span className='text-gradient'>{page.benefitsHeadingHighlight}</span>
            </h2>
            <p className='text-zinc-400 max-w-2xl mx-auto'>{page.benefitsSubheading}</p>
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {page.benefits.map((b, i) => (
              <div key={i} className='benefits-glass rounded-2xl p-7 relative overflow-hidden group'>
                <div className='absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary opacity-[0.04] blur-[50px] group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none' />
                {b.badge && (
                  <span className='absolute top-4 right-4 bg-primary/15 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full'>
                    {b.badge}
                  </span>
                )}
                <div className='mb-5'>{BENEFIT_ICONS[b.icon] ?? <PuzzleIcon />}</div>
                <h3 className='text-lg font-black text-white mb-2'>{b.title}</h3>
                <p className='text-zinc-400 text-sm leading-relaxed'>{b.desc}</p>
              </div>
            ))}
          </div>
          <div className='text-center mt-10'>
            <CtaButton openRegModal={openRegModal} className='py-4 px-10 rounded-xl text-base shadow-xl shadow-primary/20'>
              {withTokens(page.benefitsCtaText, tokens)}
            </CtaButton>
          </div>
        </div>
      </section>

      {/* ════════════════════ BONUSES ════════════════════ */}
      <section className='py-16 sm:py-24 reveal relative'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <div className='bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 rounded-2xl overflow-hidden relative'>
            <div className='h-1 w-full bg-primary' />
            <div className='p-8 sm:p-12'>
              <p className='text-primary text-xs font-bold uppercase tracking-widest mb-3'>{page.bonusesEyebrow}</p>
              <h2 className='text-2xl sm:text-3xl font-black text-white mb-8'>
                {page.bonusesHeading} <span className='text-gradient'>{page.bonusesHeadingHighlight}</span>
              </h2>
              <div className='space-y-6 max-w-2xl'>
                {page.bonuses.map((bonus, i) => (
                  <div key={i} className='flex items-start gap-4'>
                    <div className='size-11 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/20'>
                      <span className='material-symbols-outlined text-primary text-xl'>{bonus.icon}</span>
                    </div>
                    <div>
                      <h4 className='font-black text-white mb-0.5'>{bonus.title}</h4>
                      <p className='text-zinc-400 text-sm leading-relaxed'>{bonus.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ MID CTA ════════════════════ */}
      <section className='py-10 sm:py-14 reveal'>
        <div className='text-center px-4 sm:px-6'>
          <CtaButton openRegModal={openRegModal} className='py-4 px-10 rounded-xl text-base shadow-xl shadow-primary/20'>
            {withTokens(page.midCtaText, tokens)}
            <span className='material-symbols-outlined text-[18px] ml-1 align-middle hidden sm:inline'>arrow_forward</span>
          </CtaButton>
        </div>
      </section>

      {/* ════════════════════ INSTRUCTOR ════════════════════ */}
      <section className='py-16 sm:py-24 bg-black/20 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-20 -right-20' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <p className='text-primary text-xs font-bold uppercase tracking-widest mb-3'>{page.instructorEyebrow}</p>
          <h2 className='text-3xl sm:text-4xl font-black text-white mb-10'>{page.instructorName}</h2>

          <div className='grid md:grid-cols-2 gap-10 items-start'>
            <div className='relative'>
              <img
                src='/assets/about_photo.webp'
                alt={page.instructorName}
                width={760}
                height={950}
                loading='lazy'
                decoding='async'
                className='rounded-2xl border border-white/10 w-full object-cover'
              />
              <div className='absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md border border-primary/25 rounded-xl px-4 py-3 flex items-center gap-3'>
                <span className='material-symbols-outlined text-primary text-lg'>trending_up</span>
                <div>
                  <p className='text-[10px] text-zinc-500 uppercase font-bold tracking-widest'>{page.instructorPhotoCaptionLabel}</p>
                  <p className='text-primary font-black text-lg'>{page.instructorPhotoCaptionValue}</p>
                </div>
              </div>
            </div>
            <div className='space-y-5 text-zinc-400 text-sm leading-relaxed'>
              {page.instructorBio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <blockquote className='mt-12 border-l-4 border-primary/40 pl-6 py-2 max-w-3xl'>
            <p className='text-zinc-300 text-lg italic leading-relaxed'>"{page.instructorQuote}"</p>
            <p className='text-primary font-bold mt-3'>{page.instructorQuoteAuthor}</p>
          </blockquote>

          <div className='mt-10 text-center'>
            <CtaButton openRegModal={openRegModal} className='py-4 px-10 rounded-xl text-base shadow-xl shadow-primary/20'>
              {withTokens(page.instructorCtaText, tokens)}
              <span className='material-symbols-outlined text-[18px] ml-1 align-middle hidden sm:inline'>arrow_forward</span>
            </CtaButton>
          </div>
        </div>
      </section>

      {/* ════════════════════ PROOF GALLERY ════════════════════ */}
      <section className='py-16 sm:py-24 reveal relative'>
        <div className='section-glow w-125 h-125 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <Suspense fallback={null}>
            <LiquidGlassProofGallery />
          </Suspense>
        </div>
      </section>

      {/* ════════════════════ TESTIMONIALS ════════════════════ */}
      <section className='py-16 sm:py-24 bg-zinc-950/50 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-24 -left-24' />
        <div className='section-glow w-[500px] h-[500px] -bottom-24 -right-24' />
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-black text-white mb-3'>
              {page.testimonialsHeading} <span className='text-gradient'>{page.testimonialsHeadingHighlight}</span> {page.testimonialsHeadingAfter}
            </h2>
            <p className='text-zinc-400 max-w-xl mx-auto'>{page.testimonialsSubheading}</p>
          </div>

          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {page.testimonials.map(t => (
              <div key={t.name} className='bg-zinc-900 p-6 rounded-2xl border border-white/8 card-hover flex flex-col'>
                <div className='text-primary text-xs mb-4'>{'★'.repeat(5)}</div>
                <h4 className='font-black text-white mb-0.5'>{t.name}</h4>
                <p className='text-primary text-sm font-semibold mb-3'>{t.tagline}</p>
                <p className='text-zinc-400 text-sm leading-relaxed flex-grow'>{t.text}</p>
                <div className='flex items-center justify-between mt-5 pt-4 border-t border-white/8'>
                  <div className='flex items-center gap-2.5'>
                    <div className='size-8 rounded-full overflow-hidden bg-zinc-700 flex items-center justify-center text-background-dark font-black'>
                      {t.avatarUrl ? (
                        <img alt={t.name} className='w-full h-full object-cover' loading='lazy' decoding='async' src={t.avatarUrl} />
                      ) : (
                        <span className='bg-gradient-to-br from-amber-400 to-amber-600 w-full h-full flex items-center justify-center text-lg'>
                          {t.avatarInitial}
                        </span>
                      )}
                    </div>
                    <span className='text-zinc-500 text-xs font-medium'>{t.type}</span>
                  </div>
                  <span className='bg-green-950/40 border border-green-800/30 text-green-400 text-[11px] font-bold px-2.5 py-1 rounded-full'>{t.result}</span>
                </div>
              </div>
            ))}

            <div className='bg-primary/6 border border-primary/20 rounded-2xl p-6 flex flex-col justify-between card-hover'>
              <div>
                <h3 className='text-4xl font-black text-gradient mb-2'>{page.testimonialsAggregateCount}</h3>
                <p className='text-white font-black mb-2'>{page.testimonialsAggregateTitle}</p>
                <p className='text-zinc-400 text-sm leading-relaxed mb-5'>{page.testimonialsAggregateSubtext}</p>
                <div className='flex -space-x-2 mb-4'>
                  {AGGREGATE_AVATAR_GRADIENTS.map((g, i) => (
                    <div
                      key={i}
                      className={`size-8 rounded-full bg-gradient-to-br ${g} border-2 border-zinc-900 flex items-center justify-center text-xs font-bold text-white`}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                  <div className='size-8 rounded-full bg-zinc-800 border-2 border-zinc-900 flex items-center justify-center text-[10px] font-bold text-zinc-400'>
                    +195
                  </div>
                </div>
              </div>
              <CtaButton openRegModal={openRegModal} className='py-3 rounded-xl text-sm text-center block w-full'>
                {withTokens(page.testimonialsAggregateCtaText, tokens)}
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ FINAL CTA ════════════════════ */}
      <section className='py-16 sm:py-24 relative overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent pointer-events-none' />
        <div className='section-glow w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]' />
        <div className='max-w-3xl mx-auto px-4 sm:px-6 text-center relative'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight'>
            {page.finalCtaHeading} <span className='text-gradient'>{page.finalCtaHeadingHighlight1}</span>
            <br />
            {page.finalCtaHeadingBetween} <span className='text-gradient'>{withTokens(page.finalCtaHeadingHighlight2, tokens)}</span>
          </h2>
          <p className='text-zinc-400 text-lg mb-8 max-w-xl mx-auto'>{page.finalCtaSubheading}</p>
          <CtaButton openRegModal={openRegModal} className='py-5 px-12 rounded-xl text-lg shadow-xl shadow-primary/20'>
            {page.finalCtaButton}
            <span className='material-symbols-outlined text-[20px] ml-1 align-middle hidden sm:inline'>arrow_forward</span>
          </CtaButton>
          <p className='text-zinc-500 text-xs mt-5'>{page.finalCtaFinePrint}</p>
        </div>
      </section>
    </>
  )
}
