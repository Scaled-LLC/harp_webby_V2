import { UtmLink } from '@/components/ui/UtmLink'

interface VslFooterProps {
  compact?: boolean
}

export function VslFooter({ compact }: VslFooterProps) {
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
        <p className='legal-copy'>
          {compact
            ? '*Individual results vary. This training is for educational purposes only. Not affiliated with Meta.'
            : '*Individual results vary. The testimonials and results shared on this page are case studies and do not guarantee similar outcomes. We do not make any financial claims or guarantees of any kind. This training is for educational purposes only. This site is not affiliated with Meta, Facebook, or Instagram in any way.'}
        </p>
        <p className='text-zinc-500 text-sm'>&copy; 2026 Harp Media Company. All rights reserved.</p>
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
