import { defineType, defineField } from 'sanity'

export const harpTrainingPage = defineType({
  name: 'harpTrainingPage',
  title: 'Harp — Training Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', description: 'e.g. "Free Training Reveals..."' }),
    defineField({ name: 'headline', title: 'Headline', type: 'string', validation: r => r.required() }),
    defineField({ name: 'headlineHighlight', title: 'Headline Highlight', type: 'string', validation: r => r.required() }),
    defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3 }),
    defineField({ name: 'subtext', title: 'Subtext (italic)', type: 'text', rows: 2 }),
    defineField({ name: 'ctaButtonText', title: 'CTA Button', type: 'string', description: 'Main CTA below the video thumbnail' }),
    defineField({ name: 'modalTitle', title: 'Modal Title', type: 'string' }),
    defineField({ name: 'modalSubtext', title: 'Modal Subtext', type: 'string' }),
  ],
})
