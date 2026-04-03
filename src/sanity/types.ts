// --- Page types ---

export interface HarpHomePage {
  headline: string
  headlineHighlight: string
  headlineAfter: string
  subheadline: string
  announcementBarText: string
  announcementBarMobileText: string
}

export interface HarpConfirmationPage {
  headline: string
  headlineHighlight: string
  subheadline: string
}

export interface HarpTrainingPage {
  headline: string
  headlineHighlight: string
  subheadline: string
  subtext: string
}

export interface HarpWatchPage {
  headline: string
  headlineHighlight: string
  headlineAfter: string
  subheadline: string
  ctaButtonText: string
}

export interface HarpApplyPage {
  qualifierText: string
  headline: string
  headlineHighlight: string
  headlineAfter: string
  subheadline: string
}

export interface HarpCallConfirmedPage {
  headline: string
  headlineHighlight: string
  subheadline: string
}

export interface SamZiaLandingPage {
  headline: string
  headlineHighlight: string
  subheadline: string
  ctaButtonText: string
}

export interface SamZiaVslApplyPage {
  headline: string
  headlineHighlight: string
}

export interface SamZiaCallConfirmedPage {
  headline: string
  headlineHighlight: string
  subheadline: string
}

// --- Settings types ---

export interface HarpSettings {
  webinarDate: string
  webinarTime: string
  webinarTimezone: string
  iClosedBookingUrl: string
}

export interface SamZiaSettings {
  iClosedBookingUrl: string
}

export interface VideoLibrary {
  harpVslVideoId: string
  harpPreCallVideoId: string
  harpConfirmationVideoId: string
  samZiaVslVideoId: string
  samZiaPreCallVideoId: string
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
  samZiaLandingPage: SamZiaLandingPage
  samZiaVslApplyPage: SamZiaVslApplyPage
  samZiaCallConfirmedPage: SamZiaCallConfirmedPage
  harpSettings: HarpSettings
  samZiaSettings: SamZiaSettings
  videoLibrary: VideoLibrary
}
