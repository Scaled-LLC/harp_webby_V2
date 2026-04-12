import { useWebinarDate } from '@/hooks/useWebinarDate'

interface HarpHeaderProps {
  onCtaClick: () => void
}

export function HarpHeader({ onCtaClick }: HarpHeaderProps) {
  const webinar = useWebinarDate()
  return (
    <header className='sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-xl'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between'>
        <div className='flex items-center'>
          <img
            src='/assets/Harp_Logo_tsp.webp'
            alt='Harp Media Company'
            width={351}
            height={200}
            className='h-8 sm:h-10 w-auto'
            style={{ filter: 'invert(1)' }}
          />
        </div>
        <div className='hidden md:flex items-center gap-5'>
          <div className='flex items-center gap-2 text-sm text-slate-400'>
            <span className='relative flex h-2 w-2'>
              <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75' />
              <span className='relative inline-flex rounded-full h-2 w-2 bg-red-500' />
            </span>
            Next Session: {webinar.shortLabel}
          </div>
          <button onClick={onCtaClick} className='btn-glow cta-btn px-6 py-2.5 rounded-xl font-black text-sm uppercase tracking-wider'>
            I'm In &rarr; Save My Spot
          </button>
        </div>
        <button onClick={onCtaClick} className='md:hidden cta-btn px-4 py-2 rounded-lg font-black text-xs uppercase'>
          Save My Spot
        </button>
      </div>
    </header>
  )
}
