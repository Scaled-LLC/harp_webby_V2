import { defineType, defineField } from 'sanity'

export const harpConfirmationPage = defineType({
  name: 'harpConfirmationPage',
  title: 'Harp — Confirmation Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: 'Hero' },
    { name: 'preVsl', title: 'Pre-VSL' },
    { name: 'dontForget', title: "Don't Forget" },
    { name: 'oldNew', title: 'Old / New Way' },
    { name: 'actionPlan', title: 'Action Plan' },
    { name: 'faq', title: 'FAQs' },
    { name: 'results', title: 'Real Results' },
    { name: 'proof', title: 'More Proof' },
    { name: 'learn', title: 'Learn Live' },
    { name: 'modal', title: 'Survey Modal' },
  ],
  fields: [
    // ── Hero ──
    defineField({ name: 'confirmedBadge', title: 'Confirmed Badge', type: 'string', group: 'hero' }),
    defineField({ name: 'headline', title: 'Headline', type: 'string', group: 'hero', validation: r => r.required() }),
    defineField({ name: 'headlineHighlight', title: 'Headline Highlight', type: 'string', group: 'hero' }),
    defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2, group: 'hero' }),
    defineField({ name: 'formatLabel', title: 'Format Label', type: 'string', group: 'hero', description: 'e.g. "Live Webinar"' }),

    // ── Pre-VSL ──
    defineField({ name: 'preVslEyebrow', title: 'Eyebrow', type: 'string', group: 'preVsl', description: 'Use {day} for webinar day' }),
    defineField({ name: 'preVslHeading', title: 'Heading', type: 'string', group: 'preVsl' }),
    defineField({ name: 'preVslHeadingHighlight', title: 'Heading Highlight', type: 'string', group: 'preVsl' }),
    defineField({ name: 'preVslSubheading', title: 'Subheading', type: 'text', rows: 2, group: 'preVsl', description: 'Use {day} for webinar day' }),

    // ── Don't Forget ──
    defineField({ name: 'dontForgetHeading', title: 'Heading', type: 'string', group: 'dontForget' }),
    defineField({ name: 'dontForgetHeadingHighlight', title: 'Heading Highlight', type: 'string', group: 'dontForget' }),
    defineField({ name: 'calendarCardTitle', title: 'Calendar Card Title', type: 'string', group: 'dontForget' }),
    defineField({ name: 'calendarCardCta', title: 'Calendar CTA', type: 'string', group: 'dontForget' }),
    defineField({ name: 'liveRoomCardTitle', title: 'Live Room Card Title', type: 'string', group: 'dontForget' }),
    defineField({ name: 'liveRoomCardSubtext', title: 'Live Room Subtext', type: 'string', group: 'dontForget' }),
    defineField({ name: 'liveRoomCardCta', title: 'Live Room CTA', type: 'string', group: 'dontForget' }),

    // ── Old Way / New Way ──
    defineField({ name: 'oldWayBadge', title: 'Old Way Badge', type: 'string', group: 'oldNew' }),
    defineField({ name: 'oldWayTitle', title: 'Old Way Title', type: 'string', group: 'oldNew' }),
    defineField({ name: 'oldWayParagraphs', title: 'Old Way Paragraphs', type: 'array', of: [{ type: 'text', rows: 3 }], group: 'oldNew' }),
    defineField({ name: 'buildTogetherBadge', title: 'Build Together Badge', type: 'string', group: 'oldNew' }),
    defineField({ name: 'buildTogetherTitle', title: 'Build Together Title', type: 'string', group: 'oldNew' }),
    defineField({ name: 'buildTogetherParagraphs', title: 'Build Together Paragraphs', type: 'array', of: [{ type: 'text', rows: 3 }], group: 'oldNew' }),
    defineField({ name: 'stepsHeading', title: 'Steps Heading', type: 'string', group: 'oldNew' }),
    defineField({ name: 'stepsHeadingHighlight', title: 'Steps Heading Highlight', type: 'string', group: 'oldNew' }),
    defineField({ name: 'stepsSubtext', title: 'Steps Subtext', type: 'text', rows: 2, group: 'oldNew' }),
    defineField({ name: 'stepsCtaText', title: 'Steps CTA', type: 'string', group: 'oldNew' }),

    // ── Action Plan ──
    defineField({ name: 'actionPlanHeading', title: 'Action Plan Heading', type: 'string', group: 'actionPlan' }),
    defineField({ name: 'actionPlanHeadingHighlight', title: 'Action Plan Heading Highlight', type: 'string', group: 'actionPlan' }),
    defineField({ name: 'actionPlanSubtext', title: 'Action Plan Subtext', type: 'string', group: 'actionPlan', description: 'Use {day} for webinar day' }),
    defineField({ name: 'action1Title', title: 'Step 1 Title', type: 'string', group: 'actionPlan' }),
    defineField({ name: 'action1Desc', title: 'Step 1 Description', type: 'text', rows: 3, group: 'actionPlan' }),
    defineField({ name: 'action1Button', title: 'Step 1 Button', type: 'string', group: 'actionPlan' }),
    defineField({ name: 'action2Title', title: 'Step 2 Title', type: 'string', group: 'actionPlan' }),
    defineField({ name: 'action2Desc', title: 'Step 2 Description', type: 'text', rows: 3, group: 'actionPlan' }),
    defineField({ name: 'action2Button', title: 'Step 2 Button', type: 'string', group: 'actionPlan' }),
    defineField({ name: 'action3Title', title: 'Step 3 Title', type: 'string', group: 'actionPlan' }),
    defineField({ name: 'action3Desc', title: 'Step 3 Description', type: 'text', rows: 4, group: 'actionPlan', description: 'Use {day} for webinar day' }),
    defineField({ name: 'action3Strongline', title: 'Step 3 Strong Line', type: 'string', group: 'actionPlan' }),
    defineField({ name: 'action3Button', title: 'Step 3 Button', type: 'string', group: 'actionPlan' }),

    // ── FAQs ──
    defineField({ name: 'faqVideosHeading', title: 'FAQ Videos Heading', type: 'string', group: 'faq' }),
    defineField({ name: 'faqVideosHeadingHighlight', title: 'FAQ Videos Highlight', type: 'string', group: 'faq' }),
    defineField({ name: 'faqVideosSubtext', title: 'FAQ Videos Subtext', type: 'string', group: 'faq' }),
    defineField({
      name: 'faqVideos',
      title: 'FAQ Video Items (6)',
      type: 'array',
      group: 'faq',
      of: [
        {
          type: 'object',
          name: 'faqVideo',
          fields: [
            { name: 'title', title: 'Question Title', type: 'string' },
            { name: 'desc', title: 'Description', type: 'text', rows: 3 },
          ],
          preview: { select: { title: 'title' } },
        },
      ],
    }),
    defineField({
      name: 'textFaqs',
      title: 'Text FAQs',
      type: 'array',
      group: 'faq',
      of: [
        {
          type: 'object',
          name: 'textFaq',
          fields: [
            { name: 'q', title: 'Question', type: 'string' },
            { name: 'a', title: 'Answer', type: 'text', rows: 5 },
          ],
          preview: { select: { title: 'q' } },
        },
      ],
    }),

    // ── Real Results ──
    defineField({ name: 'realResultsHeading', title: 'Real Results Heading', type: 'string', group: 'results' }),
    defineField({ name: 'realResultsHeadingHighlight', title: 'Heading Highlight', type: 'string', group: 'results' }),
    defineField({ name: 'realResultsSubtext', title: 'Subtext', type: 'string', group: 'results' }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      group: 'results',
      of: [
        {
          type: 'object',
          name: 'testimonial',
          fields: [
            { name: 'name', title: 'Name', type: 'string' },
            { name: 'headline', title: 'Headline', type: 'string' },
            { name: 'body', title: 'Body', type: 'text', rows: 3 },
            { name: 'avatarUrl', title: 'Avatar URL (optional)', type: 'url' },
            { name: 'avatarInitial', title: 'Avatar Initial (if no URL)', type: 'string' },
          ],
          preview: { select: { title: 'name', subtitle: 'headline' } },
        },
      ],
    }),
    defineField({ name: 'urgencyTitle', title: 'Urgency Card Title', type: 'string', group: 'results' }),
    defineField({ name: 'urgencyBody', title: 'Urgency Card Body', type: 'text', rows: 3, group: 'results' }),
    defineField({ name: 'urgencyCtaText', title: 'Urgency CTA', type: 'string', group: 'results' }),

    // ── More Proof ──
    defineField({ name: 'moreProofHeading', title: 'More Proof Heading', type: 'string', group: 'proof' }),
    defineField({ name: 'moreProofHeadingHighlight', title: 'Heading Highlight', type: 'string', group: 'proof' }),
    defineField({ name: 'moreProofSubtext', title: 'Subtext', type: 'string', group: 'proof' }),

    // ── Learn Live ──
    defineField({ name: 'learnLiveHeading', title: 'Learn Live Heading', type: 'string', group: 'learn' }),
    defineField({ name: 'learnLiveHeadingHighlight', title: 'Heading Highlight', type: 'string', group: 'learn' }),
    defineField({ name: 'learnLiveSubtext', title: 'Subtext', type: 'string', group: 'learn', description: 'Use {day} for webinar day' }),
    defineField({
      name: 'learnLiveItems',
      title: 'Learn Live Bullets',
      type: 'array',
      group: 'learn',
      of: [
        {
          type: 'object',
          name: 'learnItem',
          fields: [
            { name: 'icon', title: 'Material Icon', type: 'string' },
            { name: 'text', title: 'Text', type: 'string' },
          ],
          preview: { select: { title: 'text' } },
        },
      ],
    }),

    // ── Survey Modal ──
    defineField({ name: 'surveyModalTitle', title: 'Modal Title', type: 'string', group: 'modal' }),
    defineField({ name: 'surveyModalSubtext', title: 'Modal Subtext', type: 'string', group: 'modal' }),
  ],
})
