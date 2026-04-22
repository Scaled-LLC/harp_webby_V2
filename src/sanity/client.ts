import { createClient } from '@sanity/client'
import { config } from '@/config'

// Editors load the site inside the Sanity Presentation iframe. Detect that and
// enable stega (invisible click-to-edit markers) + fresh CDN-bypassed reads
// + drafts perspective so click-to-edit sees in-progress edits, not just
// published content. `withCredentials` reuses the editor's .sanity.io Studio
// session cookie to authorize draft reads — no token needed.
// Public users get clean, cached published strings with no stega overhead.
const isPreview = typeof window !== 'undefined' && window.self !== window.top

export const sanityClient = createClient({
  projectId: config.sanity.projectId,
  dataset: config.sanity.dataset,
  apiVersion: config.sanity.apiVersion,
  useCdn: isPreview ? false : config.sanity.useCdn,
  perspective: isPreview ? 'previewDrafts' : 'published',
  withCredentials: isPreview,
  stega: {
    enabled: isPreview,
    studioUrl: 'https://scaled-harp.sanity.studio',
  },
})
