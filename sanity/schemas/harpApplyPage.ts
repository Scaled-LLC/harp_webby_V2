import { defineType, defineField } from 'sanity'

export const harpApplyPage = defineType({
  name: 'harpApplyPage',
  title: 'Harp — Apply Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({ name: 'backLink', title: 'Back Link Label', type: 'string', description: 'Header link back to training (e.g. "Back to training")' }),
    defineField({ name: 'qualifierText', title: 'Qualifier Text (italic)', type: 'string' }),
    defineField({ name: 'headline', title: 'Headline', type: 'string', validation: r => r.required() }),
    defineField({ name: 'headlineHighlight', title: 'Headline Highlight', type: 'string', validation: r => r.required() }),
    defineField({ name: 'headlineAfter', title: 'Headline After', type: 'string' }),
    defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2 }),
  ],
})
