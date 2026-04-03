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
    harpWebinarWebhook: 'https://hooks.zapier.com/hooks/catch/14986572/uxpmm8f/',
    harpTrainingWebhook: 'https://hooks.zapier.com/hooks/catch/14986572/uxz1d31/',
    samZiaWebhook: 'PLACEHOLDER_SAM_ZIA_WEBHOOK',
  },
  iclosed: {
    harpBookingUrl: 'https://app.iclosed.io/e/harpmediamethod/harp-media-strategy-call',
    samZiaBookingUrl: 'https://app.iclosed.io/e/Levgen/levgen-1-1-strategy-call',
    widgetScript: 'https://app.iclosed.io/assets/widget.js',
    embedUrl: 'https://app.iclosed.io/embed',
  },
  social: {
    youtube: 'https://www.youtube.com/user/althepyro',
    instagram: 'https://www.instagram.com/alexharp/',
    tiktok: 'https://www.tiktok.com/@alex_harp',
  },
  workspaceId: 1,
} as const
