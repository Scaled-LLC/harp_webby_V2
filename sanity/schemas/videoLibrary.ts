import { defineType, defineField } from 'sanity'

export const videoLibrary = defineType({
  name: 'videoLibrary',
  title: 'Video Library',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fieldsets: [
    { name: 'mainVideos', title: 'Main Videos', options: { collapsible: true } },
    { name: 'interviewVideos', title: 'Interview Videos', options: { collapsible: true } },
    { name: 'faqVideos', title: 'FAQ Videos', options: { collapsible: true } },
  ],
  fields: [
    // ── Main Videos ──
    defineField({
      name: 'harpVslVideoId',
      title: 'Harp VSL Video ID',
      type: 'string',
      fieldset: 'mainVideos',
      description:
        'Wistia Video ID for the main VSL on the Watch page. Find this in your Wistia dashboard URL.',
    }),
    defineField({
      name: 'harpPreCallVideoId',
      title: 'Harp Pre-Call Video ID',
      type: 'string',
      fieldset: 'mainVideos',
      description: 'Video shown before strategy call on the Call Confirmed page',
    }),
    defineField({
      name: 'harpConfirmationVideoId',
      title: 'Harp Confirmation Video ID',
      type: 'string',
      fieldset: 'mainVideos',
      description: 'Pre-webinar video on the Confirmation page',
    }),
    defineField({
      name: 'samZiaVslVideoId',
      title: 'Sam Zia VSL Video ID',
      type: 'string',
      fieldset: 'mainVideos',
      description: 'Sam Zia VSL video ID',
    }),
    defineField({
      name: 'samZiaPreCallVideoId',
      title: 'Sam Zia Pre-Call Video ID',
      type: 'string',
      fieldset: 'mainVideos',
      description: 'Sam Zia pre-call prep video',
    }),

    // ── Interview Videos ──
    defineField({
      name: 'interview1Id',
      title: 'Interview Video 1',
      type: 'string',
      fieldset: 'interviewVideos',
      description: 'Interview video 1 — shown on Watch and Call Confirmed pages',
    }),
    defineField({
      name: 'interview2Id',
      title: 'Interview Video 2',
      type: 'string',
      fieldset: 'interviewVideos',
      description: 'Interview video 2',
    }),
    defineField({
      name: 'interview3Id',
      title: 'Interview Video 3',
      type: 'string',
      fieldset: 'interviewVideos',
      description: 'Interview video 3',
    }),

    // ── FAQ Videos ──
    defineField({
      name: 'faq1Id',
      title: 'FAQ: What is the Harp Media Method?',
      type: 'string',
      fieldset: 'faqVideos',
      description: 'FAQ: What is the Harp Media Method?',
    }),
    defineField({
      name: 'faq2Id',
      title: 'FAQ: Who is this for?',
      type: 'string',
      fieldset: 'faqVideos',
      description: 'FAQ: Who is this for?',
    }),
    defineField({
      name: 'faq3Id',
      title: 'FAQ: How long until I see results?',
      type: 'string',
      fieldset: 'faqVideos',
      description: 'FAQ: How long until I see results?',
    }),
    defineField({
      name: 'faq4Id',
      title: 'FAQ: What if I already run ads?',
      type: 'string',
      fieldset: 'faqVideos',
      description: 'FAQ: What if I already run ads?',
    }),
    defineField({
      name: 'faq5Id',
      title: 'FAQ: Do I need a big budget?',
      type: 'string',
      fieldset: 'faqVideos',
      description: 'FAQ: Do I need a big budget?',
    }),
    defineField({
      name: 'faq6Id',
      title: 'FAQ: How is this different?',
      type: 'string',
      fieldset: 'faqVideos',
      description: 'FAQ: How is this different?',
    }),
  ],
})
