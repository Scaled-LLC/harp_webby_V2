import { defineType, defineField } from 'sanity'

export const harpAlmostTherePage = defineType({
  name: 'harpAlmostTherePage',
  title: 'Harp — Almost There (OTO)',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: 'Hero' },
    { name: 'offer', title: 'Offer' },
    { name: 'kit', title: 'Kit' },
    { name: 'pricing', title: 'Pricing Card' },
    { name: 'checkout', title: 'Checkout' },
  ],
  fields: [
    // ── Hero ──
    defineField({ name: 'heroHeadline', title: 'Hero Headline', type: 'string', group: 'hero', validation: r => r.required() }),
    defineField({ name: 'progressBarLabel', title: 'Progress Bar Label', type: 'string', group: 'hero' }),

    // ── Offer ──
    defineField({ name: 'otoEyebrow', title: 'OTO Eyebrow (gold)', type: 'string', group: 'offer', description: 'e.g. "One-Time Offer:"' }),
    defineField({ name: 'otoHeadline', title: 'OTO Headline', type: 'string', group: 'offer' }),
    defineField({ name: 'priceLine', title: 'Price Line', type: 'string', group: 'offer' }),
    defineField({ name: 'subtextIntro', title: 'Subtext Intro', type: 'string', group: 'offer', description: 'e.g. "Before {day}" — use {day} token' }),
    defineField({ name: 'subtextBody', title: 'Subtext Body', type: 'text', rows: 3, group: 'offer' }),

    // ── Kit ──
    defineField({ name: 'kitHeading', title: 'Kit Heading', type: 'string', group: 'kit' }),
    defineField({
      name: 'kitItems',
      title: 'Kit Items (3)',
      type: 'array',
      group: 'kit',
      of: [
        {
          type: 'object',
          name: 'kitItem',
          fields: [
            { name: 'icon', title: 'Material Icon', type: 'string' },
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'desc', title: 'Description', type: 'text', rows: 4, description: 'Use {day} for webinar day' },
          ],
          preview: { select: { title: 'title' } },
        },
      ],
    }),

    // ── Pricing Card ──
    defineField({ name: 'priceCardTodayLabel', title: 'Today Label', type: 'string', group: 'pricing' }),
    defineField({ name: 'priceCardPrice', title: 'Price', type: 'string', group: 'pricing' }),
    defineField({ name: 'priceCardExpiry', title: 'Expiry Text', type: 'string', group: 'pricing' }),
    defineField({ name: 'priceCardCta', title: 'Yes CTA', type: 'string', group: 'pricing' }),
    defineField({ name: 'priceCardSecureText', title: 'Secure Text', type: 'string', group: 'pricing' }),
    defineField({ name: 'priceCardGuaranteeText', title: 'Guarantee Text', type: 'string', group: 'pricing' }),
    defineField({ name: 'noThanksLabel', title: 'No Thanks Label', type: 'string', group: 'pricing' }),
    defineField({ name: 'noThanksSublabel', title: 'No Thanks Sublabel', type: 'string', group: 'pricing' }),

    // ── Checkout ──
    defineField({ name: 'checkoutEyebrow', title: 'Checkout Eyebrow', type: 'string', group: 'checkout' }),
    defineField({ name: 'checkoutHeading', title: 'Checkout Heading', type: 'string', group: 'checkout' }),
    defineField({ name: 'checkoutHeadingHighlight', title: 'Heading Highlight', type: 'string', group: 'checkout' }),
    defineField({ name: 'checkoutSubtext', title: 'Subtext', type: 'string', group: 'checkout' }),
  ],
})
