import { useState, useRef, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { proofImages } from '@/data/testimonials'

export function ProofCarousel() {
  const [current, setCurrent] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  const touchStart = useRef(0)
  const trackRef = useRef<HTMLDivElement>(null)

  const total = proofImages.length

  const getVisible = useCallback(() => (typeof window !== 'undefined' && window.innerWidth >= 640 ? 4 : 2), [])
  const getGap = useCallback(() => (typeof window !== 'undefined' && window.innerWidth >= 640 ? 16 : 12), [])
  const maxIdx = useCallback(() => Math.max(0, total - getVisible()), [total, getVisible])

  const measure = useCallback(() => {
    const firstCard = trackRef.current?.querySelector('.c-card') as HTMLElement | null
    if (firstCard) setStep(firstCard.offsetWidth + getGap())
  }, [getGap])

  const goTo = useCallback((idx: number) => setCurrent(Math.max(0, Math.min(idx, maxIdx()))), [maxIdx])

  useEffect(() => {
    measure()
    const handleResize = () => {
      measure()
      setCurrent(prev => Math.min(prev, maxIdx()))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [measure, maxIdx])

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) goTo(current + (diff > 0 ? 1 : -1))
  }

  useEffect(() => {
    if (lightbox === null) return
    document.body.style.overflow = 'hidden'
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setLightbox(p => Math.min((p ?? 0) + 1, total - 1))
      if (e.key === 'ArrowLeft') setLightbox(p => Math.max((p ?? 0) - 1, 0))
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [lightbox, total])

  return (
    <>
      <div className='relative px-12 sm:px-14'>
        {/* prev */}
        <button
          type='button'
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          className='absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 size-9 sm:size-10 rounded-xl border flex items-center justify-center transition-all duration-200 bg-zinc-900/90 border-white/12 text-white hover:bg-primary/20 hover:border-primary/50 disabled:opacity-25 disabled:cursor-not-allowed'
          aria-label='Previous'
        >
          <span className='material-symbols-outlined text-[22px]'>chevron_left</span>
        </button>

        {/* next */}
        <button
          type='button'
          onClick={() => goTo(current + 1)}
          disabled={current >= maxIdx()}
          className='absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 size-9 sm:size-10 rounded-xl border flex items-center justify-center transition-all duration-200 bg-zinc-900/90 border-white/12 text-white hover:bg-primary/20 hover:border-primary/50 disabled:opacity-25 disabled:cursor-not-allowed'
          aria-label='Next'
        >
          <span className='material-symbols-outlined text-[22px]'>chevron_right</span>
        </button>

        <div className='overflow-hidden rounded-2xl'>
          <div
            ref={trackRef}
            className='flex gap-3 sm:gap-4 transition-transform duration-500'
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
              willChange: 'transform',
              transform: `translateX(-${current * step}px)`,
            }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {proofImages.map((src, i) => (
              <div key={src} className='c-card flex-shrink-0 w-[calc(50%-6px)] sm:w-[calc(25%-12px)]' onClick={() => setLightbox(i)}>
                <img src={src} alt={`Result screenshot ${i + 1}`} loading='lazy' />
              </div>
            ))}
          </div>
        </div>

        {/* dots */}
        <div className='flex justify-center gap-2 mt-5'>
          {Array.from({ length: maxIdx() + 1 }).map((_, i) => (
            <button
              key={i}
              type='button'
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-5 bg-primary' : 'w-1.5 bg-white/20'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* lightbox — portaled to body to escape stacking contexts from reveal/blur */}
      {lightbox !== null &&
        createPortal(
          <div className='fixed inset-0 z-[200] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4' onClick={() => setLightbox(null)}>
            <button
              type='button'
              onClick={() => setLightbox(null)}
              className='absolute top-4 right-4 size-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10'
              aria-label='Close'
            >
              <span className='material-symbols-outlined text-[22px]'>close</span>
            </button>
            <button
              type='button'
              onClick={e => {
                e.stopPropagation()
                setLightbox(p => Math.max((p ?? 0) - 1, 0))
              }}
              disabled={lightbox === 0}
              className='absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 size-11 rounded-xl bg-white/10 hover:bg-primary/30 border border-white/10 text-white flex items-center justify-center transition-all disabled:opacity-20 disabled:cursor-not-allowed z-10'
              aria-label='Previous'
            >
              <span className='material-symbols-outlined text-[24px]'>chevron_left</span>
            </button>
            <img
              src={proofImages[lightbox]}
              alt={`Client result ${lightbox + 1}`}
              className='max-w-[90vw] max-h-[88vh] object-contain rounded-xl shadow-2xl select-none'
              onClick={e => e.stopPropagation()}
            />
            <button
              type='button'
              onClick={e => {
                e.stopPropagation()
                setLightbox(p => Math.min((p ?? 0) + 1, total - 1))
              }}
              disabled={lightbox === total - 1}
              className='absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 size-11 rounded-xl bg-white/10 hover:bg-primary/30 border border-white/10 text-white flex items-center justify-center transition-all disabled:opacity-20 disabled:cursor-not-allowed z-10'
              aria-label='Next'
            >
              <span className='material-symbols-outlined text-[24px]'>chevron_right</span>
            </button>
            <div className='absolute bottom-4 left-1/2 -translate-x-1/2 text-zinc-400 text-sm font-semibold'>
              {lightbox + 1} / {total}
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
