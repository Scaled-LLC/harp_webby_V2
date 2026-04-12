import { useEffect, useRef, useState } from 'react'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { videoTestimonials } from '@/data/testimonials'

export function VideoTestimonialGrid() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className='py-12 sm:py-16'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>
        <h2 className='text-2xl sm:text-4xl font-black text-white mb-2'>
          Check out these agency owner <span className='text-gradient'>interviews...</span>
        </h2>
        <p className='text-zinc-400 mb-6 font-light'>Real agency owners sharing their results with The Harp Media Method.</p>
        <div className='grid md:grid-cols-3 gap-5'>
          {videoTestimonials.map(v => (
            <div key={v.id} className='embed-shell rounded-2xl overflow-hidden border border-white/10'>
              {visible ? (
                <WistiaPlayer mediaId={v.id} name={v.name} />
              ) : (
                <div style={{ aspectRatio: '16/9' }} className='bg-zinc-900' />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
