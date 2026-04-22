import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { LiquidGlassProofGallery } from '@/components/ui/LiquidGlassProofGallery'
import { useFunnelPageTracking } from '@/hooks/useFunnelPageTracking'
import { VslFooter } from '@/components/layout/VslFooter'
import { useSanityPage } from '@/hooks/useSanityPage'
import { openEmailProvider, openCalendarLink } from '@/utils/window'

const FAQ_VIDEO_KEYS = ['faq1Id', 'faq2Id', 'faq3Id', 'faq4Id', 'faq5Id', 'faq6Id'] as const
const INTERVIEW_VIDEO_KEYS = ['interview1Id', 'interview2Id', 'interview3Id'] as const

export function CallConfirmedPage() {
  const page = useSanityPage('harpCallConfirmedPage')
  const videos = useSanityPage('videoLibrary')
  useFunnelPageTracking('vsl')

  return (
    <>
      <header className='sticky top-0 z-40 border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between'>
          <img src='/assets/Harp_Logo_tsp.webp' alt='Harp Media Company' className='h-8 sm:h-10 w-auto' style={{ filter: 'invert(1)' }} />
          <div className='flex items-center gap-2 sm:gap-3'>
            <button
              type='button'
              onClick={openCalendarLink}
              className='bg-white/5 hover:bg-white/10 border border-white/10 text-white px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5'
            >
              <span className='material-symbols-outlined text-[16px] text-primary'>calendar_add_on</span>
              {page.headerCalendarBtn}
            </button>
            <button
              type='button'
              onClick={openEmailProvider}
              className='cta-btn px-4 py-2 rounded-xl font-black text-xs uppercase tracking-wider inline-flex items-center gap-1.5'
            >
              <span className='material-symbols-outlined text-[16px]'>mail</span>
              {page.headerEmailBtn}
            </button>
          </div>
        </div>
      </header>

      <section className='relative overflow-hidden reveal'>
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
            <div className='fade-in-up inline-flex items-center gap-2.5 bg-primary/10 border border-primary/25 px-4 py-2 rounded-full mb-6'>
              <span className='size-2 rounded-full bg-primary animate-pulse' />
              <span className='text-primary text-xs font-bold uppercase tracking-widest'>{page.heroBadge}</span>
            </div>

            <h1 className='fade-in-up delay-1 text-3xl sm:text-5xl md:text-6xl font-black leading-tight mb-5'>
              {page.headline} <span className='text-gradient'>{page.headlineHighlight}</span>
            </h1>
            <p className='fade-in-up delay-2 text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl'>{page.subheadline}</p>
          </div>
        </div>
      </section>

      <section className='py-12 sm:py-16 bg-black/20 reveal'>
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-6'>
            <p className='text-primary text-xs uppercase tracking-widest font-black mb-2'>{page.step1Eyebrow}</p>
            <h2 className='text-2xl sm:text-4xl font-black'>{page.step1Title}</h2>
          </div>
          <div className='embed-shell rounded-2xl overflow-hidden border border-white/10'>
            <WistiaPlayer mediaId={videos.harpPreCallVideoId} name='pre-call-video' />
          </div>
        </div>
      </section>

      <section className='py-12 sm:py-16 reveal' id='action-steps'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h2 className='text-3xl sm:text-4xl font-black mb-3'>{page.nextStepsTitle}</h2>
          <p className='text-zinc-400 mb-8'>{page.nextStepsSubtext}</p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6 card-hover'>
              <div className='flex justify-between items-start mb-4'>
                <span className='text-primary text-4xl font-black opacity-30 leading-none'>02</span>
                <span className='material-symbols-outlined text-primary'>mail</span>
              </div>
              <h3 className='font-black text-xl mb-2'>{page.step2Title}</h3>
              <p className='text-zinc-300 text-sm leading-relaxed mb-5'>{page.step2Desc}</p>
              <button
                type='button'
                onClick={openEmailProvider}
                className='w-full bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl text-sm font-black uppercase tracking-wider transition-colors'
              >
                {page.step2Button}
              </button>
            </article>

            <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6 card-hover'>
              <div className='flex justify-between items-start mb-4'>
                <span className='text-primary text-4xl font-black opacity-30 leading-none'>03</span>
                <span className='material-symbols-outlined text-primary'>calendar_add_on</span>
              </div>
              <h3 className='font-black text-xl mb-2'>{page.step3Title}</h3>
              <p className='text-zinc-300 text-sm leading-relaxed mb-5'>{page.step3Desc}</p>
              <button type='button' onClick={openCalendarLink} className='w-full btn-glow cta-btn py-3 rounded-xl text-sm font-black uppercase tracking-wider'>
                {page.step3Button}
              </button>
            </article>

            <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6 card-hover'>
              <div className='flex justify-between items-start mb-4'>
                <span className='text-primary text-4xl font-black opacity-30 leading-none'>04</span>
                <span className='material-symbols-outlined text-primary'>phone_in_talk</span>
              </div>
              <h3 className='font-black text-xl mb-2'>{page.step4Title}</h3>
              <p className='text-zinc-300 text-sm leading-relaxed mb-5'>{page.step4Desc}</p>
              <p className='text-primary text-xs font-bold uppercase tracking-wider'>{page.step4Strongline}</p>
            </article>
          </div>

          <article className='bg-zinc-900/90 border border-primary/20 rounded-2xl p-6 sm:p-8 mt-6'>
            <h3 className='font-black text-2xl mb-3'>{page.preparedTitle}</h3>
            <p className='text-zinc-300 mb-3'>{page.preparedIntro}</p>
            <ul className='list-disc pl-6 text-zinc-300 space-y-1.5'>
              {page.preparedBullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <p className='font-bold mt-4 text-white'>{page.preparedOutro}</p>
          </article>
        </div>
      </section>

      <section className='py-12 sm:py-16 bg-black/20 border-y border-white/5 reveal'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-4xl font-black mb-2'>{page.faqSectionTitle}</h2>
          <p className='text-zinc-300 mb-8'>{page.faqSectionSubtext}</p>
          <div className='grid sm:grid-cols-2 gap-6'>
            {page.faqVideos.map((v, i) => (
              <article key={i} className='bg-zinc-900 border border-white/10 rounded-2xl p-5 card-hover'>
                <h3 className='font-black mb-1'>{v.title}</h3>
                <p className='text-zinc-400 text-sm leading-relaxed mb-4'>{v.desc}</p>
                <div className='embed-shell'>
                  <WistiaPlayer mediaId={videos[FAQ_VIDEO_KEYS[i]]} name={`faq-${i + 1}`} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='py-12 sm:py-16 reveal'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-4xl font-black text-white mb-5'>
            {page.interviewsHeading} <span className='text-gradient'>{page.interviewsHeadingHighlight}</span>
          </h2>
          <div className='grid md:grid-cols-3 gap-5'>
            {INTERVIEW_VIDEO_KEYS.map((k, i) => (
              <div key={k} className='embed-shell'>
                <WistiaPlayer mediaId={videos[k]} name={`interview-${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='py-12 sm:py-16 bg-zinc-950/50 border-t border-white/5 reveal'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-4xl font-black mb-6 text-center sm:text-left'>{page.proofHeading}</h2>
          <LiquidGlassProofGallery className='mt-0' />
        </div>
      </section>

      <VslFooter />
    </>
  )
}
