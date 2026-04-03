import { defineType, defineField } from 'sanity'

export const samZiaCallConfirmedPage = defineType({
  name: 'samZiaCallConfirmedPage',
  title: 'Sam Zia — Call Confirmed Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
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
      description: 'Red highlighted portion',
      validation: (rule) => rule.required(),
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
