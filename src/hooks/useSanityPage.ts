import { useMemo } from 'react'
import { fetchSingleton } from '@/sanity/prefetch'
import type { SanityPageMap } from '@/sanity/types'

/**
 * Hook to get CMS content for a singleton page.
 * Data is always available (prefetched before React mounts).
 * Always has fallback defaults — never returns null.
 */
export function useSanityPage<K extends keyof SanityPageMap>(type: K): SanityPageMap[K] {
  return useMemo(() => fetchSingleton(type), [type])
}
