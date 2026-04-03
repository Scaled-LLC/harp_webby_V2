import { defineType, defineField } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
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
      name: 'announcementBarText',
      title: 'Announcement Bar Text',
      type: 'string',
      description: 'Text shown in the top announcement bar',
    }),
    defineField({
      name: 'webinarDate',
      title: 'Webinar Date',
      type: 'date',
      description: 'The date of the webinar (e.g. 2026-04-05)',
      options: { dateFormat: 'YYYY-MM-DD' },
    }),
    defineField({
      name: 'webinarTime',
      title: 'Webinar Time',
      type: 'string',
      description: 'Time in 12h format, e.g. "7:00 PM"',
      validation: rule => rule.regex(/^\d{1,2}:\d{2}\s?(AM|PM)$/i, { name: 'time format', invert: false }),
    }),
    defineField({
      name: 'webinarTimezone',
      title: 'Webinar Timezone',
      type: 'string',
      description: 'Timezone abbreviation shown to users, e.g. "EST", "PST", "CST"',
      options: {
        list: [
          { title: 'EST (Eastern)', value: 'EST' },
          { title: 'CST (Central)', value: 'CST' },
          { title: 'MST (Mountain)', value: 'MST' },
          { title: 'PST (Pacific)', value: 'PST' },
        ],
      },
    }),
    defineField({
      name: 'iClosedBookingUrl',
      title: 'iClosed Booking URL',
      type: 'url',
      description: 'Full URL for the iClosed booking widget',
    }),
  ],
  preview: {
    select: { title: 'funnel' },
  },
})
