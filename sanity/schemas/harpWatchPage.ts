import { defineType, defineField } from 'sanity'

export const harpWatchPage = defineType({
  name: 'harpWatchPage',
  title: 'Harp — Watch Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'Main headline above the video',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headlineHighlight',
      title: 'Headline Highlight',
      type: 'string',
      description: 'Gold highlighted portion',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headlineAfter',
      title: 'Headline After',
      type: 'string',
      description: 'Text after the highlight',
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'text',
      rows: 2,
      description: 'Italic text below the headline',
    }),
    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'string',
      description: 'Text on the main call-to-action button below the video',
    }),
  ],
})
