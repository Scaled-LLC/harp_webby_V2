import { Link, type LinkProps } from 'react-router'
import { buildPersistedSearch } from '@/hooks/useUtmParams'

/**
 * Drop-in <Link> replacement that auto-appends all persisted URL
 * search params (UTMs, fbclid, etc.) to every internal navigation.
 */
export function UtmLink({ to, ...props }: LinkProps) {
  const qs = buildPersistedSearch()
  const dest = typeof to === 'string' ? `${to}${qs}` : to
  return <Link to={dest} {...props} />
}
