import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { videoTestimonials } from '@/data/testimonials'

export function VideoTestimonialGrid() {
  return (
    <section className='py-12 sm:py-16 reveal'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>
        <h2 className='text-2xl sm:text-4xl font-black text-white mb-2'>
          Check out these agency owner <span className='text-gradient'>interviews...</span>
        </h2>
        <p className='text-zinc-400 mb-6 font-light'>Real agency owners sharing their results with The Harp Media Method.</p>
        <div className='grid md:grid-cols-3 gap-5'>
          {videoTestimonials.map(v => (
            <div key={v.id} className='embed-shell rounded-2xl overflow-hidden border border-white/10'>
              <WistiaPlayer mediaId={v.id} name={v.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
