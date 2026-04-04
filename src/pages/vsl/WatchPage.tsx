import { Link } from 'react-router'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { ProofCarousel } from '@/components/ui/ProofCarousel'
import { TestimonialGrid } from '@/components/ui/TestimonialGrid'
import { VideoTestimonialGrid } from '@/components/ui/VideoTestimonialGrid'
import { VslFooter } from '@/components/layout/VslFooter'

/* ───────────────────────── main page ──────────────────────────────── */

export function WatchPage() {
  return (
    <>
      {/* header */}
      <header className='sticky top-0 z-40 border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-center'>
          <img src='/assets/Harp_Logo_tsp.png' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
        </div>
      </header>

      {/* hero + video */}
      <section className='relative py-12 sm:py-16 reveal'>
        <div className='section-glow w-[520px] h-[520px] -top-44 left-1/2 -translate-x-1/2' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <div className='text-center space-y-4 mb-8'>
            <h1 className='fade-in-up text-3xl sm:text-5xl font-black leading-tight'>
              The Agency Scaling System: How I Went from <span className='text-gradient'>$5K to $75K/Month</span> and How You Can Too
            </h1>
            <p className='fade-in-up delay-1 text-slate-400 italic max-w-3xl mx-auto'>
              Watch the full training below, then book your free scaling call to see how this system can work for your agency.
            </p>
          </div>

          <div className='embed-shell max-w-4xl mx-auto fade-in-up delay-2'>
            <WistiaPlayer mediaId='o4zxix04ho' name='vsl-main' />
          </div>

          <div className='text-center mt-8 reveal'>
            <Link to='/apply' className='btn-glow cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm'>
              Apply For A Free Scaling Call
              <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* text testimonials */}
      <TestimonialGrid
        ctaCard={
          <div className='c-card card-hover p-6 rounded-2xl border border-primary/30 bg-primary/5 flex flex-col items-center justify-center text-center'>
            <p className='text-white font-black text-lg mb-2'>Ready to Scale?</p>
            <p className='text-slate-400 text-sm mb-4'>Join 200+ agency owners who transformed their business.</p>
            <Link to='/apply' className='cta-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs'>
              Apply Now
              <span className='material-symbols-outlined text-[16px]'>arrow_forward</span>
            </Link>
          </div>
        }
      />

      {/* video testimonials */}
      <VideoTestimonialGrid />

      {/* proof carousel */}
      <section className='py-14 reveal'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6'>
          <h2 className='text-2xl sm:text-3xl font-black text-center mb-10'>Real Results from Real Clients</h2>
          <ProofCarousel />
        </div>
      </section>

      {/* final CTA */}
      <section className='py-16 reveal'>
        <div className='max-w-3xl mx-auto px-4 sm:px-6 text-center'>
          <div className='section-glow w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />
          <h2 className='text-2xl sm:text-4xl font-black mb-4'>
            Ready to Scale Your Agency to <span className='text-gradient'>$30K-$50K Months</span>?
          </h2>
          <p className='text-slate-400 mb-8 max-w-xl mx-auto'>Book a free scaling call to see how the Harp Media Method can work for your agency.</p>
          <Link to='/apply' className='btn-glow cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm'>
            Apply For A Free Scaling Call
            <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
          </Link>
        </div>
      </section>

      <VslFooter />
    </>
  )
}
