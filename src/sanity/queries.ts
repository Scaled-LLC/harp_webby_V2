export const ALL_CONTENT_QUERY = `{
  "harpHomePage": *[_type == "harpHomePage"][0]{
    heroBadgeLabel, headline, headlineHighlight, headlineAfter, subheadline,
    heroLimitPillLabel, heroMobileCtaText,
    regCardBadge, regCardTitle,
    benefitsHeading, benefitsHeadingHighlight, benefitsSubheading,
    benefits[]{icon, title, desc, badge}, benefitsCtaText,
    midCtaText,
    bonusesEyebrow, bonusesHeading, bonusesHeadingHighlight,
    bonuses[]{icon, title, desc},
    instructorEyebrow, instructorName, instructorPhotoCaptionLabel, instructorPhotoCaptionValue,
    instructorBio, instructorQuote, instructorQuoteAuthor, instructorCtaText,
    testimonialsHeading, testimonialsHeadingHighlight, testimonialsHeadingAfter, testimonialsSubheading,
    testimonials[]{name, tagline, text, type, result, avatarUrl, avatarInitial},
    testimonialsAggregateCount, testimonialsAggregateTitle, testimonialsAggregateSubtext, testimonialsAggregateCtaText,
    finalCtaHeading, finalCtaHeadingHighlight1, finalCtaHeadingBetween, finalCtaHeadingHighlight2,
    finalCtaSubheading, finalCtaButton, finalCtaFinePrint,
    announcementBarText, announcementBarMobileText
  },
  "harpConfirmationPage": *[_type == "harpConfirmationPage"][0]{
    confirmedBadge, headline, headlineHighlight, subheadline, formatLabel,
    preVslEyebrow, preVslHeading, preVslHeadingHighlight, preVslSubheading,
    dontForgetHeading, dontForgetHeadingHighlight,
    calendarCardTitle, calendarCardCta,
    liveRoomCardTitle, liveRoomCardSubtext, liveRoomCardCta,
    oldWayBadge, oldWayTitle, oldWayParagraphs,
    buildTogetherBadge, buildTogetherTitle, buildTogetherParagraphs,
    stepsHeading, stepsHeadingHighlight, stepsSubtext, stepsCtaText,
    actionPlanHeading, actionPlanHeadingHighlight, actionPlanSubtext,
    action1Title, action1Desc, action1Button,
    action2Title, action2Desc, action2Button,
    action3Title, action3Desc, action3Strongline, action3Button,
    faqVideosHeading, faqVideosHeadingHighlight, faqVideosSubtext,
    faqVideos[]{title, desc}, textFaqs[]{q, a},
    realResultsHeading, realResultsHeadingHighlight, realResultsSubtext,
    testimonials[]{name, headline, body, avatarUrl, avatarInitial},
    urgencyTitle, urgencyBody, urgencyCtaText,
    moreProofHeading, moreProofHeadingHighlight, moreProofSubtext,
    learnLiveHeading, learnLiveHeadingHighlight, learnLiveSubtext, learnLiveItems[]{icon, text},
    surveyModalTitle, surveyModalSubtext
  },
  "harpTrainingPage": *[_type == "harpTrainingPage"][0]{
    eyebrow, headline, headlineHighlight, subheadline, subtext, ctaButtonText,
    modalTitle, modalSubtext
  },
  "harpWatchPage": *[_type == "harpWatchPage"][0]{
    headline, headlineHighlight, headlineAfter, subheadline, ctaButtonText,
    urgencyCardTitle, urgencyCardBody, urgencyCardCta,
    proofHeading, proofHeadingHighlight, proofSubtext,
    finalCtaTitle, finalCtaBody
  },
  "harpApplyPage": *[_type == "harpApplyPage"][0]{
    backLink, qualifierText, headline, headlineHighlight, headlineAfter, subheadline
  },
  "harpCallConfirmedPage": *[_type == "harpCallConfirmedPage"][0]{
    heroBadge, headline, headlineHighlight, subheadline,
    headerCalendarBtn, headerEmailBtn,
    step1Eyebrow, step1Title,
    nextStepsTitle, nextStepsSubtext,
    step2Title, step2Desc, step2Button,
    step3Title, step3Desc, step3Button,
    step4Title, step4Desc, step4Strongline,
    preparedTitle, preparedIntro, preparedBullets, preparedOutro,
    faqSectionTitle, faqSectionSubtext, faqVideos[]{title, desc},
    interviewsHeading, interviewsHeadingHighlight,
    proofHeading
  },
  "harpAlmostTherePage": *[_type == "harpAlmostTherePage"][0]{
    heroHeadline, progressBarLabel,
    otoEyebrow, otoHeadline, priceLine, subtextIntro, subtextBody,
    kitHeading, kitItems[]{icon, title, desc},
    priceCardTodayLabel, priceCardPrice, priceCardExpiry, priceCardCta,
    priceCardSecureText, priceCardGuaranteeText,
    noThanksLabel, noThanksSublabel,
    checkoutEyebrow, checkoutHeading, checkoutHeadingHighlight, checkoutSubtext
  },
  "harpDmQualifierPage": *[_type == "harpDmQualifierPage"][0]{
    headline, headlineHighlight, subtext
  },
  "harpSiteLayout": *[_type == "harpSiteLayout"][0]{
    headerNextLabelPrefix, headerCtaDesktop, headerCtaMobile,
    regModalTitle,
    footerBrandName, footerEmail, footerDisclaimer, footerCopyright,
    vslFooterFullDisclaimer, vslFooterCompactDisclaimer, vslFooterCopyright
  },
  "harpSettings": *[_type == "harpSettings"][0]{
    webinarDate, webinarTime, webinarTimezone, iClosedBookingUrl
  },
  "videoLibrary": *[_type == "videoLibrary"][0]{
    harpVslVideoId, harpPreCallVideoId, harpConfirmationVideoId,
    interview1Id, interview2Id, interview3Id,
    faq1Id, faq2Id, faq3Id, faq4Id, faq5Id, faq6Id
  }
}`
