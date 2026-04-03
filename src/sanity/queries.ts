export const ALL_CONTENT_QUERY = `{
  "pages": *[_type == "funnelPage"]{
    slug,
    headline,
    subheadline,
    videoEmbedId
  },
  "settings": *[_type == "siteSettings"]{
    funnel,
    announcementBarText,
    webinarDate,
    webinarTime,
    webinarTimezone,
    iClosedBookingUrl
  }
}`
