import { defineType, defineField } from 'sanity'

export const harpDmQualifierPage = defineType({
  name: 'harpDmQualifierPage',
  title: 'Harp — DM Qualifier Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({ name: 'headline', title: 'Headline', type: 'string', validation: r => r.required() }),
    defineField({ name: 'headlineHighlight', title: 'Headline Highlight', type: 'string' }),
    defineField({ name: 'subtext', title: 'Subtext', type: 'text', rows: 3 }),
  ],
})
