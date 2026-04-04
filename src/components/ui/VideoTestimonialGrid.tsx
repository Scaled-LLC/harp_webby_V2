import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { videoTestimonials } from '@/data/testimonials'

interface VideoTestimonialGridProps {
  title?: string
}

export function VideoTestimonialGrid({ title = 'Hear Directly from Our Members' }: VideoTestimonialGridProps) {
  return (
    <section className='py-14 reveal'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6'>
        <h2 className='text-2xl sm:text-3xl font-black text-center mb-10'>{title}</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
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
