import { defineType, defineField } from 'sanity'

export const harpCallConfirmedPage = defineType({
  name: 'harpCallConfirmedPage',
  title: 'Harp — Call Confirmed Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: 'Hero' },
    { name: 'header', title: 'Header' },
    { name: 'step1', title: 'Step 1 Video' },
    { name: 'nextSteps', title: 'Next Steps' },
    { name: 'prepared', title: 'Come Prepared' },
    { name: 'faq', title: 'FAQ Videos' },
    { name: 'interviews', title: 'Interviews' },
    { name: 'proof', title: 'Proof' },
  ],
  fields: [
    // ── Hero ──
    defineField({ name: 'heroBadge', title: 'Hero Badge', type: 'string', group: 'hero' }),
    defineField({ name: 'headline', title: 'Headline', type: 'string', group: 'hero', validation: r => r.required() }),
    defineField({ name: 'headlineHighlight', title: 'Headline Highlight', type: 'string', group: 'hero', validation: r => r.required() }),
    defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2, group: 'hero' }),

    // ── Header Buttons ──
    defineField({ name: 'headerCalendarBtn', title: 'Header Calendar Button', type: 'string', group: 'header' }),
    defineField({ name: 'headerEmailBtn', title: 'Header Email Button', type: 'string', group: 'header' }),

    // ── Step 1 ──
    defineField({ name: 'step1Eyebrow', title: 'Step 1 Eyebrow', type: 'string', group: 'step1' }),
    defineField({ name: 'step1Title', title: 'Step 1 Title', type: 'string', group: 'step1' }),

    // ── Next Steps ──
    defineField({ name: 'nextStepsTitle', title: 'Next Steps Title', type: 'string', group: 'nextSteps' }),
    defineField({ name: 'nextStepsSubtext', title: 'Next Steps Subtext', type: 'string', group: 'nextSteps' }),
    defineField({ name: 'step2Title', title: 'Step 2 Title', type: 'string', group: 'nextSteps' }),
    defineField({ name: 'step2Desc', title: 'Step 2 Description', type: 'text', rows: 3, group: 'nextSteps' }),
    defineField({ name: 'step2Button', title: 'Step 2 Button', type: 'string', group: 'nextSteps' }),
    defineField({ name: 'step3Title', title: 'Step 3 Title', type: 'string', group: 'nextSteps' }),
    defineField({ name: 'step3Desc', title: 'Step 3 Description', type: 'text', rows: 3, group: 'nextSteps' }),
    defineField({ name: 'step3Button', title: 'Step 3 Button', type: 'string', group: 'nextSteps' }),
    defineField({ name: 'step4Title', title: 'Step 4 Title', type: 'string', group: 'nextSteps' }),
    defineField({ name: 'step4Desc', title: 'Step 4 Description', type: 'text', rows: 3, group: 'nextSteps' }),
    defineField({ name: 'step4Strongline', title: 'Step 4 Strong Line', type: 'string', group: 'nextSteps' }),

    // ── Come Prepared ──
    defineField({ name: 'preparedTitle', title: 'Prepared Title', type: 'string', group: 'prepared' }),
    defineField({ name: 'preparedIntro', title: 'Prepared Intro', type: 'string', group: 'prepared' }),
    defineField({ name: 'preparedBullets', title: 'Prepared Bullets', type: 'array', of: [{ type: 'string' }], group: 'prepared' }),
    defineField({ name: 'preparedOutro', title: 'Prepared Outro', type: 'text', rows: 3, group: 'prepared' }),

    // ── FAQ Videos ──
    defineField({ name: 'faqSectionTitle', title: 'FAQ Section Title', type: 'string', group: 'faq' }),
    defineField({ name: 'faqSectionSubtext', title: 'FAQ Section Subtext', type: 'string', group: 'faq' }),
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

    // ── Interviews ──
    defineField({ name: 'interviewsHeading', title: 'Interviews Heading', type: 'string', group: 'interviews' }),
    defineField({ name: 'interviewsHeadingHighlight', title: 'Heading Highlight', type: 'string', group: 'interviews' }),

    // ── Proof ──
    defineField({ name: 'proofHeading', title: 'Proof Heading', type: 'string', group: 'proof' }),
  ],
})
