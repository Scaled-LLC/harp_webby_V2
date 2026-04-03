import { defineType, defineField } from 'sanity'

export const testimonialVideo = defineType({
  name: 'testimonialVideo',
  title: 'Testimonial Video',
  type: 'document',
  fields: [
    defineField({
      name: 'funnel',
      title: 'Funnel',
      type: 'string',
      options: {
        list: [
          { title: 'Harp', value: 'harp' },
          { title: 'Sam Zia', value: 'sam-zia' },
        ],
      },
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'wistiaMediaId',
      title: 'Wistia Media ID',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'funnel' },
  },
})
