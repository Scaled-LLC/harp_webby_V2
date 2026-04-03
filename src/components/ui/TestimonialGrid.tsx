import { type ReactNode } from 'react'
import { textTestimonials } from '@/data/testimonials'

interface TestimonialGridProps {
  ctaCard: ReactNode
}

export function TestimonialGrid({ ctaCard }: TestimonialGridProps) {
  return (
    <section className='py-14 reveal'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6'>
        <h2 className='text-2xl sm:text-3xl font-black text-center mb-10'>What Agency Owners Are Saying</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {textTestimonials.map(t => (
            <div key={t.name} className='c-card card-hover p-6 rounded-2xl border border-white/10 bg-zinc-900/60'>
              <p className='text-primary text-sm font-bold mb-2'>{t.result}</p>
              <p className='text-slate-300 text-sm leading-relaxed mb-4'>"{t.quote}"</p>
              <p className='text-white font-semibold text-sm'>- {t.name}</p>
            </div>
          ))}
          {ctaCard}
        </div>
      </div>
    </section>
  )
}
