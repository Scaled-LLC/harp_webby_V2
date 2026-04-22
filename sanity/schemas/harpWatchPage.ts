import { defineType, defineField } from 'sanity'

export const harpWatchPage = defineType({
  name: 'harpWatchPage',
  title: 'Harp — Watch Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({ name: 'headline', title: 'Headline', type: 'string', validation: r => r.required() }),
    defineField({ name: 'headlineHighlight', title: 'Headline Highlight', type: 'string', validation: r => r.required() }),
    defineField({ name: 'headlineAfter', title: 'Headline After', type: 'string' }),
    defineField({ name: 'subheadline', title: 'Subheadline (italic)', type: 'text', rows: 2 }),
    defineField({ name: 'ctaButtonText', title: 'CTA Button', type: 'string' }),

    // CTA card between testimonials
    defineField({ name: 'urgencyCardTitle', title: 'Urgency Card Title', type: 'string' }),
    defineField({ name: 'urgencyCardBody', title: 'Urgency Card Body', type: 'text', rows: 3 }),
    defineField({ name: 'urgencyCardCta', title: 'Urgency Card CTA', type: 'string' }),

    // Proof section
    defineField({ name: 'proofHeading', title: 'Proof Heading', type: 'string' }),
    defineField({ name: 'proofHeadingHighlight', title: 'Proof Heading Highlight', type: 'string' }),
    defineField({ name: 'proofSubtext', title: 'Proof Subtext', type: 'string' }),

    // Final CTA card
    defineField({ name: 'finalCtaTitle', title: 'Final CTA Title', type: 'string' }),
    defineField({ name: 'finalCtaBody', title: 'Final CTA Body', type: 'string' }),
  ],
})
