import { useState, useRef, useCallback, useEffect } from 'react'
import { proofImages } from '@/data/testimonials'

export function ProofCarousel() {
  const [current, setCurrent] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const touchStart = useRef(0)

  const total = proofImages.length

  const go = useCallback((dir: 1 | -1) => setCurrent(p => (p + dir + total) % total), [total])

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1)
  }

  useEffect(() => {
    if (lightbox === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setLightbox(p => ((p ?? 0) + 1) % total)
      if (e.key === 'ArrowLeft') setLightbox(p => ((p ?? 0) - 1 + total) % total)
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, total])

  return (
    <>
      <div className='relative overflow-hidden rounded-2xl'>
        <div
          className='flex transition-transform duration-500 ease-out'
          style={{ transform: `translateX(-${current * 100}%)` }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {proofImages.map((src, i) => (
            <button key={src} type='button' onClick={() => setLightbox(i)} className='w-full flex-shrink-0 cursor-zoom-in'>
              <img src={src} alt={`Client result screenshot ${i + 1}`} className='w-full rounded-xl border border-white/10' loading='lazy' />
            </button>
          ))}
        </div>

        <button
          type='button'
          onClick={() => go(-1)}
          className='absolute left-2 top-1/2 -translate-y-1/2 size-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-black/80 transition'
          aria-label='Previous'
        >
          <span className='material-symbols-outlined text-[20px]'>chevron_left</span>
        </button>
        <button
          type='button'
          onClick={() => go(1)}
          className='absolute right-2 top-1/2 -translate-y-1/2 size-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-black/80 transition'
          aria-label='Next'
        >
          <span className='material-symbols-outlined text-[20px]'>chevron_right</span>
        </button>
      </div>

      <div className='flex items-center justify-center gap-2 mt-4'>
        {proofImages.map((_, i) => (
          <button
            key={i}
            type='button'
            onClick={() => setCurrent(i)}
            className={`size-2.5 rounded-full transition-colors ${i === current ? 'bg-primary' : 'bg-zinc-600 hover:bg-zinc-500'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {lightbox !== null && (
        <div className='fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4' onClick={() => setLightbox(null)}>
          <button type='button' onClick={() => setLightbox(null)} className='absolute top-4 right-4 text-white/70 hover:text-white' aria-label='Close'>
            <span className='material-symbols-outlined text-[32px]'>close</span>
          </button>
          <button
            type='button'
            onClick={e => {
              e.stopPropagation()
              setLightbox(p => ((p ?? 0) - 1 + total) % total)
            }}
            className='absolute left-4 top-1/2 -translate-y-1/2 size-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition'
            aria-label='Previous'
          >
            <span className='material-symbols-outlined'>chevron_left</span>
          </button>
          <img
            src={proofImages[lightbox]}
            alt={`Client result ${lightbox + 1}`}
            className='max-w-full max-h-[85vh] rounded-xl'
            onClick={e => e.stopPropagation()}
          />
          <button
            type='button'
            onClick={e => {
              e.stopPropagation()
              setLightbox(p => ((p ?? 0) + 1) % total)
            }}
            className='absolute right-4 top-1/2 -translate-y-1/2 size-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition'
            aria-label='Next'
          >
            <span className='material-symbols-outlined'>chevron_right</span>
          </button>
          <p className='absolute bottom-4 text-zinc-400 text-sm'>
            {lightbox + 1} / {total}
          </p>
        </div>
      )}
    </>
  )
}
