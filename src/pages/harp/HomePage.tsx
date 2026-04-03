import { useEffect, useRef, useState } from 'react'
import { useOutletContext } from 'react-router'
import { config } from '@/config'
import { OptInForm } from '@/components/forms/OptInForm'
import { CountdownTimer } from '@/components/ui/CountdownTimer'
import { useWebinarDate } from '@/hooks/useWebinarDate'

/* ─── SVG icons for benefit cards ─── */
const PuzzleIcon = () => (
  <svg className='size-7 text-primary' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M14.25 6.087c0-.355.313-.75.694-.75h.012c.381 0 .694.395.694.75v0c0 .355-.313.75-.694.75h-.012c-.381 0-.694-.395-.694-.75v0zM10 19.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 0v-3m0 0a4.5 4.5 0 01-4.5-4.5M10 16.5a4.5 4.5 0 004.5-4.5M10 16.5V10m4.5 2a4.5 4.5 0 01-4.5 4.5m4.5-4.5V6.5a2 2 0 00-2-2h-1a2 2 0 00-2 2V12m0 0a4.5 4.5 0 01-4.5 4.5M10 12V6.5a2 2 0 00-2-2H7a2 2 0 00-2 2v5.586'
    />
  </svg>
)
const DollarCircleIcon = () => (
  <svg className='size-7 text-primary' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    />
  </svg>
)
const ChartIcon = () => (
  <svg className='size-7 text-primary' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z'
    />
  </svg>
)
const PeopleIcon = () => (
  <svg className='size-7 text-primary' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z'
    />
  </svg>
)
const SlidersIcon = () => (
  <svg className='size-7 text-primary' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75'
    />
  </svg>
)
const ClockIcon = () => (
  <svg className='size-7 text-primary' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
    <path strokeLinecap='round' strokeLinejoin='round' d='M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z' />
  </svg>
)

const benefits = [
  {
    icon: <PuzzleIcon />,
    title: 'The Offer Fix',
    desc: "Most agencies sell the wrong thing the wrong way. We'll recraft your offer so it sells itself — higher ticket, better margins, easier fulfillment.",
  },
  {
    icon: <DollarCircleIcon />,
    title: 'Land Clients Without Ads',
    desc: "The exact outreach playbook that's working right now to land $3K-$10K/month retainers without spending a dollar on ads.",
  },
  {
    icon: <ChartIcon />,
    title: 'The 100% Hit Rate Ads System',
    desc: 'Once organic is flowing, we turn on paid. The ad system that has a 100% hit rate across 200+ agencies — every single one got clients.',
    badge: '100% Hit Rate',
  },
  {
    icon: <PeopleIcon />,
    title: 'Close Without Being Weird',
    desc: 'The sales framework that closed $27K in 5 days — no scripts, no pressure, no weird NLP tricks. Just a real conversation that converts.',
  },
  {
    icon: <SlidersIcon />,
    title: 'Exit the Day-to-Day',
    desc: "The hiring playbook to bring on editors, project managers, and account managers so you're not doing everything yourself.",
  },
  {
    icon: <ClockIcon />,
    title: 'The Honest Timeline',
    desc: "30 days: first clients from free methods. 60 days: ads running, pipeline full. 90 days: team handling fulfillment, you're stepping back.",
  },
]

const testimonials = [
  {
    name: 'ISAIAH',
    tagline: 'Youth pastor. $5K/month to $30K/month in 4 months + $55K PIF.',
    text: 'Quit his job, went all in, built a full team handling all fulfillment. Then closed a $55K paid-in-full deal on top of his best month ever.',
    type: 'Video Production',
    result: '$55K PIF',
    avatar: (
      <img
        alt='Isaiah'
        className='w-full h-full object-cover'
        src='https://lh3.googleusercontent.com/aida-public/AB6AXuD4wnmWhqpU5cam7A5kDczYs9rqi2VhCYT05uMke0GDFGMlCvY5XiE4gnOnK9jE4xieinQZQvURcCONZQ9EGCUdTpNNGXYTZDqZ4SMaHWImXVlH2NfkpBvgd_l0V2emWoVlGCj27irizWFqcrXmeaOeFbW15FdJS1Oak4oqA6QtTCoHGVuQkDeL_IS9d-XMok0lrQo5ITW-WMGDUPifT0mNZtbDORhCsh80qu5F0ScOd9TOJpE0ew5irm5KgaftS1iSM61iCjd5tBsg'
      />
    ),
  },
  {
    name: 'BEN',
    tagline: 'Freelancer. $6K/month to $30K-$40K/month consistently. Best month: $75K.',
    text: "Clients kept dropping off and he couldn't break past the ceiling. Six months later he was stacking $30K to $40K months like clockwork. Over $500K in new deals in a year.",
    type: 'Creative Agency',
    result: '$500K+ / yr',
    avatar: (
      <span className='size-full rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-background-dark font-black text-lg'>
        B
      </span>
    ),
  },
  {
    name: 'MICHAEL',
    tagline: '$27K PIF in 5 days. No ads.',
    text: 'Used the pitch deck templates and starter offer we built for him. Closed a $27K paid-in-full deal before he ever ran a single ad.',
    type: 'Media Company',
    result: '$27K in 5 days',
    avatar: (
      <span className='size-full rounded-full bg-gradient-to-br from-stone-400 to-stone-600 flex items-center justify-center text-white font-black text-lg'>
        M
      </span>
    ),
  },
  {
    name: 'LUKE',
    tagline: 'Zero to $20K/month MRR in 1 month. Sold for $60K. Did it again.',
    text: 'Started from nothing. Built it, proved the system worked, sold the whole agency, then did the exact same thing with a new one.',
    type: 'Video Agency',
    result: 'Sold for $60K',
    avatar: (
      <span className='size-full rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center text-background-dark font-black text-lg'>
        L
      </span>
    ),
  },
  {
    name: 'JAKE',
    tagline: 'AI agency. $45K PIF. Same system, different service.',
    text: 'Proved the method works way beyond video. Same pitch structure. Same sales process. Different service. Same results.',
    type: 'AI Agency',
    result: '$45K PIF',
    avatar: (
      <span className='size-full rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-background-dark font-black text-lg'>
        J
      </span>
    ),
  },
]

export function HomePage() {
  const { openRegModal } = useOutletContext<{ openRegModal: () => void }>()
  const webinar = useWebinarDate()

  return (
    <>
      {/* ════════════════════ HERO ════════════════════ */}
      <section className='relative pt-8 sm:pt-14 pb-16 sm:pb-24 overflow-hidden'>
        <div className='section-glow w-[600px] h-[600px] -top-32 -left-32' />
        <div className='section-glow w-[500px] h-[500px] -bottom-24 -right-24 opacity-[0.04]' />

        <div className='max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start'>
          {/* Left column */}
          <div>
            <div className='fade-in-up inline-flex items-center gap-2 bg-primary/10 border border-primary/25 rounded-full px-4 py-1.5 mb-6'>
              <span className='size-2 rounded-full bg-primary animate-pulse' />
              <span className='text-primary text-xs font-bold uppercase tracking-widest'>Free Live Training</span>
            </div>

            <h1 className='fade-in-up delay-1 text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.1] mb-5'>
              How Agency Owners Are Scaling From <span className='text-gradient'>$5K to $30K+</span> Months Using a System That Runs Without Them
            </h1>

            <p className='fade-in-up delay-2 text-zinc-400 text-base sm:text-lg leading-relaxed mb-6 max-w-xl'>
              Join the live training where I'll break down the exact 5-step system behind{' '}
              <span className='text-primary font-semibold'>200+ agency transformations</span> — and show you how to install it in your business this month.
            </p>

            {/* Pills */}
            <div className='fade-in-up delay-3 flex flex-wrap gap-3 mb-6'>
              <div className='flex items-center gap-2 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm'>
                <span className='material-symbols-outlined text-primary text-base'>calendar_today</span>
                <span className='text-white font-bold'>{webinar.dateLabel}</span>
              </div>
              <div className='flex items-center gap-2 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm'>
                <span className='material-symbols-outlined text-primary text-base'>schedule</span>
                <span className='text-white font-bold'>
                  {webinar.timeLabel} {webinar.timezoneLabel}
                </span>
              </div>
              <div className='flex items-center gap-2 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm'>
                <span className='material-symbols-outlined text-primary text-base'>group</span>
                <span className='text-white font-bold'>Limited to 500</span>
              </div>
            </div>

            <div className='fade-in-up delay-4 max-w-md'>
              <CountdownTimer />
            </div>
          </div>

          {/* Right column — registration card */}
          <div className='fade-in-up delay-2 relative bg-zinc-900/80 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50'>
            {/* Gold accent bar */}
            <div className='h-1 w-full bg-primary' />
            <div className='p-6 sm:p-8'>
              {/* Badge */}
              <div className='flex justify-center mb-4'>
                <span className='inline-flex items-center gap-1.5 bg-red-950/30 border border-red-800/40 rounded-full px-3 py-1 text-xs font-bold text-red-400 uppercase tracking-wider'>
                  <span className='size-1.5 rounded-full bg-red-500 animate-pulse' />
                  Limited to 500 Attendees
                </span>
              </div>

              <h2 className='text-2xl font-black text-white text-center mb-1'>Secure Your Spot</h2>
              <p className='text-primary text-sm font-bold text-center mb-6'>{webinar.fullLabel}</p>

              <OptInForm variant='harp-webinar' webhookUrl={config.zapier.harpWebinarWebhook} redirectPath='/confirmation' />

              {/* Trust row */}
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

      {/* ════════════════════ PROBLEM ════════════════════ */}
      <section className='py-16 sm:py-24 bg-black/20 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-24 -left-24' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <div className='grid md:grid-cols-2 gap-6 mb-12'>
            {/* Old Way */}
            <div className='bg-red-950/20 border border-red-900/25 rounded-2xl p-7 sm:p-8'>
              <div className='inline-flex items-center gap-2 bg-red-900/30 border border-red-800/40 rounded-full px-3 py-1.5 mb-5'>
                <span className='material-symbols-outlined text-red-400 text-base'>close</span>
                <span className='text-red-400 text-xs font-bold uppercase tracking-widest'>The Old Way</span>
              </div>
              <h3 className='text-xl sm:text-2xl font-black text-white mb-4'>Everyone Else Is Teaching the Old Way</h3>
              <div className='space-y-4 text-zinc-400 text-sm leading-relaxed'>
                <p>They sell you a course. 47 modules. A Facebook group. Maybe a weekly Q&A if you're lucky. Then they disappear.</p>
                <p>
                  You're left alone trying to figure out what actually applies to YOUR business. No one builds anything for you. No one checks your ads. No one
                  rewrites your offer.
                </p>
                <p>You paid $5K-$10K and you're basically Googling how to implement what some guru told you on a pre-recorded video from 2022.</p>
              </div>
            </div>
            {/* New Way */}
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
                  Alex's team doesn't just teach — they build alongside you. Your CRM gets set up by their tech team. Your ads get reviewed by their ads coach.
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
              I'm going to walk you through all five steps live — and show you exactly how to apply each one to your agency.
            </p>
            <button
              onClick={openRegModal}
              className='btn-glow cta-btn font-black py-4 px-10 rounded-xl text-base uppercase tracking-wider shadow-xl shadow-primary/20'
            >
              Save My Spot for {webinar.dayOfWeek}
              <span className='material-symbols-outlined text-[18px] ml-1 align-middle'>arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════ BENEFITS ════════════════════ */}
      <section className='py-16 sm:py-24 reveal relative'>
        <div className='section-glow w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-black text-white mb-3'>
              Here's What You're <span className='text-gradient'>Getting Live</span>
            </h2>
            <p className='text-zinc-400 max-w-2xl mx-auto'>
              If you're stuck at $5K months, burning out doing everything yourself, and wondering if it's even possible to break through — this training is the
              answer.
            </p>
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {benefits.map((b, i) => (
              <div key={i} className='benefits-glass rounded-2xl p-7 relative overflow-hidden group'>
                {/* Glow blob */}
                <div className='absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary opacity-[0.04] blur-[50px] group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none' />
                {b.badge && (
                  <span className='absolute top-4 right-4 bg-primary/15 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full'>
                    {b.badge}
                  </span>
                )}
                <div className='mb-5'>{b.icon}</div>
                <h3 className='text-lg font-black text-white mb-2'>{b.title}</h3>
                <p className='text-zinc-400 text-sm leading-relaxed'>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ BONUSES ════════════════════ */}
      <section className='py-16 sm:py-24 reveal relative'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <div className='bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 rounded-2xl overflow-hidden relative'>
            <div className='h-1 w-full bg-primary' />
            <div className='p-8 sm:p-12 grid md:grid-cols-2 gap-10 items-center'>
              {/* Left — bonus list */}
              <div>
                <p className='text-primary text-xs font-bold uppercase tracking-widest mb-3'>Live Attendee Bonuses</p>
                <h2 className='text-2xl sm:text-3xl font-black text-white mb-8'>
                  Show Up Live. <span className='text-gradient'>Get Everything.</span>
                </h2>
                <div className='space-y-6'>
                  {[
                    {
                      icon: 'route',
                      title: 'The $0-$30K Roadmap',
                      desc: 'The exact 12-month buildout plan our top performers follow. Step by step, month by month.',
                    },
                    {
                      icon: 'menu_book',
                      title: 'Outreach Playbook',
                      desc: 'The word-for-word scripts and templates that land $3K-$10K retainers without ads.',
                    },
                    { icon: 'forum', title: 'Live Q&A With Alex', desc: 'Ask anything. Get a real answer. No pre-recorded nonsense.' },
                  ].map(bonus => (
                    <div key={bonus.icon} className='flex items-start gap-4'>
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
              {/* Right — value counter */}
              <BonusCounter />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ MID CTA ════════════════════ */}
      <section className='py-10 sm:py-14 reveal'>
        <div className='text-center'>
          <button
            onClick={openRegModal}
            className='btn-glow cta-btn font-black py-4 px-10 rounded-xl text-base uppercase tracking-wider shadow-xl shadow-primary/20'
          >
            Claim Your Spot for {webinar.shortLabel}
            <span className='material-symbols-outlined text-[18px] ml-1 align-middle'>arrow_forward</span>
          </button>
        </div>
      </section>

      {/* ════════════════════ INSTRUCTOR ════════════════════ */}
      <section className='py-16 sm:py-24 bg-black/20 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-20 -right-20' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <p className='text-primary text-xs font-bold uppercase tracking-widest mb-3'>The Instructor</p>
          <h2 className='text-3xl sm:text-4xl font-black text-white mb-10'>Alex Harp</h2>

          <div className='grid md:grid-cols-2 gap-10 items-start'>
            {/* Photo */}
            <div className='relative'>
              <img src='/assets/about_photo.jpg' alt='Alex Harp' className='rounded-2xl border border-white/10 w-full object-cover' />
              {/* Earnings tag */}
              <div className='absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md border border-primary/25 rounded-xl px-4 py-3 flex items-center gap-3'>
                <span className='material-symbols-outlined text-primary text-lg'>trending_up</span>
                <div>
                  <p className='text-[10px] text-zinc-500 uppercase font-bold tracking-widest'>Revenue Helped Generate</p>
                  <p className='text-primary font-black text-lg'>~$5M+</p>
                </div>
              </div>
            </div>
            {/* Bio */}
            <div className='space-y-5 text-zinc-400 text-sm leading-relaxed'>
              <p>
                Alex started as a videographer doing celebrity shoots and music videos. He worked with names most people would recognize — and from the outside,
                it looked like he'd made it.
              </p>
              <p>
                But behind the scenes, he was broke. Inconsistent income. No systems. No predictable way to get clients. He hit rock bottom — personally and
                financially.
              </p>
              <p>
                So he rebuilt everything from scratch. Not with more hustle. With systems. He built an offer that sold itself. Built an outreach system that
                landed clients without ads. Built an ad machine that scaled once he was ready. Built a team so he wasn't doing it all alone.
              </p>
              <p>
                Within months, he was at <strong className='text-white'>$75K months</strong>. Then <strong className='text-white'>$100K months</strong>. Then he
                started teaching other agency owners to do the same thing.
              </p>
              <p>
                Today, the Harp Media Method has helped <strong className='text-white'>200+ agency owners</strong> scale — across video, content, social media,
                AI, web dev, and every other service type you can think of.
              </p>
            </div>
          </div>

          {/* Blockquote */}
          <blockquote className='mt-12 border-l-4 border-primary/40 pl-6 py-2 max-w-3xl'>
            <p className='text-zinc-300 text-lg italic leading-relaxed'>
              "I don't teach theory. Everything I show you is something I built, tested, and used to scale my own business first — and then helped 200+ others
              do the same."
            </p>
            <p className='text-primary font-bold mt-3'>— Alex Harp</p>
          </blockquote>

          <div className='mt-10 text-center'>
            <button
              onClick={openRegModal}
              className='btn-glow cta-btn font-black py-4 px-10 rounded-xl text-base uppercase tracking-wider shadow-xl shadow-primary/20'
            >
              Train With Alex Live This {webinar.dayOfWeek}
              <span className='material-symbols-outlined text-[18px] ml-1 align-middle'>arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════ TESTIMONIALS ════════════════════ */}
      <section className='py-16 sm:py-24 bg-zinc-950/50 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-24 -left-24' />
        <div className='section-glow w-[500px] h-[500px] -bottom-24 -right-24' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-black text-white mb-3'>
              These Are <span className='text-gradient'>Real People.</span> Not Actors.
            </h2>
            <p className='text-zinc-400 max-w-xl mx-auto'>Real agency owners. Real results. Real timelines. No cherry-picking.</p>
          </div>

          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
            {testimonials.map(t => (
              <div key={t.name} className='bg-zinc-900 p-6 rounded-2xl border border-white/8 card-hover flex flex-col'>
                {/* Stars */}
                <div className='text-primary text-xs mb-4'>{'★'.repeat(5)}</div>
                <h4 className='font-black text-white mb-0.5'>{t.name}</h4>
                <p className='text-primary text-sm font-semibold mb-3'>{t.tagline}</p>
                <p className='text-zinc-400 text-sm leading-relaxed flex-grow'>{t.text}</p>
                {/* Bottom row */}
                <div className='flex items-center justify-between mt-5 pt-4 border-t border-white/8'>
                  <div className='flex items-center gap-2.5'>
                    <div className='size-8 rounded-full overflow-hidden bg-zinc-700'>{t.avatar}</div>
                    <span className='text-zinc-500 text-xs font-medium'>{t.type}</span>
                  </div>
                  <span className='bg-green-950/40 border border-green-800/30 text-green-400 text-[11px] font-bold px-2.5 py-1 rounded-full'>{t.result}</span>
                </div>
              </div>
            ))}

            {/* Aggregate card */}
            <div className='bg-primary/6 border border-primary/20 rounded-2xl p-6 flex flex-col justify-between card-hover'>
              <div>
                <h3 className='text-4xl font-black text-gradient mb-2'>200+</h3>
                <p className='text-white font-black mb-2'>Agency Transformations</p>
                <p className='text-zinc-400 text-sm leading-relaxed mb-5'>
                  Video, content, social media, AI, web dev — the system works across every service type.
                </p>
                {/* Avatar stack */}
                <div className='flex -space-x-2 mb-4'>
                  {[
                    'from-amber-400 to-amber-600',
                    'from-stone-400 to-stone-600',
                    'from-yellow-500 to-yellow-700',
                    'from-orange-400 to-orange-600',
                    'from-emerald-400 to-emerald-600',
                  ].map((g, i) => (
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
              <button onClick={openRegModal} className='btn-glow cta-btn font-black py-3 rounded-xl text-sm text-center block w-full uppercase tracking-wider'>
                Join Them on {webinar.dayOfWeek}
              </button>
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
            This Training Is <span className='text-gradient'>Happening Once.</span>
            <br />
            Live. This <span className='text-gradient'>{webinar.dayOfWeek}.</span>
          </h2>
          <p className='text-zinc-400 text-lg mb-8 max-w-xl mx-auto'>
            500 seats. One live session. Every system, framework, and template you need to scale — handed to you for free.
          </p>
          <button
            onClick={openRegModal}
            className='btn-glow cta-btn font-black py-5 px-12 rounded-xl text-lg uppercase tracking-wider shadow-xl shadow-primary/20'
          >
            I'm In — Save My Spot
            <span className='material-symbols-outlined text-[20px] ml-1 align-middle'>arrow_forward</span>
          </button>
          <p className='text-zinc-500 text-xs mt-5'>100% free. No credit card required. No spam. Ever.</p>
        </div>
      </section>
    </>
  )
}

/* ─── Bonus Counter Sub-component ─── */
function BonusCounter() {
  const ref = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // On mobile, show final state immediately
    const isMobile = window.innerWidth < 768
    if (isMobile) {
      setCount(1497)
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
          let start = 0
          const end = 1497
          const duration = 1200
          const startTime = performance.now()
          function step(now: number) {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            start = Math.floor(eased * end)
            setCount(start)
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className='flex flex-col items-center justify-center text-center'>
      <div className='bg-black/40 border border-primary/20 rounded-2xl p-8 sm:p-10 w-full max-w-sm'>
        <p className='text-zinc-500 text-xs font-bold uppercase tracking-widest mb-3'>Total Bonus Value</p>
        <div className='relative inline-block mb-4'>
          <span className={`text-5xl sm:text-6xl font-black text-zinc-500 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
            ${count.toLocaleString()}
          </span>
          {/* Strikethrough */}
          <span className={`bonus-strike-wrap ${visible ? 'visible' : ''} absolute left-0 right-0 top-1/2 -translate-y-1/2`}>
            <span className={`bonus-strike-line ${visible ? 'active' : ''}`} />
          </span>
        </div>
        <div className={`transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '1s' }}>
          <p className='text-green-400 font-black text-xl mb-1'>FREE</p>
          <p className='text-zinc-400 text-sm'>for Live Attendees</p>
        </div>
      </div>
    </div>
  )
}
