import { defineType, defineField } from 'sanity'

const iconOptions = [
  { title: 'Puzzle', value: 'puzzle' },
  { title: 'Dollar', value: 'dollar' },
  { title: 'Chart', value: 'chart' },
  { title: 'People', value: 'people' },
  { title: 'Sliders', value: 'sliders' },
  { title: 'Clock', value: 'clock' },
]

const materialIconOptions = [
  { title: 'Route', value: 'route' },
  { title: 'Menu Book', value: 'menu_book' },
  { title: 'Forum', value: 'forum' },
  { title: 'Calendar', value: 'calendar_today' },
  { title: 'Check', value: 'check_circle' },
  { title: 'Rocket', value: 'rocket_launch' },
]

export const harpHomePage = defineType({
  name: 'harpHomePage',
  title: 'Harp — Home Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: 'Hero' },
    { name: 'reg', title: 'Reg Card' },
    { name: 'benefits', title: 'Benefits' },
    { name: 'bonuses', title: 'Bonuses' },
    { name: 'instructor', title: 'Instructor' },
    { name: 'testimonials', title: 'Testimonials' },
    { name: 'finalCta', title: 'Final CTA' },
    { name: 'announce', title: 'Announcement Bar' },
  ],
  fields: [
    // ── Hero ──
    defineField({ name: 'heroBadgeLabel', title: 'Hero Badge', type: 'string', group: 'hero', description: 'Small pill above the headline (e.g. "Free Live Training")' }),
    defineField({ name: 'headline', title: 'Headline', type: 'string', group: 'hero', validation: r => r.required() }),
    defineField({ name: 'headlineHighlight', title: 'Headline Highlight (gold)', type: 'string', group: 'hero', validation: r => r.required() }),
    defineField({ name: 'headlineAfter', title: 'Headline After', type: 'string', group: 'hero' }),
    defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3, group: 'hero' }),
    defineField({ name: 'heroLimitPillLabel', title: 'Limit Pill Label', type: 'string', group: 'hero', description: 'e.g. "Limited to 500"' }),
    defineField({ name: 'heroMobileCtaText', title: 'Mobile CTA Button', type: 'string', group: 'hero' }),

    // ── Reg Card ──
    defineField({ name: 'regCardBadge', title: 'Reg Card Badge', type: 'string', group: 'reg', description: 'e.g. "Limited to 500 Attendees"' }),
    defineField({ name: 'regCardTitle', title: 'Reg Card Title', type: 'string', group: 'reg' }),

    // ── Benefits ──
    defineField({ name: 'benefitsHeading', title: 'Benefits Heading', type: 'string', group: 'benefits' }),
    defineField({ name: 'benefitsHeadingHighlight', title: 'Benefits Heading Highlight', type: 'string', group: 'benefits' }),
    defineField({ name: 'benefitsSubheading', title: 'Benefits Subheading', type: 'text', rows: 3, group: 'benefits' }),
    defineField({
      name: 'benefits',
      title: 'Benefits (6)',
      type: 'array',
      group: 'benefits',
      of: [
        {
          type: 'object',
          name: 'benefit',
          fields: [
            { name: 'icon', title: 'Icon', type: 'string', options: { list: iconOptions } },
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'desc', title: 'Description', type: 'text', rows: 3 },
            { name: 'badge', title: 'Badge (optional)', type: 'string' },
          ],
          preview: { select: { title: 'title', subtitle: 'badge' } },
        },
      ],
    }),
    defineField({ name: 'benefitsCtaText', title: 'Benefits CTA', type: 'string', group: 'benefits', description: 'Use {day} for webinar day (e.g. "Claim Your Spot for {day}")' }),

    // ── Mid CTA ──
    defineField({ name: 'midCtaText', title: 'Mid CTA Button', type: 'string', group: 'finalCta', description: 'Use {day} for webinar day' }),

    // ── Bonuses ──
    defineField({ name: 'bonusesEyebrow', title: 'Bonuses Eyebrow', type: 'string', group: 'bonuses' }),
    defineField({ name: 'bonusesHeading', title: 'Bonuses Heading', type: 'string', group: 'bonuses' }),
    defineField({ name: 'bonusesHeadingHighlight', title: 'Bonuses Heading Highlight', type: 'string', group: 'bonuses' }),
    defineField({
      name: 'bonuses',
      title: 'Bonuses',
      type: 'array',
      group: 'bonuses',
      of: [
        {
          type: 'object',
          name: 'bonus',
          fields: [
            { name: 'icon', title: 'Material Icon', type: 'string', options: { list: materialIconOptions } },
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'desc', title: 'Description', type: 'text', rows: 2 },
          ],
          preview: { select: { title: 'title' } },
        },
      ],
    }),

    // ── Instructor ──
    defineField({ name: 'instructorEyebrow', title: 'Instructor Eyebrow', type: 'string', group: 'instructor' }),
    defineField({ name: 'instructorName', title: 'Instructor Name', type: 'string', group: 'instructor' }),
    defineField({ name: 'instructorPhotoCaptionLabel', title: 'Photo Caption Label', type: 'string', group: 'instructor', description: 'e.g. "Revenue Helped Generate"' }),
    defineField({ name: 'instructorPhotoCaptionValue', title: 'Photo Caption Value', type: 'string', group: 'instructor', description: 'e.g. "~$5M+"' }),
    defineField({
      name: 'instructorBio',
      title: 'Instructor Bio Paragraphs',
      type: 'array',
      group: 'instructor',
      of: [{ type: 'text', rows: 3 }],
    }),
    defineField({ name: 'instructorQuote', title: 'Instructor Quote', type: 'text', rows: 3, group: 'instructor' }),
    defineField({ name: 'instructorQuoteAuthor', title: 'Quote Author', type: 'string', group: 'instructor' }),
    defineField({ name: 'instructorCtaText', title: 'Instructor CTA Text', type: 'string', group: 'instructor', description: 'Use {day} for webinar day' }),

    // ── Testimonials ──
    defineField({ name: 'testimonialsHeading', title: 'Testimonials Heading', type: 'string', group: 'testimonials' }),
    defineField({ name: 'testimonialsHeadingHighlight', title: 'Testimonials Heading Highlight', type: 'string', group: 'testimonials' }),
    defineField({ name: 'testimonialsHeadingAfter', title: 'Testimonials Heading After', type: 'string', group: 'testimonials' }),
    defineField({ name: 'testimonialsSubheading', title: 'Testimonials Subheading', type: 'string', group: 'testimonials' }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      group: 'testimonials',
      of: [
        {
          type: 'object',
          name: 'testimonial',
          fields: [
            { name: 'name', title: 'Name', type: 'string' },
            { name: 'tagline', title: 'Tagline', type: 'string' },
            { name: 'text', title: 'Text', type: 'text', rows: 3 },
            { name: 'type', title: 'Type', type: 'string' },
            { name: 'result', title: 'Result Badge', type: 'string' },
            { name: 'avatarUrl', title: 'Avatar URL (optional)', type: 'url' },
            { name: 'avatarInitial', title: 'Avatar Initial (if no URL)', type: 'string' },
          ],
          preview: { select: { title: 'name', subtitle: 'result' } },
        },
      ],
    }),
    defineField({ name: 'testimonialsAggregateCount', title: 'Aggregate Count', type: 'string', group: 'testimonials', description: 'e.g. "200+"' }),
    defineField({ name: 'testimonialsAggregateTitle', title: 'Aggregate Title', type: 'string', group: 'testimonials' }),
    defineField({ name: 'testimonialsAggregateSubtext', title: 'Aggregate Subtext', type: 'text', rows: 2, group: 'testimonials' }),
    defineField({ name: 'testimonialsAggregateCtaText', title: 'Aggregate CTA', type: 'string', group: 'testimonials', description: 'Use {day} for webinar day' }),

    // ── Final CTA ──
    defineField({ name: 'finalCtaHeading', title: 'Final CTA Heading', type: 'string', group: 'finalCta' }),
    defineField({ name: 'finalCtaHeadingHighlight1', title: 'Final CTA Heading Highlight 1', type: 'string', group: 'finalCta' }),
    defineField({ name: 'finalCtaHeadingBetween', title: 'Final CTA Heading Between', type: 'string', group: 'finalCta' }),
    defineField({ name: 'finalCtaHeadingHighlight2', title: 'Final CTA Heading Highlight 2 ({day})', type: 'string', group: 'finalCta', description: 'Use {day} for webinar day' }),
    defineField({ name: 'finalCtaSubheading', title: 'Final CTA Subheading', type: 'text', rows: 2, group: 'finalCta' }),
    defineField({ name: 'finalCtaButton', title: 'Final CTA Button', type: 'string', group: 'finalCta' }),
    defineField({ name: 'finalCtaFinePrint', title: 'Final CTA Fine Print', type: 'string', group: 'finalCta' }),

    // ── Announcement Bar ──
    defineField({ name: 'announcementBarText', title: 'Announcement Bar Text', type: 'string', group: 'announce' }),
    defineField({ name: 'announcementBarMobileText', title: 'Mobile Version', type: 'string', group: 'announce' }),
  ],
})
