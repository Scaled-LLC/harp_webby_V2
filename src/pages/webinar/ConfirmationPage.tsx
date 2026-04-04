import { config } from '@/config'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { useWebinarDate } from '@/hooks/useWebinarDate'

const faqVideos = [
  {
    id: 'o4bsd6z5ts',
    title: '"What is the Harp Media Method?"',
    desc: 'The 5-step system Alex built after scaling from $5K to $75K months — plugged into 200+ agencies across every service type.',
  },
  {
    id: 'di63b46a43',
    title: '"Can\'t I Just Figure This Out On My Own?"',
    desc: "Yeah, you CAN figure it out yourself... The question is how long is that going to take you and how much is it going to cost you while you're figuring it out.",
  },
  {
    id: 'kb76xoi0bv',
    title: '"How much time does this actually take?"',
    desc: '5-7 hrs/week in month one. By 90 days most people are stepping back from operations.',
  },
  {
    id: 'ibmddtosgk',
    title: '"I\'m not a videographer. Does this work for my agency?"',
    desc: 'Jake closed a $45K deal for his AI agency with this exact system. Social media, paid ads, content — it all works.',
  },
  {
    id: 'mcx5uzj31w',
    title: '"Can I actually get past $10K months?"',
    desc: "Ben hit $75K in a single month. Luke hit $20K MRR in month one. That's literally what we do.",
  },
  {
    id: 'k4mcj0l8m1',
    title: '"Who Is This For?"',
    desc: "Agency owners at any stage. Stuck at $5K-$10K or doing $20K+ but can't get out of the weeds — this is built for you.",
  },
]

const interviewVideos = ['07glrx95lp', 'uflp867pdl', 'i7dwts84ut']

export function ConfirmationPage() {
  const webinar = useWebinarDate()

  return (
    <>
      {/* ── Hero ── */}
      <section className='relative py-16 sm:py-24 overflow-hidden'>
        <div className='absolute w-[500px] h-[500px] rounded-full bg-primary opacity-[0.06] blur-[140px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none' />
        <div className='max-w-3xl mx-auto px-4 sm:px-6 text-center relative'>
          {/* Check animation */}
          <div className='fade-in-up mb-8'>
            <div
              className='mx-auto size-24 rounded-full bg-green-500/15 border-2 border-green-500/40 flex items-center justify-center'
              style={{ animation: 'checkPop 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.3s both' }}
            >
              <span className='material-symbols-outlined text-green-400 text-5xl' style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
          </div>

          <h1 className='fade-in-up delay-1 text-3xl sm:text-5xl font-black text-white mb-3'>
            You're In! <span className='text-gradient'>Registration Confirmed</span>
          </h1>

          <p className='fade-in-up delay-2 text-zinc-400 text-lg max-w-xl mx-auto mb-6'>
            You're officially registered for the live training. Check your email for your private access link and calendar invite.
          </p>

          {/* Inbox prompt */}
          <div className='fade-in-up delay-2 inline-flex items-center gap-2.5 bg-primary/10 border border-primary/25 rounded-full px-5 py-2.5 mb-8'>
            <span className='material-symbols-outlined text-primary text-lg'>inbox</span>
            <span className='text-primary text-sm font-bold uppercase tracking-widest'>Check Your Inbox</span>
          </div>

          {/* Event details pills */}
          <div className='fade-in-up delay-3 flex flex-wrap justify-center gap-4'>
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
                <p className='text-white font-bold text-sm'>7:00 PM EST</p>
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
            <WistiaPlayer mediaId='ac8ihrfz73' />
          </div>
        </div>
      </section>

      {/* ── Action Cards ── */}
      <div className='bg-black/20 border-b border-white/8 relative'>
        <div className='section-glow w-[400px] h-[400px] top-1/2 -translate-y-1/2 -right-20' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6 py-10'>
          <h2 className='text-2xl font-black text-white mb-6'>
            Don't Forget <span className='text-gradient'>To:</span>
          </h2>
          <div className='grid sm:grid-cols-2 gap-5'>
            {/* Check Email */}
            <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
              <div className='size-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/20'>
                <span className='material-symbols-outlined text-primary text-[26px]'>mail</span>
              </div>
              <div className='flex-1'>
                <h3 className='font-black text-white mb-1'>Check Your Email</h3>
                <p className='text-zinc-400 text-sm mb-3'>
                  Your private access link is in your inbox. Check spam/promotions if you don't see it.
                  <strong className='text-white'> That link is how you get in.</strong>
                </p>
                <button
                  onClick={() => window.open('https://mail.google.com', '_blank')}
                  className='inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-colors uppercase tracking-wider'
                >
                  <span className='material-symbols-outlined text-[16px] text-primary'>open_in_new</span>
                  Check Inbox Now
                </button>
              </div>
            </div>
            {/* Add to Calendar */}
            <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
              <div className='size-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 border border-primary/20'>
                <span className='material-symbols-outlined text-primary text-[26px]'>calendar_month</span>
              </div>
              <div className='flex-1'>
                <h3 className='font-black text-white mb-1'>Mark Your Calendar</h3>
                <p className='text-primary text-sm font-semibold mb-3'>{webinar.fullLabel}</p>
                <button
                  onClick={() => {
                    const isoStart = webinar.date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
                    const endDate = new Date(webinar.timestamp + 2 * 3600000)
                    const isoEnd = endDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
                    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Harp Media Method - Live Training')}&dates=${isoStart}/${isoEnd}&details=${encodeURIComponent('Live training with Alex Harp')}`
                    window.open(gcalUrl, '_blank')
                  }}
                  className='inline-flex items-center gap-2 bg-primary/10 hover:bg-primary hover:text-background-dark border border-primary/30 hover:border-primary text-primary font-black px-5 py-2.5 rounded-xl text-sm transition-all uppercase tracking-wider'
                >
                  <span className='material-symbols-outlined text-[16px]'>calendar_add_on</span>
                  Add to Calendar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQ Videos ── */}
      <section className='py-12 sm:py-16 bg-black/20 reveal relative'>
        <div className='section-glow w-[500px] h-[500px] -top-20 -left-24' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl font-black text-white mb-2'>
            Got Questions? I Got <span className='text-gradient'>Answers.</span>
          </h2>
          <p className='text-zinc-400 mb-10 font-light'>Watch Alex answer the most common questions directly.</p>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6'>
            {faqVideos.map(v => (
              <div key={v.id} className='bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 card-hover'>
                <h3 className='font-black text-white mb-1'>{v.title}</h3>
                <p className='text-zinc-400 text-sm leading-relaxed mb-4'>{v.desc}</p>
                <div className='rounded-xl overflow-hidden border border-white/8'>
                  <WistiaPlayer mediaId={v.id} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Video Testimonials ── */}
      <section className='py-12 sm:py-16 reveal'>
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-3xl font-black text-white mb-2'>Check out these agency owner interviews...</h2>
          <p className='text-zinc-400 mb-6 font-light'>Real agency owners sharing their results with The Harp Media Method.</p>
          <div className='grid md:grid-cols-3 gap-5'>
            {interviewVideos.map(id => (
              <div key={id} className='embed-shell'>
                <WistiaPlayer mediaId={id} />
              </div>
            ))}
          </div>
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
