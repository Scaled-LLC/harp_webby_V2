import { UtmLink } from '@/components/ui/UtmLink'

/** Shared legal links + SSL badge rendered at the bottom of opt-in and qualifier forms. */
export function FormFooter() {
  return (
    <>
      <p className='text-[10px] text-center'>
        <UtmLink to='/terms' className='text-zinc-500 hover:text-primary underline transition-colors'>
          Terms of Service
        </UtmLink>
        <span className='text-zinc-700 mx-1'>|</span>
        <UtmLink to='/privacy-policy' className='text-zinc-500 hover:text-primary underline transition-colors'>
          Privacy Policy
        </UtmLink>
        <span className='text-zinc-700 mx-1'>|</span>
        <UtmLink to='/refund-policy' className='text-zinc-500 hover:text-primary underline transition-colors'>
          Refund Policy
        </UtmLink>
        <span className='text-zinc-700 mx-1'>|</span>
        <UtmLink to='/contact' className='text-zinc-500 hover:text-primary underline transition-colors'>
          Contact
        </UtmLink>
      </p>

      <div className='flex items-center justify-center gap-1.5'>
        <span className='material-symbols-outlined text-[15px] text-green-500'>lock</span>
        <span className='text-xs font-bold text-zinc-400 uppercase tracking-widest'>Secure SSL Registration</span>
      </div>
    </>
  )
}
