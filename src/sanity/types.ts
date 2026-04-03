export interface HeadlineContent {
  before: string
  highlight: string
  after: string
}

export interface FunnelPageContent {
  slug: string
  headline: HeadlineContent
  subheadline: string
  videoEmbedId?: string
}

export interface SiteSettings {
  funnel: 'harp' | 'sam-zia'
  announcementBarText: string
  webinarDate: string // YYYY-MM-DD
  webinarTime: string // "7:00 PM"
  webinarTimezone: string // "EST"
  iClosedBookingUrl: string
}

export interface SanityContent {
  pages: Record<string, FunnelPageContent>
  settings: Record<string, SiteSettings>
}
