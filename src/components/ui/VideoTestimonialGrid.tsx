import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { videoTestimonialIds } from '@/data/testimonials'

interface VideoTestimonialGridProps {
  title?: string
}

export function VideoTestimonialGrid({ title = 'Hear Directly from Our Members' }: VideoTestimonialGridProps) {
  return (
    <section className='py-14 reveal'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6'>
        <h2 className='text-2xl sm:text-3xl font-black text-center mb-10'>{title}</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {videoTestimonialIds.map(id => (
            <div key={id} className='embed-shell rounded-2xl overflow-hidden border border-white/10'>
              <WistiaPlayer mediaId={id} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
