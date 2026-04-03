import { createClient } from '@sanity/client'
import { config } from '@/config'

export const sanityClient = createClient({
  projectId: config.sanity.projectId,
  dataset: config.sanity.dataset,
  apiVersion: config.sanity.apiVersion,
  useCdn: config.sanity.useCdn,
})
