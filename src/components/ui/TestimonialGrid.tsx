import { type ReactNode } from 'react'
import { textTestimonials } from '@/data/testimonials'

interface TestimonialGridProps {
  ctaCard: ReactNode
}

export function TestimonialGrid({ ctaCard }: TestimonialGridProps) {
  return (
    <section className='py-12 sm:py-16 bg-zinc-950/50 reveal relative'>
      <div className='absolute w-[500px] h-[500px] rounded-full bg-[#C5A059] opacity-[0.05] blur-[120px] -top-24 -left-24 pointer-events-none' />
      <div className='absolute w-[500px] h-[500px] rounded-full bg-[#C5A059] opacity-[0.05] blur-[120px] -bottom-24 -right-24 pointer-events-none' />
      <div className='max-w-5xl mx-auto px-4 sm:px-6'>
        <h2 className='text-2xl font-black text-white mb-2'>
          Real <span className='text-gradient'>Results</span>
        </h2>
        <p className='text-zinc-400 mb-8 font-light'>See who else made the smart move.</p>
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5'>
          {textTestimonials.map(t => (
            <div key={t.name} className='bg-zinc-900 p-6 rounded-2xl border border-white/8 card-hover'>
              <div className='flex items-center gap-3 mb-4'>
                {t.avatar ? (
                  <div className='size-11 rounded-full bg-zinc-700 overflow-hidden'>
                    <img alt={t.name} className='w-full h-full object-cover' src={t.avatar} loading='lazy' decoding='async' />
                  </div>
                ) : (
                  <div
                    className={`size-11 rounded-full ${t.gradient} flex items-center justify-center ${
                      t.darkText ? 'text-background-dark' : 'text-white'
                    } font-black`}
                  >
                    {t.initial}
                  </div>
                )}
                <div>
                  <p className='font-black text-white'>{t.name.toUpperCase()}</p>
                  <div className='text-primary text-xs'>★★★★★</div>
                </div>
              </div>
              <p className='text-primary text-sm font-semibold mb-2'>{t.result}</p>
              <p className='text-zinc-400 text-sm leading-relaxed'>{t.story}</p>
            </div>
          ))}
          {ctaCard}
        </div>
      </div>
    </section>
  )
}
