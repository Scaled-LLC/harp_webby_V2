import { defineType, defineField } from 'sanity'

export const samZiaVslApplyPage = defineType({
  name: 'samZiaVslApplyPage',
  title: 'Sam Zia — VSL + Apply Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'Headline above the video',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headlineHighlight',
      title: 'Headline Highlight',
      type: 'string',
      description: 'Red highlighted portion',
      validation: (rule) => rule.required(),
    }),
  ],
})
