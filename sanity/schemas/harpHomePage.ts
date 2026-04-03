import { defineType, defineField } from 'sanity'

export const harpHomePage = defineType({
  name: 'harpHomePage',
  title: 'Harp — Home Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'The main bold headline at the top of the page',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headlineHighlight',
      title: 'Headline Highlight',
      type: 'string',
      description: 'The highlighted/gold portion of the headline',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headlineAfter',
      title: 'Headline After',
      type: 'string',
      description: 'Text that appears after the highlighted portion',
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'text',
      rows: 3,
      description: 'The paragraph below the main headline',
    }),
    defineField({
      name: 'announcementBarText',
      title: 'Announcement Bar Text',
      type: 'string',
      description: 'The gold bar text at the very top of the page',
    }),
    defineField({
      name: 'announcementBarMobileText',
      title: 'Announcement Bar Mobile Text',
      type: 'string',
      description: 'Shorter version shown on mobile screens',
    }),
  ],
})
