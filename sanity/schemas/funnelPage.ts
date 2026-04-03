import { defineType, defineField } from 'sanity'

export const funnelPage = defineType({
  name: 'funnelPage',
  title: 'Funnel Page',
  type: 'document',
  fields: [
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'string',
      description: 'Unique identifier (e.g., "harp-home", "harp-watch", "sam-zia-landing")',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'object',
      fields: [
        defineField({
          name: 'before',
          title: 'Text Before Highlight',
          type: 'string',
          description: 'Text before the highlighted portion',
        }),
        defineField({
          name: 'highlight',
          title: 'Highlighted Text',
          type: 'string',
          description: 'The highlighted/gradient portion of the headline',
        }),
        defineField({
          name: 'after',
          title: 'Text After Highlight',
          type: 'string',
          description: 'Text after the highlighted portion',
        }),
      ],
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'videoEmbedId',
      title: 'Video Embed ID',
      type: 'string',
      description: 'Wistia media ID for the page video (if any)',
    }),
  ],
  preview: {
    select: { title: 'slug' },
  },
})
