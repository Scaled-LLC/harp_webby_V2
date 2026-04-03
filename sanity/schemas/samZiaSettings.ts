import { defineType, defineField } from 'sanity'

export const samZiaSettings = defineType({
  name: 'samZiaSettings',
  title: 'Sam Zia — Settings',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'iClosedBookingUrl',
      title: 'iClosed Booking URL',
      type: 'url',
      description: 'The full iClosed booking widget URL for the Sam Zia funnel',
    }),
  ],
})
