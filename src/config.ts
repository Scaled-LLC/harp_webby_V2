export const config = {
  supabase: {
    url: 'https://ulsrfseshjkmttxoltjx.supabase.co',
    anonKey: 'sb_publishable_Fc15jaLVUkOlfTHjjtefYw_xe6fAR0I',
    schema: 'scaled_landings' as const,
  },
  sanity: {
    projectId: 'q4fk2d2r',
    dataset: 'production',
    apiVersion: '2026-04-01',
    useCdn: true,
  },
  posthog: {
    apiKey: 'phc_m3RoqCzr8LAUrYOMpbav4zQ8gMtqAwpe4fqA59kEcr1',
    apiHost: 'https://r.scaled.llc',
    uiHost: 'https://us.posthog.com',
  },
  metaPixel: {
    pixelId: '921990207227172',
  },
  hyros: {
    scriptUrl: 'https://215128.t.hyros.com/v1/lst/universal-script',
    ph: '92cf587b9509720be9dbaeed5285d7fecf04fe96a5440ad81fe762bee1dfdac2',
  },
  zapier: {
    webinarWebhook: 'https://hooks.zapier.com/hooks/catch/26124668/uxpmm8f/',
    vslWebhook: 'https://hooks.zapier.com/hooks/catch/26124668/uxz1d31/',
    dmWebhook: 'https://hooks.zapier.com/hooks/catch/26124668/uj6gks2/',
  },
  iclosed: {
    harpBookingUrl: 'https://app.iclosed.io/e/harpmediamethod/harp-media-strategy-call',
    widgetScript: 'https://app.iclosed.io/assets/widget.js',
    embedUrl: 'https://app.iclosed.io/embed',
  },
  dmQualifier: {
    // Flip to `true` to show the yes/no qualifier question on /dm and combine its answer with the credit score via `relation`.
    // When `false`: question UI is hidden, `qualifier_answer` is sent as null, and the DM gate uses credit score only.
    questionEnabled: false,
    minScore: 620,
    relation: 'and' as 'and' | 'or',
  },
  social: {
    youtube: 'https://www.youtube.com/user/althepyro',
    instagram: 'https://www.instagram.com/alexharp/',
    tiktok: 'https://www.tiktok.com/@alex_harp',
  },
  fanbasis: {
    creatorId: import.meta.env.VITE_FANBASIS_CREATOR_ID ?? '',
    productId: import.meta.env.VITE_FANBASIS_PRODUCT_ID ?? '',
    amountCents: Number(import.meta.env.VITE_FANBASIS_AMOUNT_CENTS ?? 0),
    checkoutType: import.meta.env.VITE_FANBASIS_CHECKOUT_TYPE ?? 'standard',
    successUrl: import.meta.env.VITE_FANBASIS_SUCCESS_URL ?? '/bridge-confirmation',
  },
  workspaceId: 88,
} as const
