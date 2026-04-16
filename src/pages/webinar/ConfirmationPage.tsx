import { useState, useEffect } from 'react'
import { useLocation } from 'react-router'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { trackFunnelPageView, flushPostHog } from '@/analytics/posthog'
import { LiquidGlassProofGallery } from '@/components/ui/LiquidGlassProofGallery'
import { Modal } from '@/components/ui/Modal'
import { useWebinarDate } from '@/hooks/useWebinarDate'
import { useSanityPage } from '@/hooks/useSanityPage'
import { openEmailProvider } from '@/utils/window'

const TYPEFORM_ID = '01KKJDGT595J1XNJB6T4198GNK'

const LIVE_ROOM_URL = 'https://event.webinarjam.com/6mn399/go/live/5n8x33t5a7s8sv'

const faqVideosMeta = [
  {
    key: 'faq1Id' as const,
    name: 'faq-what-is-harp',
    title: '"What is the Harp Media Method?"',
    desc: 'The 5-step system Alex built after scaling from $5K to $75K months — plugged into 200+ agencies across every service type.',
  },
  {
    key: 'faq2Id' as const,
    name: 'faq-figure-out-alone',
    title: '"Can\'t I Just Figure This Out On My Own?"',
    desc: "Yeah, you CAN figure it out yourself... The question is how long is that going to take you and how much is it going to cost you while you're figuring it out.",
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

const textFaqs = [
  {
    q: '"What are the real startup costs?"',
    a: "Beyond the program itself, you'll want some budget for ad spend when you're ready to turn on paid ads. But we always start with free client acquisition methods first so you're bringing in revenue before you ever spend a dollar on ads. The actual investment details get covered on your scaling call since it depends on where you're at.",
  },
  {
    q: '"I\'ve been burned by a program before. Why should I trust this?"',
    a: "Because we don't hand you videos and disappear. You get a dedicated CRM and ads tech person. A Notion systems person. A sales coach. A Google Ads and SEO coach. 4 to 5 group coaching calls every single week. A massive video library. A 12-month roadmap. And depending on your tier, direct access to me on Slack. Nobody's ghosting you. That's the whole point.",
  },
  {
    q: '"How long until I actually start seeing results?"',
    a: "Our fastest result was a $6,800 retainer closed in 48 hours. That's the extreme end. More realistically, you're looking at 1 to 2 new clients within your first 30 days using free methods before ads are even running. By 60 days, ads are dialed and you should have another 2 to 3 clients. By 90 days the whole machine is humming.",
  },
  {
    q: '"What if I\'m just getting started and don\'t have clients yet?"',
    a: "Luke went from zero to $20K/month MRR in his first month. The system covers everything from offer creation to getting your first clients to building out fulfillment. So whether you're restructuring what you've already got or building from scratch, the five steps handle both.",
  },
]

const testimonials = [
  {
    name: 'ISAIAH',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4wnmWhqpU5cam7A5kDczYs9rqi2VhCYT05uMke0GDFGMlCvY5XiE4gnOnK9jE4xieinQZQvURcCONZQ9EGCUdTpNNGXYTZDqZ4SMaHWImXVlH2NfkpBvgd_l0V2emWoVlGCj27irizWFqcrXmeaOeFbW15FdJS1Oak4oqA6QtTCoHGVuQkDeL_IS9d-XMok0lrQo5ITW-WMGDUPifT0mNZtbDORhCsh80qu5F0ScOd9TOJpE0ew5irm5KgaftS1iSM61iCjd5tBsg',
    headline: 'Youth pastor. $5K/month to $30K/month in 4 months + $55K PIF.',
    body: 'Quit his job, went all in, built a full team handling all fulfillment. Then closed a $55K paid-in-full deal on top of his best month ever.',
    gradient: null,
    initial: null,
  },
  {
    name: 'BEN',
    avatar: null,
    headline: 'Freelancer. $6K/month to $30K-$40K/month consistently. Best month: $75K.',
    body: "Clients kept dropping off and he couldn't break past the ceiling. Six months later he was stacking $30K to $40K months like clockwork. Over $500K in new deals in a year.",
    gradient: 'from-amber-400 to-amber-600',
    initial: 'B',
  },
  {
    name: 'MICHAEL',
    avatar: null,
    headline: '$27K PIF in 5 days. No ads.',
    body: 'Used the pitch deck templates and starter offer we built for him. Closed a $27K paid-in-full deal before he ever ran a single ad.',
    gradient: 'from-stone-400 to-stone-600',
    initial: 'M',
  },
  {
    name: 'LUKE',
    avatar: null,
    headline: 'Zero to $20K/month MRR in 1 month. Sold for $60K. Did it again.',
    body: 'Started from nothing. Built it, proved the system worked, sold the whole agency, then did the exact same thing with a new one.',
    gradient: 'from-yellow-500 to-yellow-700',
    initial: 'L',
  },
  {
    name: 'JAKE',
    avatar: null,
    headline: 'AI agency. $45K PIF. Same system, different service.',
    body: 'Proved the method works way beyond video. Same pitch structure. Same sales process. Different service. Same results.',
    gradient: 'from-orange-400 to-orange-600',
    initial: 'J',
  },
]

const ADDEVENT_ID = 'y3lyq8w28fgb'
const ADDEVENT_URL = `https://www.addevent.com/event/${ADDEVENT_ID}`

const interviewVideoKeys = [
  { key: 'interview1Id' as const, name: 'interview-1' },
  { key: 'interview2Id' as const, name: 'interview-2' },
  { key: 'interview3Id' as const, name: 'interview-3' },
]

export function ConfirmationPage() {
  const webinar = useWebinarDate()
  const page = useSanityPage('harpConfirmationPage')
  const videos = useSanityPage('videoLibrary')
  const [surveyOpen, setSurveyOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    trackFunnelPageView('webinar', location.pathname)
    flushPostHog()
  }, [location.pathname])

  // Inject Typeform SDK fresh each time the modal opens so the SDK always
  // runs *after* the data-tf-live div is in the DOM. Remove it on close so
  // the next open re-initialises from scratch.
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
      {/* ── Typeform Survey Modal ── */}
      <Modal isOpen={surveyOpen} onClose={() => setSurveyOpen(false)} size='lg'>
        <div className='p-5 pb-2 border-b border-white/8'>
          <h2 className='text-white font-black text-lg pr-8'>Quick Survey</h2>
          <p className='text-zinc-400 text-sm mt-0.5'>60 seconds — help Alex make the training relevant to you.</p>
        </div>
        <div className='h-[520px] sm:h-[580px]'>
          <div data-tf-live={TYPEFORM_ID} style={{ width: '100%', height: '100%' }} />
        </div>
      </Modal>

      {/* ── Hero with background image ── */}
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
            {/* Confirmed badge */}
            <div className='fade-in-up inline-flex items-center gap-2.5 bg-green-500/15 border border-green-500/25 px-4 py-2 rounded-full mb-7 backdrop-blur-md'>
              <span
                className='material-symbols-outlined text-green-400 text-[20px]'
                style={{ animation: 'checkPop 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.3s both', fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
              <span className='text-green-400 text-xs font-bold uppercase tracking-widest'>Registration Confirmed</span>
            </div>

            <h1 className='fade-in-up delay-1 text-3xl sm:text-5xl md:text-7xl font-black text-white leading-none tracking-tight mb-6'>
              {page.headline} <span className='text-gradient'>{page.headlineHighlight}</span>
            </h1>

            <p className='fade-in-up delay-2 text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed mb-8 font-light'>{page.subheadline}</p>

            {/* Event details pills */}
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
                  <p className='text-white font-bold text-sm'>Live Webinar</p>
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
              <span className='text-primary text-xs font-bold uppercase tracking-widest'>Watch Before {webinar.dayOfWeek}</span>
            </div>
            <h2 className='text-xl sm:text-2xl font-black text-white'>
              A Quick Message <span className='text-gradient'>From Alex</span>
            </h2>
            <p className='text-slate-400 mt-2 text-sm font-light'>What to expect, how to prepare, and how to get the most out of {webinar.dayOfWeek}.</p>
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
            Don't Forget <span className='text-gradient'>To:</span>
          </h2>
          <div className='grid sm:grid-cols-2 gap-5'>
            {/* Mark Calendar */}
            <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
              <div className='size-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/20'>
                <span className='material-symbols-outlined text-primary text-[26px]'>calendar_month</span>
              </div>
              <div className='flex-1'>
                <h3 className='font-black text-white mb-1'>Mark Your Calendar</h3>
                <p className='text-primary text-sm font-semibold mb-3'>{webinar.fullLabel}</p>
                <a
                  href={ADDEVENT_URL}
                  target='_blank'
                  rel='noopener'
                  className='inline-flex items-center gap-2 bg-primary/10 hover:bg-primary hover:text-background-dark border border-primary/30 hover:border-primary text-primary font-black px-5 py-2.5 rounded-xl text-sm transition-all uppercase tracking-wider'
                >
                  <span className='material-symbols-outlined text-[16px]'>calendar_add_on</span>
                  Add to Calendar
                </a>
              </div>
            </div>
            {/* Join Live Room */}
            <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
              <div className='size-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/20'>
                <span className='material-symbols-outlined text-primary text-[26px]'>videocam</span>
              </div>
              <div className='flex-1'>
                <h3 className='font-black text-white mb-1'>Join The Live Room</h3>
                <p className='text-zinc-400 text-sm mb-3'>Your private live access link</p>
                <a
                  href={LIVE_ROOM_URL}
                  target='_blank'
                  rel='noopener'
                  className='inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-colors uppercase tracking-wider'
                >
                  <span className='material-symbols-outlined text-[16px] text-primary'>videocam</span>
                  Join Room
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
                <span className='text-red-400 text-xs font-bold uppercase tracking-widest'>The Old Way</span>
              </div>
              <h3 className='text-xl sm:text-2xl font-black text-white mb-4'>Everyone Else Is Teaching the Old Way</h3>
              <div className='space-y-4 text-zinc-400 text-sm leading-relaxed'>
                <p>They sell you a course. 47 modules. A Facebook group. Maybe a weekly Q&amp;A if you're lucky. Then they disappear.</p>
                <p>
                  You're left alone trying to figure out what actually applies to YOUR business. No one builds anything for you. No one checks your ads. No one
                  rewrites your offer.
                </p>
                <p>You paid $5K-$10K and you're basically Googling how to implement what some guru told you on a pre-recorded video from 2022.</p>
              </div>
            </div>
            <div className='bg-primary/5 border border-primary/25 rounded-2xl p-7 sm:p-8'>
              <div className='inline-flex items-center gap-2 bg-primary/15 border border-primary/30 rounded-full px-3 py-1.5 mb-5'>
                <span className='material-symbols-outlined text-primary text-base'>check_circle</span>
                <span className='text-primary text-xs font-bold uppercase tracking-widest'>This Isn't That</span>
              </div>
              <h3 className='text-xl sm:text-2xl font-black mb-4'>
                <span className='text-gradient'>We Build It With You</span>
              </h3>
              <div className='space-y-4 text-zinc-400 text-sm leading-relaxed'>
                <p>
                  Alex's team doesn't just teach, they build alongside you. Your CRM gets set up by their tech team. Your ads get reviewed by their ads coach.
                  Your sales calls get broken down by their closer.
                </p>
                <p>You get a dedicated team of specialists, 4-5 live coaching calls every week, and a 12-month roadmap built for your specific situation.</p>
                <p>This is a done-with-you buildout, not a course you watch alone at midnight.</p>
              </div>
            </div>
          </div>

          <div className='text-center'>
            <h3 className='text-2xl sm:text-3xl font-black text-white mb-3'>
              The Actual <span className='text-gradient'>Step-by-Step Process</span>
            </h3>
            <p className='text-zinc-400 mb-8 max-w-xl mx-auto'>
              I'm going to walk you through all five steps live, and show you exactly how to apply each one to your agency.
            </p>
            <a
              href='#action-steps'
              className='btn-glow cta-btn inline-flex items-center justify-center font-black py-4 px-10 rounded-xl text-base uppercase tracking-wider shadow-xl shadow-primary/20'
            >
              Complete My 3 Steps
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
            Your <span className='text-gradient'>Action Plan</span>
          </h2>
          <p className='text-zinc-400 mb-8 font-light'>Three things. That's it. Do these before {webinar.dayOfWeek}.</p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {/* 01 — Survey */}
            <div className='flex flex-col p-7 bg-zinc-900 border border-white/8 rounded-2xl card-hover group'>
              <div className='flex justify-between items-start mb-6'>
                <span className='text-primary text-4xl font-black opacity-25 group-hover:opacity-100 transition-opacity leading-none'>01</span>
                <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors border border-primary/20'>
                  <span className='material-symbols-outlined'>assignment</span>
                </div>
              </div>
              <h3 className='text-xl font-black text-white mb-3'>Fill Out the Quick Survey</h3>
              <p className='text-zinc-400 text-sm leading-relaxed mb-7 flex-grow'>
                60 seconds. That's all it takes. This tells me where you're at right now, what's actually holding you back, and what you're trying to hit
                revenue-wise so I can make the training as relevant as possible to YOUR situation.
              </p>
              <button
                onClick={() => setSurveyOpen(true)}
                className='w-full py-3.5 bg-white/5 border border-white/10 text-white font-black rounded-xl hover:bg-primary hover:text-background-dark hover:border-primary transition-all text-sm uppercase tracking-wider'
              >
                Take Survey
              </button>
            </div>

            {/* 02 — Calendar */}
            <div className='flex flex-col p-7 bg-zinc-900 border border-white/8 rounded-2xl card-hover group'>
              <div className='flex justify-between items-start mb-6'>
                <span className='text-primary text-4xl font-black opacity-25 group-hover:opacity-100 transition-opacity leading-none'>02</span>
                <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors border border-primary/20'>
                  <span className='material-symbols-outlined'>calendar_add_on</span>
                </div>
              </div>
              <h3 className='text-xl font-black text-white mb-3'>Sync Your Calendar</h3>
              <p className='text-zinc-400 text-sm leading-relaxed mb-4 flex-grow'>
                We start on time. If you're 10 minutes late you're going to miss the part everyone talks about after. Just add it to your calendar now so you
                don't forget.
              </p>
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
                href={ADDEVENT_URL}
                target='_blank'
                rel='noopener'
                className='w-full py-3.5 bg-white/5 border border-white/10 text-white font-black rounded-xl hover:bg-primary hover:text-background-dark hover:border-primary transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2'
              >
                <span className='material-symbols-outlined text-[18px]'>calendar_add_on</span>
                Add to Calendar
              </a>
            </div>

            {/* 03 — Check Email */}
            <div className='flex flex-col p-7 bg-zinc-900 border border-white/8 rounded-2xl card-hover group'>
              <div className='flex justify-between items-start mb-6'>
                <span className='text-primary text-4xl font-black opacity-25 group-hover:opacity-100 transition-opacity leading-none'>03</span>
                <div className='size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors border border-primary/20'>
                  <span className='material-symbols-outlined'>mail</span>
                </div>
              </div>
              <h3 className='text-xl font-black text-white mb-3'>Check Your Email</h3>
              <p className='text-zinc-400 text-sm leading-relaxed mb-7 flex-grow'>
                I just sent you an email with your private access link for {webinar.dayOfWeek}. If you can't find it, check spam and promotions. Move it to your
                primary inbox so you don't miss it.
                <strong className='text-white'> That link is how you get in.</strong>
              </p>
              <button
                onClick={openEmailProvider}
                className='w-full py-3.5 bg-white/5 border border-white/10 text-white font-black rounded-xl hover:bg-primary hover:text-background-dark hover:border-primary transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2'
              >
                <span className='material-symbols-outlined text-[16px]'>open_in_new</span>
                Check Inbox Now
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
            Got Questions? I Got <span className='text-gradient'>Answers.</span>
          </h2>
          <p className='text-zinc-400 mb-10 font-light'>Watch Alex answer the most common questions directly.</p>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-10 sm:mb-12'>
            {faqVideosMeta.map(v => (
              <div key={v.key} className='bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
                <h3 className='font-black text-white mb-1'>{v.title}</h3>
                <p className='text-zinc-400 text-sm leading-relaxed mb-4'>{v.desc}</p>
                <div className='rounded-xl overflow-hidden border border-white/8'>
                  <WistiaPlayer mediaId={videos[v.key]} name={v.name} />
                </div>
              </div>
            ))}
          </div>

          {/* Text FAQ Accordions */}
          <div className='space-y-3'>
            {textFaqs.map(faq => (
              <details key={faq.q} className='group bg-zinc-900 border border-white/8 rounded-2xl'>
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
            Real <span className='text-gradient'>Results</span>
          </h2>
          <p className='text-zinc-400 mb-8 font-light'>See who else made the smart move.</p>

          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {testimonials.map(t => (
              <div key={t.name} className='bg-zinc-900 p-6 rounded-2xl border border-white/8 card-hover'>
                <div className='flex items-center gap-3 mb-4'>
                  {t.avatar ? (
                    <div className='size-11 rounded-full bg-zinc-700 overflow-hidden'>
                      <img alt={t.name} className='w-full h-full object-cover' src={t.avatar} />
                    </div>
                  ) : (
                    <div className={`size-11 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-background-dark font-black`}>
                      {t.initial}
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

            {/* Urgency CTA card */}
            <div className='bg-primary/[0.06] border border-primary/20 rounded-2xl p-6 flex flex-col justify-between card-hover'>
              <div>
                <div className='flex items-center gap-2 mb-3'>
                  <span className='text-xl'>⚠️</span>
                  <p className='text-gradient font-black'>Attend Live to Get Bonuses</p>
                </div>
                <p className='text-zinc-400 text-sm leading-relaxed mb-4'>
                  The <strong className='text-white'>$497 bonus bundle</strong> and Live Q&A are only available to live attendees.
                </p>
              </div>
              <a href='#action-steps' className='btn-glow cta-btn font-black py-3 rounded-xl text-sm text-center block mt-2 uppercase tracking-wider'>
                Complete My 3 Steps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Video Testimonials ── */}
      <section className='py-12 sm:py-16 reveal'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-4xl font-black text-white mb-2'>
            Check out these agency owner <span className='text-gradient'>interviews...</span>
          </h2>
          <p className='text-zinc-400 mb-6 font-light'>Real agency owners sharing their results with The Harp Media Method.</p>
          <div className='grid md:grid-cols-3 gap-5'>
            {interviewVideoKeys.map(v => (
              <div key={v.key} className='embed-shell'>
                <WistiaPlayer mediaId={videos[v.key]} name={v.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Screenshot Proof Wall ── */}
      <section className='py-12 sm:py-16 bg-black/20 relative'>
        <div className='section-glow w-[500px] h-[500px] -top-24 -right-24' />
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <div className='mb-6 sm:mb-8'>
            <h2 className='text-2xl sm:text-4xl font-black text-white'>
              More <span className='text-gradient'>Proof.</span>
            </h2>
            <p className='text-zinc-400 mt-1 text-sm font-light'>Real results, straight from the feed.</p>
          </div>
          <LiquidGlassProofGallery className='mt-0' />
        </div>
      </section>

      {/* ── What You'll Learn ── */}
      <section className='py-12 sm:py-16 bg-black/20 reveal relative'>
        <div className='section-glow w-[450px] h-[450px] top-0 left-1/2 -translate-x-1/2' />
        <div className='max-w-4xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl font-black text-white mb-2'>
            What You'll <span className='text-gradient'>Learn Live</span>
          </h2>
          <p className='text-zinc-400 mb-8 font-light'>Here's what we're covering on {webinar.dayOfWeek}.</p>
          <div className='grid sm:grid-cols-2 gap-4'>
            {[
              { icon: 'extension', text: 'How to craft an offer clients actually want to buy' },
              { icon: 'group', text: 'How to land clients without running a single ad' },
              { icon: 'ads_click', text: 'The ad system with a 100% hit rate across 200+ agencies' },
              { icon: 'handshake', text: 'How to close $5K-$15K deals without being salesy' },
              { icon: 'tune', text: 'How to hire and build a team that runs without you' },
              { icon: 'timeline', text: 'The honest 30/60/90 day timeline to $30K months' },
            ].map(item => (
              <div key={item.icon} className='flex items-start gap-4 p-5 bg-zinc-900/50 border border-white/8 rounded-2xl'>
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
