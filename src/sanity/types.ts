// --- Shared item types ---

export interface HomeBenefitItem {
  icon: string
  title: string
  desc: string
  badge?: string
}

export interface HomeBonusItem {
  icon: string
  title: string
  desc: string
}

export interface HomeTestimonialItem {
  name: string
  tagline: string
  text: string
  type: string
  result: string
  avatarUrl?: string
  avatarInitial?: string
}

export interface ConfirmationTestimonialItem {
  name: string
  headline: string
  body: string
  avatarUrl?: string
  avatarInitial?: string
}

export interface FaqVideoItem {
  title: string
  desc: string
}

export interface TextFaqItem {
  q: string
  a: string
}

export interface LearnLiveItem {
  icon: string
  text: string
}

export interface KitItem {
  icon: string
  title: string
  desc: string
}

// --- Page types ---

export interface HomeLearnItem {
  icon: string
  text: string
}

export interface HarpHomePage {
  // Hero
  heroBadgeLabel: string
  headline: string
  headlineHighlight: string
  headlineAfter: string
  subheadline: string
  heroLimitPillLabel: string
  heroMobileCtaText: string
  // Reg Card
  regCardBadge: string
  regCardTitle: string
  // What You'll Learn
  learnHeading: string
  learnHeadingHighlight: string
  learnItems: HomeLearnItem[]
  // For You / Not For You
  forYouHeading: string
  forYouItems: string[]
  notForYouHeading: string
  notForYouItems: string[]
  // Instructor
  instructorEyebrow: string
  instructorName: string
  instructorBio: string[]
  // Legacy fields (kept for evergreen page compatibility)
  benefitsHeading: string
  benefitsHeadingHighlight: string
  benefitsSubheading: string
  benefits: HomeBenefitItem[]
  benefitsCtaText: string
  midCtaText: string
  bonusesEyebrow: string
  bonusesHeading: string
  bonusesHeadingHighlight: string
  bonuses: HomeBonusItem[]
  instructorPhotoCaptionLabel: string
  instructorPhotoCaptionValue: string
  instructorQuote: string
  instructorQuoteAuthor: string
  instructorCtaText: string
  testimonialsHeading: string
  testimonialsHeadingHighlight: string
  testimonialsHeadingAfter: string
  testimonialsSubheading: string
  testimonials: HomeTestimonialItem[]
  testimonialsAggregateCount: string
  testimonialsAggregateTitle: string
  testimonialsAggregateSubtext: string
  testimonialsAggregateCtaText: string
  // Final CTA
  finalCtaHeading: string
  finalCtaHeadingHighlight1: string
  finalCtaHeadingBetween: string
  finalCtaHeadingHighlight2: string
  finalCtaSubheading: string
  finalCtaButton: string
  finalCtaFinePrint: string
  // Announcement bar
  announcementBarText: string
  announcementBarMobileText: string
}

export interface HarpConfirmationPage {
  // Hero
  confirmedBadge: string
  headline: string
  headlineHighlight: string
  subheadline: string
  formatLabel: string
  // Pre-VSL
  preVslEyebrow: string
  preVslHeading: string
  preVslHeadingHighlight: string
  preVslSubheading: string
  // Don't forget
  dontForgetHeading: string
  dontForgetHeadingHighlight: string
  calendarCardTitle: string
  calendarCardCta: string
  liveRoomCardTitle: string
  liveRoomCardSubtext: string
  liveRoomCardCta: string
  // Old/new way
  oldWayBadge: string
  oldWayTitle: string
  oldWayParagraphs: string[]
  buildTogetherBadge: string
  buildTogetherTitle: string
  buildTogetherParagraphs: string[]
  stepsHeading: string
  stepsHeadingHighlight: string
  stepsSubtext: string
  stepsCtaText: string
  // Action plan
  actionPlanHeading: string
  actionPlanHeadingHighlight: string
  actionPlanSubtext: string
  action1Title: string
  action1Desc: string
  action1Button: string
  action2Title: string
  action2Desc: string
  action2Button: string
  action3Title: string
  action3Desc: string
  action3Strongline: string
  action3Button: string
  // FAQs
  faqVideosHeading: string
  faqVideosHeadingHighlight: string
  faqVideosSubtext: string
  faqVideos: FaqVideoItem[]
  textFaqs: TextFaqItem[]
  // Real results
  realResultsHeading: string
  realResultsHeadingHighlight: string
  realResultsSubtext: string
  testimonials: ConfirmationTestimonialItem[]
  urgencyTitle: string
  urgencyBody: string
  urgencyCtaText: string
  // More proof
  moreProofHeading: string
  moreProofHeadingHighlight: string
  moreProofSubtext: string
  // Learn live
  learnLiveHeading: string
  learnLiveHeadingHighlight: string
  learnLiveSubtext: string
  learnLiveItems: LearnLiveItem[]
  // Modal
  surveyModalTitle: string
  surveyModalSubtext: string
}

export interface HarpTrainingPage {
  eyebrow: string
  headline: string
  headlineHighlight: string
  subheadline: string
  subtext: string
  ctaButtonText: string
  modalTitle: string
  modalSubtext: string
}

export interface HarpWatchPage {
  headline: string
  headlineHighlight: string
  headlineAfter: string
  subheadline: string
  ctaButtonText: string
  urgencyCardTitle: string
  urgencyCardBody: string
  urgencyCardCta: string
  proofHeading: string
  proofHeadingHighlight: string
  proofSubtext: string
  finalCtaTitle: string
  finalCtaBody: string
}

export interface HarpApplyPage {
  backLink: string
  qualifierText: string
  headline: string
  headlineHighlight: string
  headlineAfter: string
  subheadline: string
}

export interface HarpCallConfirmedPage {
  heroBadge: string
  headline: string
  headlineHighlight: string
  subheadline: string
  headerCalendarBtn: string
  headerEmailBtn: string
  step1Eyebrow: string
  step1Title: string
  nextStepsTitle: string
  nextStepsSubtext: string
  step2Title: string
  step2Desc: string
  step2Button: string
  step3Title: string
  step3Desc: string
  step3Button: string
  step4Title: string
  step4Desc: string
  step4Strongline: string
  preparedTitle: string
  preparedIntro: string
  preparedBullets: string[]
  preparedOutro: string
  faqSectionTitle: string
  faqSectionSubtext: string
  faqVideos: FaqVideoItem[]
  interviewsHeading: string
  interviewsHeadingHighlight: string
  proofHeading: string
}

export interface HarpAlmostTherePage {
  heroHeadline: string
  progressBarLabel: string
  otoEyebrow: string
  otoHeadline: string
  priceLine: string
  subtextIntro: string
  subtextBody: string
  kitHeading: string
  kitItems: KitItem[]
  priceCardTodayLabel: string
  priceCardPrice: string
  priceCardExpiry: string
  priceCardCta: string
  priceCardSecureText: string
  priceCardGuaranteeText: string
  noThanksLabel: string
  noThanksSublabel: string
  checkoutEyebrow: string
  checkoutHeading: string
  checkoutHeadingHighlight: string
  checkoutSubtext: string
}

export interface HarpDmQualifierPage {
  headline: string
  headlineHighlight: string
  subtext: string
}

export interface HarpSiteLayout {
  headerNextLabelPrefix: string
  headerCtaDesktop: string
  headerCtaMobile: string
  regModalTitle: string
  footerBrandName: string
  footerEmail: string
  footerDisclaimer: string
  footerCopyright: string
  vslFooterFullDisclaimer: string
  vslFooterCompactDisclaimer: string
  vslFooterCopyright: string
}

// --- Settings types ---

export interface HarpSettings {
  webinarDate: string
  webinarTime: string
  webinarTimezone: string
  iClosedBookingUrl: string
}

export interface VideoLibrary {
  harpVslVideoId: string
  harpPreCallVideoId: string
  harpConfirmationVideoId: string
  interview1Id: string
  interview2Id: string
  interview3Id: string
  faq1Id: string
  faq2Id: string
  faq3Id: string
  faq4Id: string
  faq5Id: string
  faq6Id: string
}

// Map of all singleton types
export interface SanityPageMap {
  harpHomePage: HarpHomePage
  harpConfirmationPage: HarpConfirmationPage
  harpTrainingPage: HarpTrainingPage
  harpWatchPage: HarpWatchPage
  harpApplyPage: HarpApplyPage
  harpCallConfirmedPage: HarpCallConfirmedPage
  harpAlmostTherePage: HarpAlmostTherePage
  harpDmQualifierPage: HarpDmQualifierPage
  harpSiteLayout: HarpSiteLayout
  harpSettings: HarpSettings
  videoLibrary: VideoLibrary
}
