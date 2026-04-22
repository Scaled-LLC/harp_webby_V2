import { defineType, defineField } from 'sanity'

export const harpSiteLayout = defineType({
  name: 'harpSiteLayout',
  title: 'Harp — Site Layout',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'header', title: 'Header' },
    { name: 'webinarModal', title: 'Reg Modal' },
    { name: 'footer', title: 'Webinar Footer' },
    { name: 'vslFooter', title: 'VSL Footer' },
  ],
  fields: [
    // ── Header ──
    defineField({ name: 'headerNextLabelPrefix', title: 'Header "Next Session" Prefix', type: 'string', group: 'header' }),
    defineField({ name: 'headerCtaDesktop', title: 'Header Desktop CTA', type: 'string', group: 'header' }),
    defineField({ name: 'headerCtaMobile', title: 'Header Mobile CTA', type: 'string', group: 'header' }),

    // ── Reg Modal ──
    defineField({ name: 'regModalTitle', title: 'Reg Modal Title', type: 'string', group: 'webinarModal' }),

    // ── Webinar Footer ──
    defineField({ name: 'footerBrandName', title: 'Brand Line', type: 'string', group: 'footer' }),
    defineField({ name: 'footerEmail', title: 'Contact Email', type: 'string', group: 'footer' }),
    defineField({ name: 'footerDisclaimer', title: 'Disclaimer Paragraph', type: 'text', rows: 4, group: 'footer' }),
    defineField({ name: 'footerCopyright', title: 'Copyright Line', type: 'string', group: 'footer' }),

    // ── VSL Footer ──
    defineField({ name: 'vslFooterFullDisclaimer', title: 'Full Disclaimer', type: 'text', rows: 4, group: 'vslFooter' }),
    defineField({ name: 'vslFooterCompactDisclaimer', title: 'Compact Disclaimer', type: 'text', rows: 2, group: 'vslFooter' }),
    defineField({ name: 'vslFooterCopyright', title: 'VSL Copyright', type: 'string', group: 'vslFooter' }),
  ],
})
