import { UtmLink } from '@/components/ui/UtmLink'
import { useSanityPage } from '@/hooks/useSanityPage'

interface VslFooterProps {
  compact?: boolean
}

export function VslFooter({ compact }: VslFooterProps) {
  const layout = useSanityPage('harpSiteLayout')
  return (
    <footer className='mt-auto py-12 px-4 sm:px-6 reveal'>
      <div className='max-w-5xl mx-auto text-center space-y-5'>
        <img
          src='/assets/Harp_Logo_tsp.webp'
          alt='Harp Media Company'
          width={351}
          height={200}
          loading='lazy'
          className='h-9 w-auto mx-auto'
          style={{ filter: 'invert(1)' }}
        />
        <p className='legal-copy'>{compact ? layout.vslFooterCompactDisclaimer : layout.vslFooterFullDisclaimer}</p>
        <p className='text-zinc-500 text-sm'>{layout.vslFooterCopyright}</p>
        <div className='flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500'>
          <UtmLink to='/terms' className='hover:text-primary'>
            Terms of Service
          </UtmLink>
          <UtmLink to='/privacy-policy' className='hover:text-primary'>
            Privacy Policy
          </UtmLink>
          <UtmLink to='/contact' className='hover:text-primary'>
            Contact
          </UtmLink>
        </div>
      </div>
    </footer>
  )
}
