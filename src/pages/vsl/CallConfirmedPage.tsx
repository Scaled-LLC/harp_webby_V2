import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { LiquidGlassProofGallery } from '@/components/ui/LiquidGlassProofGallery'
import { trackFunnelPageView, flushPostHog } from '@/analytics/posthog'
import { VslFooter } from '@/components/layout/VslFooter'
import { useSanityPage } from '@/hooks/useSanityPage'
import { openEmailProvider, openCalendarLink } from '@/utils/window'

const faqVideosMeta = [
  {
    key: 'faq1Id' as const,
    name: 'faq-what-is-harp',
    title: '"What is the Harp Media Method?"',
    desc: 'The 5-step system Alex built after scaling from $5K to $75K months — plugged into 200+ agencies across every service type.',
  },
  {
    key: 'faq2Id' as const,
    name: 'faq-how-different',
    title: '"How is this different from every other coaching program?"',
    desc: "We don't hand you a portal and disappear. We get inside your business and build the systems with you.",
  },
  {
    key: 'faq3Id' as const,
    name: 'faq-time-commitment',
    title: '"How much time does this actually take?"',
    desc: '5-7 hrs/week in month one. By 90 days most people are stepping back from operations.',
  },
  {
    key: 'faq4Id' as const,
    name: 'faq-non-videographer',
    title: '"I\'m not a videographer. Does this work for my agency?"',
    desc: 'Jake closed a $45K deal for his AI agency with this exact system. Social media, paid ads, content — it all works.',
  },
  {
    key: 'faq5Id' as const,
    name: 'faq-past-10k',
    title: '"Can I actually get past $10K months?"',
    desc: "Ben hit $75K in a single month. Luke hit $20K MRR in month one. That's literally what we do.",
  },
  {
    key: 'faq6Id' as const,
    name: 'faq-who-is-this-for',
    title: '"Who Is This For?"',
    desc: "Agency owners at any stage. Stuck at $5K-$10K or doing $20K+ but can't get out of the weeds — this is built for you.",
  },
]

const interviewVideoKeys = [
  { key: 'interview1Id' as const, name: 'interview-1' },
  { key: 'interview2Id' as const, name: 'interview-2' },
  { key: 'interview3Id' as const, name: 'interview-3' },
]

export function CallConfirmedPage() {
  const page = useSanityPage('harpCallConfirmedPage')
  const videos = useSanityPage('videoLibrary')
  const location = useLocation()

  useEffect(() => {
    trackFunnelPageView('vsl', location.pathname)
    flushPostHog()
  }, [location.pathname])

  return (
    <>
      {/* header */}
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
              Add Calendar
            </button>
            <button
              type='button'
              onClick={openEmailProvider}
              className='cta-btn px-4 py-2 rounded-xl font-black text-xs uppercase tracking-wider inline-flex items-center gap-1.5'
            >
              <span className='material-symbols-outlined text-[16px]'>mail</span>
              Check Email
            </button>
          </div>
        </div>
      </header>

      {/* hero — background image, left-aligned */}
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
              <span className='text-primary text-xs font-bold uppercase tracking-widest'>Action Required</span>
            </div>

            <h1 className='fade-in-up delay-1 text-3xl sm:text-5xl md:text-6xl font-black leading-tight mb-5'>
              {page.headline} <span className='text-gradient'>{page.headlineHighlight}</span>
            </h1>
            <p className='fade-in-up delay-2 text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl'>{page.subheadline}</p>
          </div>
        </div>
      </section>

      {/* step 1: pre-call video */}
      <section className='py-12 sm:py-16 bg-black/20 reveal'>
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-6'>
            <p className='text-primary text-xs uppercase tracking-widest font-black mb-2'>Step 1</p>
            <h2 className='text-2xl sm:text-4xl font-black'>Watch This Before Your Call</h2>
          </div>
          <div className='embed-shell rounded-2xl overflow-hidden border border-white/10'>
            <WistiaPlayer mediaId={videos.harpPreCallVideoId} name='pre-call-video' />
          </div>
        </div>
      </section>

      {/* next steps */}
      <section className='py-12 sm:py-16 reveal' id='action-steps'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h2 className='text-3xl sm:text-4xl font-black mb-3'>Your Next Steps</h2>
          <p className='text-zinc-400 mb-8'>Follow these to lock your slot and avoid being marked as a no-show.</p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {/* 02 — Check Email */}
            <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6 card-hover'>
              <div className='flex justify-between items-start mb-4'>
                <span className='text-primary text-4xl font-black opacity-30 leading-none'>02</span>
                <span className='material-symbols-outlined text-primary'>mail</span>
              </div>
              <h3 className='font-black text-xl mb-2'>Check Your Email</h3>
              <p className='text-zinc-300 text-sm leading-relaxed mb-5'>
                You'll receive your exact date, time, and meeting link by email. Move it to primary so you don't miss call details.
              </p>
              <button
                type='button'
                onClick={openEmailProvider}
                className='w-full bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl text-sm font-black uppercase tracking-wider transition-colors'
              >
                Open Inbox
              </button>
            </article>

            {/* 03 — Add to Calendar */}
            <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6 card-hover'>
              <div className='flex justify-between items-start mb-4'>
                <span className='text-primary text-4xl font-black opacity-30 leading-none'>03</span>
                <span className='material-symbols-outlined text-primary'>calendar_add_on</span>
              </div>
              <h3 className='font-black text-xl mb-2'>Add To Calendar</h3>
              <p className='text-zinc-300 text-sm leading-relaxed mb-5'>
                Add your call to Google, Apple, or Outlook now. Late arrivals usually miss critical strategy context.
              </p>
              <button type='button' onClick={openCalendarLink} className='w-full btn-glow cta-btn py-3 rounded-xl text-sm font-black uppercase tracking-wider'>
                Add Calendar
              </button>
            </article>

            {/* 04 — Respond to Confirm */}
            <article className='bg-zinc-900 border border-white/10 rounded-2xl p-6 card-hover'>
              <div className='flex justify-between items-start mb-4'>
                <span className='text-primary text-4xl font-black opacity-30 leading-none'>04</span>
                <span className='material-symbols-outlined text-primary'>phone_in_talk</span>
              </div>
              <h3 className='font-black text-xl mb-2'>Respond To Confirm</h3>
              <p className='text-zinc-300 text-sm leading-relaxed mb-5'>
                A team member will text/call to confirm your time. You must reply or your slot can be released to someone else.
              </p>
              <p className='text-primary text-xs font-bold uppercase tracking-wider'>No response = no confirmation</p>
            </article>
          </div>

          {/* Come Prepared */}
          <article className='bg-zinc-900/90 border border-primary/20 rounded-2xl p-6 sm:p-8 mt-6'>
            <h3 className='font-black text-2xl mb-3'>Come Prepared</h3>
            <p className='text-zinc-300 mb-3'>This strategy session is designed to help you:</p>
            <ul className='list-disc pl-6 text-zinc-300 space-y-1.5'>
              <li>Understand exactly how The Harp Media Method works and what is included</li>
              <li>Map your best next steps based on your current stage</li>
              <li>Determine if you are a true fit for the program (not everyone is)</li>
            </ul>
            <p className='font-bold mt-4 text-white'>
              We only take on serious, committed agency owners. Show up on time and ready to talk through what is actually blocking your growth.
            </p>
          </article>
        </div>
      </section>

      {/* FAQ Videos */}
      <section className='py-12 sm:py-16 bg-black/20 border-y border-white/5 reveal'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-4xl font-black mb-2'>Get Answers to FAQs</h2>
          <p className='text-zinc-300 mb-8'>Watch these before your call so we can spend your time on strategy, not basics.</p>
          <div className='grid sm:grid-cols-2 gap-6'>
            {faqVideosMeta.map(v => (
              <article key={v.key} className='bg-zinc-900 border border-white/10 rounded-2xl p-5 card-hover'>
                <h3 className='font-black mb-1'>{v.title}</h3>
                <p className='text-zinc-400 text-sm leading-relaxed mb-4'>{v.desc}</p>
                <div className='embed-shell'>
                  <WistiaPlayer mediaId={videos[v.key]} name={v.name} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Agency owner interviews */}
      <section className='py-12 sm:py-16 reveal'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-4xl font-black text-white mb-5'>
            Check out these agency owner <span className='text-gradient'>interviews...</span>
          </h2>
          <div className='grid md:grid-cols-3 gap-5'>
            {interviewVideoKeys.map(v => (
              <div key={v.key} className='embed-shell'>
                <WistiaPlayer mediaId={videos[v.key]} name={v.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof screenshots — same liquid-glass wall as webinar HomePage */}
      <section className='py-12 sm:py-16 bg-zinc-950/50 border-t border-white/5 reveal'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-4xl font-black mb-6 text-center sm:text-left'>Check out these results from The Harp Media Method...</h2>
          <LiquidGlassProofGallery className='mt-0' />
        </div>
      </section>

      <VslFooter />
    </>
  )
}
