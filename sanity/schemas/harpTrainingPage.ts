import { defineType, defineField } from 'sanity'

export const harpTrainingPage = defineType({
  name: 'harpTrainingPage',
  title: 'Harp — Training Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'Main headline on the training opt-in page',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headlineHighlight',
      title: 'Headline Highlight',
      type: 'string',
      description: 'Gold highlighted text in the headline',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'text',
      rows: 3,
      description: 'Paragraph below the headline',
    }),
    defineField({
      name: 'subtext',
      title: 'Subtext',
      type: 'text',
      rows: 2,
      description: 'Italic text below the subheadline',
    }),
  ],
})
