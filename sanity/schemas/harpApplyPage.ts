import { defineType, defineField } from 'sanity'

export const harpApplyPage = defineType({
  name: 'harpApplyPage',
  title: 'Harp — Apply Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'qualifierText',
      title: 'Qualifier Text',
      type: 'string',
      description: 'Italic qualifier text above the headline (e.g. *Only for agency owners...)',
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'Main headline',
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
      description: 'Text below the headline',
    }),
  ],
})
