import { useState, useEffect, lazy, Suspense } from 'react'
import { useOutletContext } from 'react-router'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { useFunnelPageTracking } from '@/hooks/useFunnelPageTracking'
import { LiquidGlassProofGallery } from '@/components/ui/LiquidGlassProofGallery'
import { Modal } from '@/components/ui/Modal'
import { useSanityPage } from '@/hooks/useSanityPage'
import { openEmailProvider } from '@/utils/window'
import { withTokens } from '@/utils/tokens'
import type { WebinarDateInfo } from '@/hooks/useWebinarDate'

const VideoTestimonialGrid = lazy(() =>
  import('@/components/ui/VideoTestimonialGrid').then(m => ({ default: m.VideoTestimonialGrid })),
)

const TYPEFORM_ID = '01KKJDGT595J1XNJB6T4198GNK'
const LIVE_ROOM_URL = '#everwebinar-room'

/** Build a Google Calendar link for the computed evergreen date */
function buildGoogleCalendarUrl(webinar: WebinarDateInfo): string {
  const start = webinar.date
  const end = new Date(start.getTime() + 90 * 60 * 1000) // 90 min duration
  const fmt = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '')
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Harp Media Method Training')}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent('Join the live training!')}&sf=true&output=xml`
}

const FAQ_VIDEO_KEYS = ['faq1Id', 'faq2Id', 'faq3Id', 'faq4Id', 'faq5Id', 'faq6Id'] as const

export function EgConfirmationPage() {
  const { evergreenDate } = useOutletContext<{ evergreenDate: WebinarDateInfo }>()
  const webinar = evergreenDate
  const page = useSanityPage('harpConfirmationPage')
  const videos = useSanityPage('videoLibrary')
  const [surveyOpen, setSurveyOpen] = useState(false)
  useFunnelPageTracking('evergreen')

  const tokens = { day: webinar.dayOfWeek }
  const calendarUrl = buildGoogleCalendarUrl(webinar)

  useEffect(() => {
    if (!surveyOpen) return
    document.querySelectorAll('script[src*="typeform.com/next/embed"]').forEach(s => s.remove())
    const script = document.createElement('script')
    script.src = '//embed.typeform.com/next/embed.js'
    document.body.appendChild(script)
    return () => {
      script.remove()
    }
  }, [surveyOpen])

  return (
    <>
      <Modal isOpen={surveyOpen} onClose={() => setSurveyOpen(false)} size='lg'>
        <div className='p-5 pb-2 border-b border-white/8'>
          <h2 className='text-white font-black text-lg pr-8'>{page.surveyModalTitle}</h2>
          <p className='text-zinc-400 text-sm mt-0.5'>{page.surveyModalSubtext}</p>
        </div>
        <div className='h-[520px] sm:h-[580px]'>
          <div data-tf-live={TYPEFORM_ID} style={{ width: '100%', height: '100%' }} />
        </div>
      </Modal>

      {/* ── Hero ── */}
      <section className='relative overflow-hidden'>
        <div
          className='absolute inset-0 pointer-events-none'
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(28,24,22,0.97) 0%, rgba(28,24,22,0.45) 55%, rgba(28,24,22,0.65) 100%), url('/assets/thankyoupage_bg.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
        />
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/[0.08] rounded-full blur-3xl pointer-events-none' />

        <div className='relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20 md:py-28'>
          <div className='max-w-3xl'>
            <div className='fade-in-up inline-flex items-center gap-2.5 bg-green-500/15 border border-green-500/25 px-4 py-2 rounded-full mb-7 backdrop-blur-md'>
              <span
                className='material-symbols-outlined text-green-400 text-[20px]'
                style={{ animation: 'checkPop 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.3s both', fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
              <span className='text-green-400 text-xs font-bold uppercase tracking-widest'>{page.confirmedBadge}</span>
            </div>

            <h1 className='fade-in-up delay-1 text-3xl sm:text-5xl md:text-7xl font-black text-white leading-none tracking-tight mb-6'>
              {page.headline} <span className='text-gradient'>{page.headlineHighlight}</span>
            </h1>

            <p className='fade-in-up delay-2 text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed mb-8 font-light'>{page.subheadline}</p>

            <div className='fade-in-up delay-3 flex flex-wrap gap-4'>
              <div className='flex items-center gap-3 bg-black/30 border border-white/10 px-5 py-3 rounded-xl backdrop-blur-sm'>
                <span className='material-symbols-outlined text-primary text-[20px]'>calendar_today</span>
                <div>
                  <p className='text-[10px] text-zinc-500 uppercase font-bold tracking-widest'>Date</p>
                  <p className='text-white font-bold text-sm'>{webinar.dateLabel}</p>
                </div>
              </div>
              <div className='flex items-center gap-3 bg-black/30 border border-white/10 px-5 py-3 rounded-xl backdrop-blur-sm'>
                <span className='material-symbols-outlined text-primary text-[20px]'>schedule</span>
                <div>
                  <p className='text-[10px] text-zinc-500 uppercase font-bold tracking-widest'>Time</p>
                  <p className='text-white font-bold text-sm'>
                    {webinar.timeLabel} {webinar.timezoneLabel}
                  </p>
                </div>
              </div>
              <div className='flex items-center gap-3 bg-black/30 border border-white/10 px-5 py-3 rounded-xl backdrop-blur-sm'>
                <span className='material-symbols-outlined text-primary text-[20px]'>videocam</span>
                <div>
                  <p className='text-[10px] text-zinc-500 uppercase font-bold tracking-widest'>Format</p>
                  <p className='text-white font-bold text-sm'>{page.formatLabel}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pre-Webinar VSL ── */}
      <section className='py-12 sm:py-16 bg-black/20 relative'>
        <div className='section-glow w-[500px] h-[500px] -top-24 -right-24' />
        <div className='section-glow w-[400px] h-[400px] -bottom-20 -left-20' />
        <div className='max-w-4xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-6'>
            <div className='inline-flex items-center gap-2.5 bg-primary/10 border border-primary/30 px-4 py-2 rounded-full mb-4'>
              <span className='size-2 rounded-full bg-primary animate-pulse shrink-0' />
              <span className='text-primary text-xs font-bold uppercase tracking-widest'>{withTokens(page.preVslEyebrow, tokens)}</span>
            </div>
            <h2 className='text-xl sm:text-2xl font-black text-white'>
              {page.preVslHeading} <span className='text-gradient'>{page.preVslHeadingHighlight}</span>
            </h2>
            <p className='text-slate-400 mt-2 text-sm font-light'>{withTokens(page.preVslSubheading, tokens)}</p>
          </div>
          <div className='rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60'>
            <WistiaPlayer mediaId={videos.harpConfirmationVideoId} name='confirmation-video' />
          </div>
        </div>
      </section>

      {/* ── Don't Forget To ── */}
      <div className='bg-black/20 border-b border-white/8 relative'>
        <div className='section-glow w-[400px] h-[400px] top-1/2 -translate-y-1/2 -right-20' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6 py-10'>
          <h2 className='text-2xl font-black text-white mb-6'>
            {page.dontForgetHeading} <span className='text-gradient'>{page.dontForgetHeadingHighlight}</span>
          </h2>
          <div className='grid sm:grid-cols-2 gap-5'>
            <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
              <div className='size-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/20'>
                <span className='material-symbols-outlined text-primary text-[26px]'>calendar_month</span>
              </div>
              <div className='flex-1'>
                <h3 className='font-black text-white mb-1'>{page.calendarCardTitle}</h3>
                <p className='text-primary text-sm font-semibold mb-3'>{webinar.fullLabel}</p>
                <a
                  href={calendarUrl}
                  target='_blank'
                  rel='noopener'
                  className='inline-flex items-center gap-2 bg-primary/10 hover:bg-primary hover:text-background-dark border border-primary/30 hover:border-primary text-primary font-black px-5 py-2.5 rounded-xl text-sm transition-all uppercase tracking-wider'
                >
                  <span className='material-symbols-outlined text-[16px]'>calendar_add_on</span>
                  {page.calendarCardCta}
                </a>
              </div>
            </div>
            <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
              <div className='size-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/20'>
                <span className='material-symbols-outlined text-primary text-[26px]'>videocam</span>
              </div>
              <div className='flex-1'>
                <h3 className='font-black text-white mb-1'>{page.liveRoomCardTitle}</h3>
                <p className='text-zinc-400 text-sm mb-3'>{page.liveRoomCardSubtext}</p>
                <a
                  href={LIVE_ROOM_URL}
                  target='_blank'
                  rel='noopener'
                  className='inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-colors uppercase tracking-wider'
                >
                  <span className='material-symbols-outlined text-[16px] text-primary'>videocam</span>
                  {page.liveRoomCardCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Old Way vs Build With You ── */}
      <section className='py-12 sm:py-16 bg-black/20 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-24 -left-24' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <div className='grid md:grid-cols-2 gap-6 mb-12'>
            <div className='bg-red-950/20 border border-red-900/25 rounded-2xl p-7 sm:p-8'>
              <div className='inline-flex items-center gap-2 bg-red-900/30 border border-red-800/40 rounded-full px-3 py-1.5 mb-5'>
                <span className='material-symbols-outlined text-red-400 text-base'>close</span>
                <span className='text-red-400 text-xs font-bold uppercase tracking-widest'>{page.oldWayBadge}</span>
              </div>
              <h3 className='text-xl sm:text-2xl font-black text-white mb-4'>{page.oldWayTitle}</h3>
              <div className='space-y-4 text-zinc-400 text-sm leading-relaxed'>
                {page.oldWayParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            <div className='bg-primary/5 border border-primary/25 rounded-2xl p-7 sm:p-8'>
              <div className='inline-flex items-center gap-2 bg-primary/15 border border-primary/30 rounded-full px-3 py-1.5 mb-5'>
                <span className='material-symbols-outlined text-primary text-base'>check_circle</span>
                <span className='text-primary text-xs font-bold uppercase tracking-widest'>{page.buildTogetherBadge}</span>
              </div>
              <h3 className='text-xl sm:text-2xl font-black mb-4'>
                <span className='text-gradient'>{page.buildTogetherTitle}</span>
              </h3>
              <div className='space-y-4 text-zinc-400 text-sm leading-relaxed'>
                {page.buildTogetherParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className='text-center'>
            <h3 className='text-2xl sm:text-3xl font-black text-white mb-3'>
              {page.stepsHeading} <span className='text-gradient'>{page.stepsHeadingHighlight}</span>
            </h3>
            <p className='text-zinc-400 mb-8 max-w-xl mx-auto'>{page.stepsSubtext}</p>
            <a
              href='#action-steps'
              className='btn-glow cta-btn inline-flex items-center justify-center font-black py-4 px-10 rounded-xl text-base uppercase tracking-wider shadow-xl shadow-primary/20'
            >
              {page.stepsCtaText}
              <span className='material-symbols-outlined text-[18px] ml-1'>arrow_forward</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Action Plan ── */}
      <section className='py-12 sm:py-16 reveal relative' id='action-steps'>
        <div className='section-glow w-[450px] h-[450px] top-0 left-1/2 -translate-x-1/2' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl font-black text-white mb-2'>
            {page.actionPlanHeading} <span className='text-gradient'>{page.actionPlanHeadingHighlight}</span>
          </h2>
          <p className='text-zinc-400 mb-8 font-light'>{withTokens(page.actionPlanSubtext, tokens)}</p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div className='flex flex-col p-7 bg-zinc-900 border border-white/8 rounded-2xl card-hover group'>
              <div className='flex justify-between items-start mb-6'>
                <span className='text-primary text-4xl font-black opacity-25 group-hover:opacity-100 transition-opacity leading-none'>01</span>
                <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors border border-primary/20'>
                  <span className='material-symbols-outlined'>assignment</span>
                </div>
              </div>
              <h3 className='text-xl font-black text-white mb-3'>{page.action1Title}</h3>
              <p className='text-zinc-400 text-sm leading-relaxed mb-7 flex-grow'>{page.action1Desc}</p>
              <button
                onClick={() => setSurveyOpen(true)}
                className='w-full py-3.5 bg-white/5 border border-white/10 text-white font-black rounded-xl hover:bg-primary hover:text-background-dark hover:border-primary transition-all text-sm uppercase tracking-wider'
              >
                {page.action1Button}
              </button>
            </div>

            <div className='flex flex-col p-7 bg-zinc-900 border border-white/8 rounded-2xl card-hover group'>
              <div className='flex justify-between items-start mb-6'>
                <span className='text-primary text-4xl font-black opacity-25 group-hover:opacity-100 transition-opacity leading-none'>02</span>
                <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors border border-primary/20'>
                  <span className='material-symbols-outlined'>calendar_add_on</span>
                </div>
              </div>
              <h3 className='text-xl font-black text-white mb-3'>{page.action2Title}</h3>
              <p className='text-zinc-400 text-sm leading-relaxed mb-4 flex-grow'>{page.action2Desc}</p>
              <div className='bg-black/30 rounded-xl p-4 mb-4 space-y-1.5 text-sm border border-white/8'>
                <div className='flex justify-between'>
                  <span className='text-zinc-400'>Date:</span>
                  <span className='text-white font-black'>{webinar.dateLabel}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-zinc-400'>Time:</span>
                  <span className='text-white font-black'>
                    {webinar.timeLabel} {webinar.timezoneLabel}
                  </span>
                </div>
              </div>
              <a
                href={calendarUrl}
                target='_blank'
                rel='noopener'
                className='w-full py-3.5 bg-white/5 border border-white/10 text-white font-black rounded-xl hover:bg-primary hover:text-background-dark hover:border-primary transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2'
              >
                <span className='material-symbols-outlined text-[18px]'>calendar_add_on</span>
                {page.action2Button}
              </a>
            </div>

            <div className='flex flex-col p-7 bg-zinc-900 border border-white/8 rounded-2xl card-hover group'>
              <div className='flex justify-between items-start mb-6'>
                <span className='text-primary text-4xl font-black opacity-25 group-hover:opacity-100 transition-opacity leading-none'>03</span>
                <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors border border-primary/20'>
                  <span className='material-symbols-outlined'>mail</span>
                </div>
              </div>
              <h3 className='text-xl font-black text-white mb-3'>{page.action3Title}</h3>
              <p className='text-zinc-400 text-sm leading-relaxed mb-7 flex-grow'>
                {withTokens(page.action3Desc, tokens)} <strong className='text-white'>{page.action3Strongline}</strong>
              </p>
              <button
                onClick={openEmailProvider}
                className='w-full py-3.5 bg-white/5 border border-white/10 text-white font-black rounded-xl hover:bg-primary hover:text-background-dark hover:border-primary transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2'
              >
                <span className='material-symbols-outlined text-[16px]'>open_in_new</span>
                {page.action3Button}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Videos ── */}
      <section className='py-12 sm:py-16 bg-black/20 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-20 -left-24' />
        <div className='section-glow w-[400px] h-[400px] -bottom-20 -right-20' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl font-black text-white mb-2'>
            {page.faqVideosHeading} <span className='text-gradient'>{page.faqVideosHeadingHighlight}</span>
          </h2>
          <p className='text-zinc-400 mb-10 font-light'>{page.faqVideosSubtext}</p>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-10 sm:mb-12'>
            {page.faqVideos.map((v, i) => (
              <div key={i} className='bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
                <h3 className='font-black text-white mb-1'>{v.title}</h3>
                <p className='text-zinc-400 text-sm leading-relaxed mb-4'>{v.desc}</p>
                <div className='rounded-xl overflow-hidden border border-white/8'>
                  <WistiaPlayer mediaId={videos[FAQ_VIDEO_KEYS[i]]} name={`faq-${i + 1}`} />
                </div>
              </div>
            ))}
          </div>

          <div className='space-y-3'>
            {page.textFaqs.map((faq, i) => (
              <details key={i} className='group bg-zinc-900 border border-white/8 rounded-2xl'>
                <summary className='flex justify-between items-center px-6 py-5 cursor-pointer list-none font-bold text-white hover:text-primary transition-colors'>
                  {faq.q}
                  <span className='material-symbols-outlined text-primary shrink-0 ml-4'>expand_more</span>
                </summary>
                <div className='px-6 pb-6 text-zinc-400 text-sm leading-relaxed border-t border-white/8 pt-5'>{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Real Results ── */}
      <section className='py-12 sm:py-16 bg-zinc-950/50 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-24 -left-24' />
        <div className='section-glow w-[500px] h-[500px] -bottom-24 -right-24' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl font-black text-white mb-2'>
            {page.realResultsHeading} <span className='text-gradient'>{page.realResultsHeadingHighlight}</span>
          </h2>
          <p className='text-zinc-400 mb-8 font-light'>{page.realResultsSubtext}</p>

          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {page.testimonials.map(t => (
              <div key={t.name} className='bg-zinc-900 p-6 rounded-2xl border border-white/8 card-hover'>
                <div className='flex items-center gap-3 mb-4'>
                  {t.avatarUrl ? (
                    <div className='size-11 rounded-full bg-zinc-700 overflow-hidden'>
                      <img alt={t.name} className='w-full h-full object-cover' loading='lazy' decoding='async' src={t.avatarUrl} />
                    </div>
                  ) : (
                    <div className='size-11 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-background-dark font-black'>
                      {t.avatarInitial}
                    </div>
                  )}
                  <div>
                    <p className='font-black text-white'>{t.name}</p>
                    <div className='text-primary text-xs'>★★★★★</div>
                  </div>
                </div>
                <p className='text-primary text-sm font-semibold mb-2'>{t.headline}</p>
                <p className='text-zinc-400 text-sm leading-relaxed'>{t.body}</p>
              </div>
            ))}

            <div className='bg-primary/[0.06] border border-primary/20 rounded-2xl p-6 flex flex-col justify-between card-hover'>
              <div>
                <div className='flex items-center gap-2 mb-3'>
                  <span className='text-xl'>⚠️</span>
                  <p className='text-gradient font-black'>{page.urgencyTitle}</p>
                </div>
                <p className='text-zinc-400 text-sm leading-relaxed mb-4'>{page.urgencyBody}</p>
              </div>
              <a href='#action-steps' className='btn-glow cta-btn font-black py-3 rounded-xl text-sm text-center block mt-2 uppercase tracking-wider'>
                {page.urgencyCtaText}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Video Testimonials ── */}
      <Suspense fallback={null}>
        <VideoTestimonialGrid />
      </Suspense>

      {/* ── Screenshot Proof Wall ── */}
      <section className='py-12 sm:py-16 bg-black/20 relative'>
        <div className='section-glow w-[500px] h-[500px] -top-24 -right-24' />
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <div className='mb-6 sm:mb-8'>
            <h2 className='text-2xl sm:text-4xl font-black text-white'>
              {page.moreProofHeading} <span className='text-gradient'>{page.moreProofHeadingHighlight}</span>
            </h2>
            <p className='text-zinc-400 mt-1 text-sm font-light'>{page.moreProofSubtext}</p>
          </div>
          <LiquidGlassProofGallery className='mt-0' />
        </div>
      </section>

      {/* ── What You'll Learn ── */}
      <section className='py-12 sm:py-16 bg-black/20 reveal relative'>
        <div className='section-glow w-[450px] h-[450px] top-0 left-1/2 -translate-x-1/2' />
        <div className='max-w-4xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl font-black text-white mb-2'>
            {page.learnLiveHeading} <span className='text-gradient'>{page.learnLiveHeadingHighlight}</span>
          </h2>
          <p className='text-zinc-400 mb-8 font-light'>{withTokens(page.learnLiveSubtext, tokens)}</p>
          <div className='grid sm:grid-cols-2 gap-4'>
            {page.learnLiveItems.map((item, i) => (
              <div key={i} className='flex items-start gap-4 p-5 bg-zinc-900/50 border border-white/8 rounded-2xl'>
                <div className='size-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0'>
                  <span className='material-symbols-outlined text-primary text-lg'>{item.icon}</span>
                </div>
                <p className='text-zinc-300 text-sm font-medium leading-relaxed'>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
