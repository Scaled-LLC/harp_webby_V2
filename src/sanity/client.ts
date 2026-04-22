import { createClient } from '@sanity/client'
import { config } from '@/config'

// Editors load the site inside the Sanity Presentation iframe. Detect that and
// enable stega (invisible click-to-edit markers) + fresh CDN-bypassed reads
// so overlays work and publish→preview is instant. Public users get clean,
// cached strings with no stega overhead.
const isPreview = typeof window !== 'undefined' && window.self !== window.top

export const sanityClient = createClient({
  projectId: config.sanity.projectId,
  dataset: config.sanity.dataset,
  apiVersion: config.sanity.apiVersion,
  useCdn: isPreview ? false : config.sanity.useCdn,
  stega: {
    enabled: isPreview,
    studioUrl: 'https://scaled-harp.sanity.studio',
  },
})
