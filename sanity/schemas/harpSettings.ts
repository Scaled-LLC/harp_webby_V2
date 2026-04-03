import { defineType, defineField } from 'sanity'

export const harpSettings = defineType({
  name: 'harpSettings',
  title: 'Harp — Settings',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'webinarDate',
      title: 'Webinar Date',
      type: 'date',
      description: 'The date of the webinar',
    }),
    defineField({
      name: 'webinarTime',
      title: 'Webinar Time',
      type: 'string',
      description: 'What time the webinar starts',
      options: {
        list: [
          '7:00 PM',
          '8:00 PM',
          '6:00 PM',
          '5:00 PM',
          '4:00 PM',
          '3:00 PM',
          '2:00 PM',
          '1:00 PM',
          '12:00 PM',
          '11:00 AM',
          '10:00 AM',
          '9:00 AM',
        ],
      },
    }),
    defineField({
      name: 'webinarTimezone',
      title: 'Webinar Timezone',
      type: 'string',
      description: 'Timezone shown to attendees',
      options: {
        list: ['EST', 'CST', 'MST', 'PST'],
      },
    }),
    defineField({
      name: 'iClosedBookingUrl',
      title: 'iClosed Booking URL',
      type: 'url',
      description: 'The full iClosed booking widget URL for the Harp funnel',
    }),
  ],
})
