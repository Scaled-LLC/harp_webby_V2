import { PuzzleIcon, DollarCircleIcon, ChartIcon, PeopleIcon, SlidersIcon, ClockIcon } from '@/components/icons/BenefitIcons'

export const benefits = [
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

export const testimonials = [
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
        loading='lazy'
        decoding='async'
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

export const bonuses = [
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
]
