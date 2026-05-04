import { useOutletContext } from 'react-router'
import { useFunnelPageTracking } from '@/hooks/useFunnelPageTracking'
import { config } from '@/config'
import { OptInForm } from '@/components/forms/OptInForm'
import { CountdownTimer } from '@/components/ui/CountdownTimer'
import { CtaButton } from '@/components/ui/CtaButton'
import { useWebinarDate } from '@/hooks/useWebinarDate'
import { useSanityPage } from '@/hooks/useSanityPage'
import { PuzzleIcon, DollarCircleIcon, PeopleIcon, SlidersIcon } from '@/components/icons/BenefitIcons'
import { withTokens } from '@/utils/tokens'

const LEARN_ICONS: Record<string, React.ReactNode> = {
  puzzle: <PuzzleIcon />,
  dollar: <DollarCircleIcon />,
  people: <PeopleIcon />,
  sliders: <SlidersIcon />,
}

export function HomePage() {
  const { openRegModal, consentMode = 'checkboxes' } = useOutletContext<{ openRegModal: () => void; consentMode?: 'checkboxes' | 'text' }>()
  const webinar = useWebinarDate()
  const page = useSanityPage('harpHomePage')
  useFunnelPageTracking('webinar')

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

              <OptInForm variant='webinar' webhookUrl={config.zapier.webinarWebhook} redirectPath='/almost-there' consentMode={consentMode} />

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

      {/* ════════════════════ WHAT YOU'LL LEARN ════════════════════ */}
      <section className='py-16 sm:py-24 reveal relative'>
        <div className='section-glow w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
        <div className='max-w-3xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-10'>
            <h2 className='text-3xl sm:text-4xl font-black text-white mb-3'>
              {page.learnHeading} <span className='text-gradient'>{page.learnHeadingHighlight}</span>
            </h2>
          </div>
          <div className='space-y-5'>
            {page.learnItems.map((item, i) => (
              <div key={i} className='flex items-start gap-4'>
                <div className='size-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/20'>
                  {LEARN_ICONS[item.icon] ?? <PuzzleIcon />}
                </div>
                <p className='text-zinc-300 text-base leading-relaxed pt-1.5'>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ THIS IS FOR YOU IF ════════════════════ */}
      <section className='py-16 sm:py-24 reveal relative'>
        <div className='max-w-3xl mx-auto px-4 sm:px-6'>
          <div className='bg-primary/5 border border-primary/20 rounded-2xl p-8 sm:p-10'>
            <h2 className='text-2xl sm:text-3xl font-black text-white mb-8'>{page.forYouHeading}</h2>
            <div className='space-y-4'>
              {page.forYouItems.map((item, i) => (
                <div key={i} className='flex items-start gap-3'>
                  <span className='material-symbols-outlined text-primary text-xl shrink-0 mt-0.5'>check_circle</span>
                  <p className='text-zinc-300 text-base leading-relaxed'>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ THIS IS NOT FOR YOU IF ════════════════════ */}
      <section className='py-16 sm:py-24 reveal relative'>
        <div className='max-w-3xl mx-auto px-4 sm:px-6'>
          <div className='bg-zinc-900/50 border border-white/10 rounded-2xl p-8 sm:p-10'>
            <h2 className='text-2xl sm:text-3xl font-black text-white mb-8'>{page.notForYouHeading}</h2>
            <div className='space-y-4'>
              {page.notForYouItems.map((item, i) => (
                <div key={i} className='flex items-start gap-3'>
                  <span className='material-symbols-outlined text-red-400 text-xl shrink-0 mt-0.5'>cancel</span>
                  <p className='text-zinc-400 text-base leading-relaxed'>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ INSTRUCTOR ════════════════════ */}
      <section className='py-16 sm:py-24 bg-black/20 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-20 -right-20' />
        <div className='max-w-3xl mx-auto px-4 sm:px-6'>
          <p className='text-primary text-xs font-bold uppercase tracking-widest mb-3'>{page.instructorEyebrow}</p>
          <h2 className='text-3xl sm:text-4xl font-black text-white mb-8'>{page.instructorName}</h2>
          <div className='space-y-5 text-zinc-400 text-base leading-relaxed'>
            {page.instructorBio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ FINAL CTA ════════════════════ */}
      <section className='py-16 sm:py-24 relative overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent pointer-events-none' />
        <div className='section-glow w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]' />
        <div className='max-w-3xl mx-auto px-4 sm:px-6 text-center relative'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-8 leading-tight'>
            {page.finalCtaHeading} <span className='text-gradient'>{page.finalCtaHeadingHighlight1}</span>
          </h2>
          <CtaButton openRegModal={openRegModal} className='py-5 px-12 rounded-xl text-lg shadow-xl shadow-primary/20'>
            {page.finalCtaButton}
            <span className='material-symbols-outlined text-[20px] ml-1 align-middle hidden sm:inline'>arrow_forward</span>
          </CtaButton>
        </div>
      </section>
    </>
  )
}
