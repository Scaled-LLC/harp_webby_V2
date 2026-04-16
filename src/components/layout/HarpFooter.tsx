import { config } from '@/config'
import { UtmLink } from '@/components/ui/UtmLink'

export function HarpFooter() {
  return (
    <footer className='bg-[#1c1816] py-16 px-4 sm:px-6 border-t border-white/8'>
      <div className='max-w-4xl mx-auto flex flex-col items-center gap-5 text-center'>
        <img
          src='/assets/Harp_Logo_tsp.webp'
          alt='Harp Media Company'
          width={351}
          height={200}
          loading='lazy'
          className='h-9 w-auto'
          style={{ filter: 'invert(1)' }}
        />
        <div className='flex items-center gap-6 text-zinc-400'>
          <a
            href={config.social.youtube}
            target='_blank'
            rel='noopener'
            className='hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-semibold'
          >
            <span className='material-symbols-outlined text-[18px]'>play_circle</span>
            YouTube
          </a>
          <a
            href={config.social.instagram}
            target='_blank'
            rel='noopener'
            className='hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-semibold'
          >
            <span className='material-symbols-outlined text-[18px]'>photo_camera</span>
            Instagram
          </a>
          <a
            href={config.social.tiktok}
            target='_blank'
            rel='noopener'
            className='hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-semibold'
          >
            <span className='material-symbols-outlined text-[18px]'>music_note</span>
            TikTok
          </a>
        </div>
        <p className='text-zinc-500 text-sm'>Alex Harp | Harp Media Company</p>
        <a href='mailto:contact@harpmediacompany.com' className='text-primary text-sm hover:underline'>
          contact@harpmediacompany.com
        </a>
        <p className='text-xs text-zinc-600 leading-relaxed max-w-2xl'>
          *Individual results will vary. The testimonials and results shared on this page are from real clients and do not guarantee similar outcomes.
          Individual earnings depend on effort, experience, and market conditions. This training is for educational purposes only and does not promise or imply
          future earnings.
        </p>
        <div className='flex flex-wrap justify-center gap-6 text-sm text-zinc-500 font-medium'>
          <UtmLink className='hover:text-primary transition-colors' to='/terms'>
            Terms of Service
          </UtmLink>
          <UtmLink className='hover:text-primary transition-colors' to='/privacy-policy'>
            Privacy Policy
          </UtmLink>
          <UtmLink className='hover:text-primary transition-colors' to='/refund-policy'>
            Refund Policy
          </UtmLink>
          <UtmLink className='hover:text-primary transition-colors' to='/contact'>
            Contact
          </UtmLink>
        </div>
        <span className='text-sm text-zinc-600 font-medium'>Harp Media Company &copy; 2026. All rights reserved.</span>
      </div>
    </footer>
  )
}
