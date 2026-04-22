import type { SanityPageMap } from './types'
import { config } from '@/config'
import { createLogger } from '@/utils/logger'

const log = createLogger('Sanity')

const cache = new Map<string, unknown>()

let _resolve: () => void
export const prefetchReady = new Promise<void>(resolve => {
  _resolve = resolve
})

// Detect Sanity Presentation Tool iframe context — editors get fresh + stega'd strings
const isPreview = typeof window !== 'undefined' && window.self !== window.top

// Default fallback values so site never breaks if CMS is down
const DEFAULTS: SanityPageMap = {
  harpHomePage: {
    heroBadgeLabel: 'Free Live Training',
    headline: 'How Agency Owners Are Scaling From',
    headlineHighlight: '$5K to $30K+',
    headlineAfter: 'Months Using a System That Runs Without Them',
    subheadline:
      'The exact framework behind 200+ agency transformations... from offer restructuring to predictable client acquisition to fully removing yourself from operations.',
    heroLimitPillLabel: 'Limited to 500',
    heroMobileCtaText: 'Claim Your Free Spot',
    regCardBadge: 'Limited to 500 Attendees',
    regCardTitle: 'Secure Your Spot',
    benefitsHeading: "Here's What You're",
    benefitsHeadingHighlight: 'Getting Live',
    benefitsSubheading:
      "If you're stuck at $5K months, burning out doing everything yourself, and wondering if it's even possible to break through — this training is the answer.",
    benefits: [
      {
        icon: 'puzzle',
        title: 'The Offer Fix',
        desc: "Most agencies sell the wrong thing the wrong way. We'll recraft your offer so it sells itself — higher ticket, better margins, easier fulfillment.",
      },
      {
        icon: 'dollar',
        title: 'Land Clients Without Ads',
        desc: "The exact outreach playbook that's working right now to land $3K-$10K/month retainers without spending a dollar on ads.",
      },
      {
        icon: 'chart',
        title: 'The 100% Hit Rate Ads System',
        desc: 'Once organic is flowing, we turn on paid. The ad system that has a 100% hit rate across 200+ agencies — every single one got clients.',
        badge: '100% Hit Rate',
      },
      {
        icon: 'people',
        title: 'Close Without Being Weird',
        desc: 'The sales framework that closed $27K in 5 days — no scripts, no pressure, no weird NLP tricks. Just a real conversation that converts.',
      },
      {
        icon: 'sliders',
        title: 'Exit the Day-to-Day',
        desc: "The hiring playbook to bring on editors, project managers, and account managers so you're not doing everything yourself.",
      },
      {
        icon: 'clock',
        title: 'The Honest Timeline',
        desc: "30 days: first clients from free methods. 60 days: ads running, pipeline full. 90 days: team handling fulfillment, you're stepping back.",
      },
    ],
    benefitsCtaText: 'Claim Your Spot for {day}',
    midCtaText: 'Claim Your Spot for {day}',
    bonusesEyebrow: 'Live Attendee Bonuses',
    bonusesHeading: 'Show Up Live.',
    bonusesHeadingHighlight: 'Get Everything.',
    bonuses: [
      { icon: 'route', title: 'The $0-$30K Roadmap', desc: 'The exact 12-month buildout plan our top performers follow. Step by step, month by month.' },
      { icon: 'menu_book', title: 'Outreach Playbook', desc: 'The word-for-word scripts and templates that land $3K-$10K retainers without ads.' },
      { icon: 'forum', title: 'Live Q&A With Alex', desc: 'Ask anything. Get a real answer. No pre-recorded nonsense.' },
    ],
    instructorEyebrow: 'The Instructor',
    instructorName: 'Alex Harp',
    instructorPhotoCaptionLabel: 'Revenue Helped Generate',
    instructorPhotoCaptionValue: '~$5M+',
    instructorBio: [
      "Alex started as a videographer doing celebrity shoots and music videos. He worked with names most people would recognize — and from the outside, it looked like he'd made it.",
      'But behind the scenes, he was broke. Inconsistent income. No systems. No predictable way to get clients. He hit rock bottom — personally and financially.',
      "So he rebuilt everything from scratch. Not with more hustle. With systems. He built an offer that sold itself. Built an outreach system that landed clients without ads. Built an ad machine that scaled once he was ready. Built a team so he wasn't doing it all alone.",
      'Within months, he was at $75K months. Then $100K months. Then he started teaching other agency owners to do the same thing.',
      'Today, the Harp Media Method has helped 200+ agency owners scale — across video, content, social media, AI, web dev, and every other service type you can think of.',
    ],
    instructorQuote:
      "I don't teach theory. Everything I show you is something I built, tested, and used to scale my own business first — and then helped 200+ others do the same.",
    instructorQuoteAuthor: '— Alex Harp',
    instructorCtaText: 'Train With Alex Live This {day}',
    testimonialsHeading: 'These Are',
    testimonialsHeadingHighlight: 'Real People.',
    testimonialsHeadingAfter: 'Not Actors.',
    testimonialsSubheading: 'Real agency owners. Real results. Real timelines. No cherry-picking.',
    testimonials: [
      {
        name: 'ISAIAH',
        tagline: 'Youth pastor. $5K/month to $30K/month in 4 months + $55K PIF.',
        text: 'Quit his job, went all in, built a full team handling all fulfillment. Then closed a $55K paid-in-full deal on top of his best month ever.',
        type: 'Video Production',
        result: '$55K PIF',
        avatarUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuD4wnmWhqpU5cam7A5kDczYs9rqi2VhCYT05uMke0GDFGMlCvY5XiE4gnOnK9jE4xieinQZQvURcCONZQ9EGCUdTpNNGXYTZDqZ4SMaHWImXVlH2NfkpBvgd_l0V2emWoVlGCj27irizWFqcrXmeaOeFbW15FdJS1Oak4oqA6QtTCoHGVuQkDeL_IS9d-XMok0lrQo5ITW-WMGDUPifT0mNZtbDORhCsh80qu5F0ScOd9TOJpE0ew5irm5KgaftS1iSM61iCjd5tBsg',
      },
      {
        name: 'BEN',
        tagline: 'Freelancer. $6K/month to $30K-$40K/month consistently. Best month: $75K.',
        text: "Clients kept dropping off and he couldn't break past the ceiling. Six months later he was stacking $30K to $40K months like clockwork. Over $500K in new deals in a year.",
        type: 'Creative Agency',
        result: '$500K+ / yr',
        avatarInitial: 'B',
      },
      {
        name: 'MICHAEL',
        tagline: '$27K PIF in 5 days. No ads.',
        text: 'Used the pitch deck templates and starter offer we built for him. Closed a $27K paid-in-full deal before he ever ran a single ad.',
        type: 'Media Company',
        result: '$27K in 5 days',
        avatarInitial: 'M',
      },
      {
        name: 'LUKE',
        tagline: 'Zero to $20K/month MRR in 1 month. Sold for $60K. Did it again.',
        text: 'Started from nothing. Built it, proved the system worked, sold the whole agency, then did the exact same thing with a new one.',
        type: 'Video Agency',
        result: 'Sold for $60K',
        avatarInitial: 'L',
      },
      {
        name: 'JAKE',
        tagline: 'AI agency. $45K PIF. Same system, different service.',
        text: 'Proved the method works way beyond video. Same pitch structure. Same sales process. Different service. Same results.',
        type: 'AI Agency',
        result: '$45K PIF',
        avatarInitial: 'J',
      },
    ],
    testimonialsAggregateCount: '200+',
    testimonialsAggregateTitle: 'Agency Transformations',
    testimonialsAggregateSubtext: 'Video, content, social media, AI, web dev — the system works across every service type.',
    testimonialsAggregateCtaText: 'Join Them on {day}',
    finalCtaHeading: 'This Training Is',
    finalCtaHeadingHighlight1: 'Happening Once.',
    finalCtaHeadingBetween: 'Live. This',
    finalCtaHeadingHighlight2: '{day}.',
    finalCtaSubheading: '500 seats. One live session. Every system, framework, and template you need to scale — handed to you for free.',
    finalCtaButton: "I'm In — Save My Spot",
    finalCtaFinePrint: '100% free. No credit card required. No spam. Ever.',
    announcementBarText: "LIVE WEBINAR - LIMITED SPOTS AVAILABLE. REGISTER NOW BEFORE THEY'RE GONE.",
    announcementBarMobileText: 'LIVE WEBINAR - LIMITED SPOTS. REGISTER NOW.',
  },
  harpConfirmationPage: {
    confirmedBadge: 'Registration Confirmed',
    headline: 'You Made a',
    headlineHighlight: 'Smart Move.',
    subheadline: "Do these three things before the webinar so you show up ready and don't miss anything.",
    formatLabel: 'Live Webinar',
    preVslEyebrow: 'Watch Before {day}',
    preVslHeading: 'A Quick Message',
    preVslHeadingHighlight: 'From Alex',
    preVslSubheading: 'What to expect, how to prepare, and how to get the most out of {day}.',
    dontForgetHeading: "Don't Forget",
    dontForgetHeadingHighlight: 'To:',
    calendarCardTitle: 'Mark Your Calendar',
    calendarCardCta: 'Add to Calendar',
    liveRoomCardTitle: 'Join The Live Room',
    liveRoomCardSubtext: 'Your private live access link',
    liveRoomCardCta: 'Join Room',
    oldWayBadge: 'The Old Way',
    oldWayTitle: 'Everyone Else Is Teaching the Old Way',
    oldWayParagraphs: [
      "They sell you a course. 47 modules. A Facebook group. Maybe a weekly Q&A if you're lucky. Then they disappear.",
      "You're left alone trying to figure out what actually applies to YOUR business. No one builds anything for you. No one checks your ads. No one rewrites your offer.",
      "You paid $5K-$10K and you're basically Googling how to implement what some guru told you on a pre-recorded video from 2022.",
    ],
    buildTogetherBadge: "This Isn't That",
    buildTogetherTitle: 'We Build It With You',
    buildTogetherParagraphs: [
      "Alex's team doesn't just teach, they build alongside you. Your CRM gets set up by their tech team. Your ads get reviewed by their ads coach. Your sales calls get broken down by their closer.",
      'You get a dedicated team of specialists, 4-5 live coaching calls every week, and a 12-month roadmap built for your specific situation.',
      'This is a done-with-you buildout, not a course you watch alone at midnight.',
    ],
    stepsHeading: 'The Actual',
    stepsHeadingHighlight: 'Step-by-Step Process',
    stepsSubtext: "I'm going to walk you through all five steps live, and show you exactly how to apply each one to your agency.",
    stepsCtaText: 'Complete My 3 Steps',
    actionPlanHeading: 'Your',
    actionPlanHeadingHighlight: 'Action Plan',
    actionPlanSubtext: "Three things. That's it. Do these before {day}.",
    action1Title: 'Fill Out the Quick Survey',
    action1Desc:
      "60 seconds. That's all it takes. This tells me where you're at right now, what's actually holding you back, and what you're trying to hit revenue-wise so I can make the training as relevant as possible to YOUR situation.",
    action1Button: 'Take Survey',
    action2Title: 'Sync Your Calendar',
    action2Desc:
      "We start on time. If you're 10 minutes late you're going to miss the part everyone talks about after. Just add it to your calendar now so you don't forget.",
    action2Button: 'Add to Calendar',
    action3Title: 'Check Your Email',
    action3Desc:
      "I just sent you an email with your private access link for {day}. If you can't find it, check spam and promotions. Move it to your primary inbox so you don't miss it.",
    action3Strongline: 'That link is how you get in.',
    action3Button: 'Check Inbox Now',
    faqVideosHeading: 'Got Questions? I Got',
    faqVideosHeadingHighlight: 'Answers.',
    faqVideosSubtext: 'Watch Alex answer the most common questions directly.',
    faqVideos: [
      {
        title: '"What is the Harp Media Method?"',
        desc: 'The 5-step system Alex built after scaling from $5K to $75K months — plugged into 200+ agencies across every service type.',
      },
      {
        title: '"Can\'t I Just Figure This Out On My Own?"',
        desc: "Yeah, you CAN figure it out yourself... The question is how long is that going to take you and how much is it going to cost you while you're figuring it out.",
      },
      {
        title: '"How much time does this actually take?"',
        desc: '5-7 hrs/week in month one. By 90 days most people are stepping back from operations.',
      },
      {
        title: '"I\'m not a videographer. Does this work for my agency?"',
        desc: 'Jake closed a $45K deal for his AI agency with this exact system. Social media, paid ads, content — it all works.',
      },
      {
        title: '"Can I actually get past $10K months?"',
        desc: "Ben hit $75K in a single month. Luke hit $20K MRR in month one. That's literally what we do.",
      },
      {
        title: '"Who Is This For?"',
        desc: "Agency owners at any stage. Stuck at $5K-$10K or doing $20K+ but can't get out of the weeds — this is built for you.",
      },
    ],
    textFaqs: [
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
    ],
    realResultsHeading: 'Real',
    realResultsHeadingHighlight: 'Results',
    realResultsSubtext: 'See who else made the smart move.',
    testimonials: [
      {
        name: 'ISAIAH',
        headline: 'Youth pastor. $5K/month to $30K/month in 4 months + $55K PIF.',
        body: 'Quit his job, went all in, built a full team handling all fulfillment. Then closed a $55K paid-in-full deal on top of his best month ever.',
        avatarUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuD4wnmWhqpU5cam7A5kDczYs9rqi2VhCYT05uMke0GDFGMlCvY5XiE4gnOnK9jE4xieinQZQvURcCONZQ9EGCUdTpNNGXYTZDqZ4SMaHWImXVlH2NfkpBvgd_l0V2emWoVlGCj27irizWFqcrXmeaOeFbW15FdJS1Oak4oqA6QtTCoHGVuQkDeL_IS9d-XMok0lrQo5ITW-WMGDUPifT0mNZtbDORhCsh80qu5F0ScOd9TOJpE0ew5irm5KgaftS1iSM61iCjd5tBsg',
      },
      {
        name: 'BEN',
        headline: 'Freelancer. $6K/month to $30K-$40K/month consistently. Best month: $75K.',
        body: "Clients kept dropping off and he couldn't break past the ceiling. Six months later he was stacking $30K to $40K months like clockwork. Over $500K in new deals in a year.",
        avatarInitial: 'B',
      },
      {
        name: 'MICHAEL',
        headline: '$27K PIF in 5 days. No ads.',
        body: 'Used the pitch deck templates and starter offer we built for him. Closed a $27K paid-in-full deal before he ever ran a single ad.',
        avatarInitial: 'M',
      },
      {
        name: 'LUKE',
        headline: 'Zero to $20K/month MRR in 1 month. Sold for $60K. Did it again.',
        body: 'Started from nothing. Built it, proved the system worked, sold the whole agency, then did the exact same thing with a new one.',
        avatarInitial: 'L',
      },
      {
        name: 'JAKE',
        headline: 'AI agency. $45K PIF. Same system, different service.',
        body: 'Proved the method works way beyond video. Same pitch structure. Same sales process. Different service. Same results.',
        avatarInitial: 'J',
      },
    ],
    urgencyTitle: 'Attend Live to Get Bonuses',
    urgencyBody: 'The $497 bonus bundle and Live Q&A are only available to live attendees.',
    urgencyCtaText: 'Complete My 3 Steps',
    moreProofHeading: 'More',
    moreProofHeadingHighlight: 'Proof.',
    moreProofSubtext: 'Real results, straight from the feed.',
    learnLiveHeading: "What You'll",
    learnLiveHeadingHighlight: 'Learn Live',
    learnLiveSubtext: "Here's what we're covering on {day}.",
    learnLiveItems: [
      { icon: 'extension', text: 'How to craft an offer clients actually want to buy' },
      { icon: 'group', text: 'How to land clients without running a single ad' },
      { icon: 'ads_click', text: 'The ad system with a 100% hit rate across 200+ agencies' },
      { icon: 'handshake', text: 'How to close $5K-$15K deals without being salesy' },
      { icon: 'tune', text: 'How to hire and build a team that runs without you' },
      { icon: 'timeline', text: 'The honest 30/60/90 day timeline to $30K months' },
    ],
    surveyModalTitle: 'Quick Survey',
    surveyModalSubtext: '60 seconds — help Alex make the training relevant to you.',
  },
  harpTrainingPage: {
    eyebrow: 'Free Training Reveals...',
    headline: 'Learn How to Scale Your Agency to',
    headlineHighlight: '$30K-$50K Months',
    subheadline:
      'How I scaled my agency from $5K to $75K/month and how 200+ agency owners are using this same system to hit $30K-$50K months in 90 days or less.',
    subtext: 'Without needing a huge following, a massive team, or burning yourself out doing everything alone.',
    ctaButtonText: 'Watch The Free Training Now',
    modalTitle: 'Get Instant Access',
    modalSubtext: 'Watch the free training now',
  },
  harpWatchPage: {
    headline: 'The Agency Scaling System: How I Went from',
    headlineHighlight: '$5K to $75K/Month',
    headlineAfter: 'and How You Can Too',
    subheadline:
      'Watch this video to discover the exact 5-step system I use today to run my agency on autopilot and personally help 200+ agency owners do the same.',
    ctaButtonText: 'Apply For A Free Scaling Call',
    urgencyCardTitle: "Take Action While You're Here",
    urgencyCardBody: "The strategy call is where we map your next steps. If you're serious, secure your spot now.",
    urgencyCardCta: 'Apply Now →',
    proofHeading: 'More',
    proofHeadingHighlight: 'Proof.',
    proofSubtext: 'Real results, straight from the feed.',
    finalCtaTitle: 'Ready to install this system into your agency?',
    finalCtaBody: 'Book your free scaling call and map your next move.',
  },
  harpApplyPage: {
    backLink: 'Back to training',
    qualifierText: '*Only for agency owners serious about scaling to $30K-$50K months*',
    headline: 'Apply to Join',
    headlineHighlight: 'The Harp Media Method',
    headlineAfter: 'Below',
    subheadline: 'For agency owners ready to go from operator to CEO. Fill out the application and book your free scaling call.',
  },
  harpCallConfirmedPage: {
    heroBadge: 'Action Required',
    headline: 'YOUR CALL IS NOT CONFIRMED:',
    headlineHighlight: 'Complete The Steps Below To Lock In Your Time',
    subheadline:
      'Watch this short prep video now so you know exactly what to expect, how to show up prepared, and how to get the most from your strategy call.',
    headerCalendarBtn: 'Add Calendar',
    headerEmailBtn: 'Check Email',
    step1Eyebrow: 'Step 1',
    step1Title: 'Watch This Before Your Call',
    nextStepsTitle: 'Your Next Steps',
    nextStepsSubtext: 'Follow these to lock your slot and avoid being marked as a no-show.',
    step2Title: 'Check Your Email',
    step2Desc: "You'll receive your exact date, time, and meeting link by email. Move it to primary so you don't miss call details.",
    step2Button: 'Open Inbox',
    step3Title: 'Add To Calendar',
    step3Desc: 'Add your call to Google, Apple, or Outlook now. Late arrivals usually miss critical strategy context.',
    step3Button: 'Add Calendar',
    step4Title: 'Respond To Confirm',
    step4Desc: 'A team member will text/call to confirm your time. You must reply or your slot can be released to someone else.',
    step4Strongline: 'No response = no confirmation',
    preparedTitle: 'Come Prepared',
    preparedIntro: 'This strategy session is designed to help you:',
    preparedBullets: [
      'Understand exactly how The Harp Media Method works and what is included',
      'Map your best next steps based on your current stage',
      'Determine if you are a true fit for the program (not everyone is)',
    ],
    preparedOutro:
      'We only take on serious, committed agency owners. Show up on time and ready to talk through what is actually blocking your growth.',
    faqSectionTitle: 'Get Answers to FAQs',
    faqSectionSubtext: 'Watch these before your call so we can spend your time on strategy, not basics.',
    faqVideos: [
      {
        title: '"What is the Harp Media Method?"',
        desc: 'The 5-step system Alex built after scaling from $5K to $75K months — plugged into 200+ agencies across every service type.',
      },
      {
        title: '"How is this different from every other coaching program?"',
        desc: "We don't hand you a portal and disappear. We get inside your business and build the systems with you.",
      },
      {
        title: '"How much time does this actually take?"',
        desc: '5-7 hrs/week in month one. By 90 days most people are stepping back from operations.',
      },
      {
        title: '"I\'m not a videographer. Does this work for my agency?"',
        desc: 'Jake closed a $45K deal for his AI agency with this exact system. Social media, paid ads, content — it all works.',
      },
      {
        title: '"Can I actually get past $10K months?"',
        desc: "Ben hit $75K in a single month. Luke hit $20K MRR in month one. That's literally what we do.",
      },
      {
        title: '"Who Is This For?"',
        desc: "Agency owners at any stage. Stuck at $5K-$10K or doing $20K+ but can't get out of the weeds — this is built for you.",
      },
    ],
    interviewsHeading: 'Check out these agency owner',
    interviewsHeadingHighlight: 'interviews...',
    proofHeading: 'Check out these results from The Harp Media Method...',
  },
  harpAlmostTherePage: {
    heroHeadline: 'One More Step Before Your Spot Is Confirmed...',
    progressBarLabel: 'Almost There',
    otoEyebrow: 'One-Time Offer:',
    otoHeadline: 'Get Your Personalized Agency Bottleneck Analysis + 3 Done-For-You Pitch Decks',
    priceLine: '(Normally $97 — Yours Today For $27)',
    subtextIntro: 'Before {day}',
    subtextBody: ", you need to know exactly what's holding your agency back. Not a guess. Not generic advice. YOUR specific bottleneck.",
    kitHeading: "Here's What You're Getting",
    kitItems: [
      {
        icon: 'quiz',
        title: 'The Agency Bottleneck Analysis',
        desc: "A 2-minute quiz that pinpoints which of the 4 agency bottlenecks is keeping you stuck — then delivers a personalized video series breaking down your exact problem, what's causing it, why everything you've tried hasn't worked, and the specific order to fix it. This is the same diagnostic framework we use with every client we take on.",
      },
      {
        icon: 'stacks',
        title: '3 Done-For-You Pitch Deck Templates',
        desc: 'The same decks our agency owners use to close $10K-$30K/month retainer clients. A quick 5-pager for intro calls, an 11-page deck for standard pitches, and a full 17-page deep dive for high-ticket closes. Just plug in your details and go.',
      },
      {
        icon: 'menu_book',
        title: 'Pre-Training Clarity',
        desc: `Show up on {day} already knowing your #1 bottleneck, what to focus on, and what questions to ask. You'll get 10x more out of the live training than everyone else in the room.`,
      },
    ],
    priceCardTodayLabel: 'TODAY:',
    priceCardPrice: '$27',
    priceCardExpiry: 'This offer expires when you leave this page.',
    priceCardCta: 'Yes, Give Me The Bottleneck Analysis For $27',
    priceCardSecureText: 'Secure checkout. Instant access.',
    priceCardGuaranteeText: '100% money-back guarantee.',
    noThanksLabel: 'No Thank You',
    noThanksSublabel: 'Confirm My Spot Without Bottleneck Analysis',
    checkoutEyebrow: 'Secure Checkout',
    checkoutHeading: 'Get The',
    checkoutHeadingHighlight: 'Agency Accelerator Prep Kit',
    checkoutSubtext: 'Complete your order below — instant access after purchase.',
  },
  harpDmQualifierPage: {
    headline: 'The Exact System Agency Owners Are Using to Scale to',
    headlineHighlight: '30K+ Months',
    subtext: 'For agency owners ready to go from operator to CEO. Fill in the questions below then click the button to DM me "clients" to claim the system.',
  },
  harpSiteLayout: {
    headerNextLabelPrefix: 'Next Session:',
    headerCtaDesktop: "I'm In → Save My Spot",
    headerCtaMobile: 'Save My Spot',
    regModalTitle: 'Secure Your Spot',
    footerBrandName: 'Alex Harp | Harp Media Company',
    footerEmail: 'contact@harpmediacompany.com',
    footerDisclaimer:
      '*Individual results will vary. The testimonials and results shared on this page are from real clients and do not guarantee similar outcomes. Individual earnings depend on effort, experience, and market conditions. This training is for educational purposes only and does not promise or imply future earnings.',
    footerCopyright: 'Harp Media Company © 2026. All rights reserved.',
    vslFooterFullDisclaimer:
      '*Individual results vary. The testimonials and results shared on this page are case studies and do not guarantee similar outcomes. We do not make any financial claims or guarantees of any kind. This training is for educational purposes only. This site is not affiliated with Meta, Facebook, or Instagram in any way.',
    vslFooterCompactDisclaimer: '*Individual results vary. This training is for educational purposes only. Not affiliated with Meta.',
    vslFooterCopyright: '© 2026 Harp Media Company. All rights reserved.',
  },
  harpSettings: {
    webinarDate: '2026-04-05',
    webinarTime: '7:00 PM',
    webinarTimezone: 'EST',
    iClosedBookingUrl: 'https://app.iclosed.io/e/harpmediamethod/harp-media-strategy-call',
  },
  videoLibrary: {
    harpVslVideoId: 'o4zxix04ho',
    harpPreCallVideoId: 'y698bt6lcl',
    harpConfirmationVideoId: 'ac8ihrfz73',
    interview1Id: '07glrx95lp',
    interview2Id: 'uflp867pdl',
    interview3Id: 'i7dwts84ut',
    faq1Id: 'o4bsd6z5ts',
    faq2Id: 'di63b46a43',
    faq3Id: 'kb76xoi0bv',
    faq4Id: 'ibmddtosgk',
    faq5Id: 'mcx5uzj31w',
    faq6Id: 'k4mcj0l8m1',
  },
}

export async function fetchAllContent(): Promise<void> {
  // Seed cache with defaults first
  for (const [key, value] of Object.entries(DEFAULTS)) {
    cache.set(key, value)
  }

  if (config.sanity.projectId.startsWith('PLACEHOLDER')) {
    log.warn('prefetch_skipped', { reason: 'placeholder config' })
    _resolve()
    return
  }

  try {
    log.debug('prefetch_start')

    let data: Record<string, unknown> | null = null

    // Use early fetch from index.html if available (started before JS bundle loaded).
    // Editors in Presentation iframe skip the early fetch — they need stega-encoded
    // strings from the full client for click-to-edit to work.
    const earlyFetch = (window as unknown as { __sanityPrefetch?: Promise<{ result: Record<string, unknown> } | null> }).__sanityPrefetch
    if (earlyFetch && !isPreview) {
      log.debug('prefetch_using_early_fetch')
      const response = await Promise.race([earlyFetch, new Promise<null>(resolve => setTimeout(() => resolve(null), 3000))])
      if (response && 'result' in response) {
        data = response.result
      }
    }

    // Fallback to normal fetch if early fetch failed or wasn't available
    if (!data) {
      log.debug('prefetch_fallback')
      const [{ sanityClient }, { ALL_CONTENT_QUERY }] = await Promise.all([import('./client'), import('./queries')])
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 3000)
      data = await sanityClient.fetch(ALL_CONTENT_QUERY, {}, { signal: controller.signal })
      clearTimeout(timeout)
    }

    // Overlay CMS data on top of defaults (null fields fall back to default)
    let overlayCount = 0
    for (const [key, value] of Object.entries(data ?? {})) {
      if (value) {
        const defaultVal = DEFAULTS[key as keyof SanityPageMap]
        cache.set(key, { ...defaultVal, ...value })
        overlayCount++
      }
    }
    log.info('prefetch_success', { pagesLoaded: overlayCount })
  } catch (err) {
    log.warn('prefetch_failed', { error: String(err) })
  }

  _resolve()
}

/**
 * Get a singleton page's data from cache. Always returns data (defaults if CMS failed).
 */
export function fetchSingleton<K extends keyof SanityPageMap>(type: K): SanityPageMap[K] {
  return (cache.get(type) as SanityPageMap[K]) ?? DEFAULTS[type]
}
