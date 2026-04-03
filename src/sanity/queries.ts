export const ALL_CONTENT_QUERY = `{
  "harpHomePage": *[_type == "harpHomePage"][0]{
    headline, headlineHighlight, headlineAfter, subheadline,
    announcementBarText, announcementBarMobileText
  },
  "harpConfirmationPage": *[_type == "harpConfirmationPage"][0]{
    headline, headlineHighlight, subheadline
  },
  "harpTrainingPage": *[_type == "harpTrainingPage"][0]{
    headline, headlineHighlight, subheadline, subtext
  },
  "harpWatchPage": *[_type == "harpWatchPage"][0]{
    headline, headlineHighlight, headlineAfter, subheadline, ctaButtonText
  },
  "harpApplyPage": *[_type == "harpApplyPage"][0]{
    qualifierText, headline, headlineHighlight, headlineAfter, subheadline
  },
  "harpCallConfirmedPage": *[_type == "harpCallConfirmedPage"][0]{
    headline, headlineHighlight, subheadline
  },
  "samZiaLandingPage": *[_type == "samZiaLandingPage"][0]{
    headline, headlineHighlight, subheadline, ctaButtonText
  },
  "samZiaVslApplyPage": *[_type == "samZiaVslApplyPage"][0]{
    headline, headlineHighlight
  },
  "samZiaCallConfirmedPage": *[_type == "samZiaCallConfirmedPage"][0]{
    headline, headlineHighlight, subheadline
  },
  "harpSettings": *[_type == "harpSettings"][0]{
    webinarDate, webinarTime, webinarTimezone, iClosedBookingUrl
  },
  "samZiaSettings": *[_type == "samZiaSettings"][0]{
    iClosedBookingUrl
  },
  "videoLibrary": *[_type == "videoLibrary"][0]{
    harpVslVideoId, harpPreCallVideoId, harpConfirmationVideoId,
    samZiaVslVideoId, samZiaPreCallVideoId,
    interview1Id, interview2Id, interview3Id,
    faq1Id, faq2Id, faq3Id, faq4Id, faq5Id, faq6Id
  }
}`
