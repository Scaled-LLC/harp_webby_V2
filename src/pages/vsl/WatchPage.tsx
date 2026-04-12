import { Link } from 'react-router'
import { WistiaPlayer } from '@/components/ui/WistiaPlayer'
import { LiquidGlassProofGallery } from '@/components/ui/LiquidGlassProofGallery'
import { TestimonialGrid } from '@/components/ui/TestimonialGrid'
import { proofImagesWallOrder } from '@/data/testimonials'
import { VideoTestimonialGrid } from '@/components/ui/VideoTestimonialGrid'
import { VslFooter } from '@/components/layout/VslFooter'
import { useSanityPage } from '@/hooks/useSanityPage'

/* ───────────────────────── main page ──────────────────────────────── */

export function WatchPage() {
  const page = useSanityPage('harpWatchPage')
  const videos = useSanityPage('videoLibrary')
  return (
    <>
      {/* header */}
      <header className='sticky top-0 z-40 border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-center'>
          <img src='/assets/Harp_Logo_tsp.webp' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
        </div>
      </header>

      {/* hero + video */}
      <section className='relative py-12 reveal'>
        <div className='section-glow w-[560px] h-[560px] -top-44 right-0' />
        <div className='section-glow w-[520px] h-[520px] -bottom-40 -left-20' />
        <div className='max-w-6xl mx-auto px-4 sm:px-6'>
          <h1 className='fade-in-up text-3xl sm:text-5xl font-black leading-tight text-center max-w-5xl mx-auto'>
            {page.headline} <span className='text-gradient'>{page.headlineHighlight}</span> {page.headlineAfter}
          </h1>
          <p className='fade-in-up delay-1 text-slate-300 italic text-center max-w-3xl mx-auto mt-4'>{page.subheadline}</p>

          <div className='embed-shell mt-8 max-w-4xl mx-auto reveal'>
            <WistiaPlayer mediaId={videos.harpVslVideoId} name='vsl-main' />
          </div>

          <div className='text-center mt-8 reveal'>
            <Link to='/apply' className='btn-glow cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm'>
              {page.ctaButtonText}
              <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* text testimonials */}
      <TestimonialGrid
        ctaCard={
          <div className='bg-primary/6 border border-primary/20 rounded-2xl p-6 flex flex-col justify-between card-hover'>
            <div>
              <div className='flex items-center gap-2 mb-3'>
                <span className='text-xl'>⚠️</span>
                <p className='text-gradient font-black'>Take Action While You're Here</p>
              </div>
              <p className='text-zinc-400 text-sm leading-relaxed mb-4'>
                The strategy call is where we map your next steps. If you're serious, secure your spot now.
              </p>
            </div>
            <Link to='/apply' className='btn-glow cta-btn font-black py-3 rounded-xl text-sm text-center block mt-2 uppercase tracking-wider'>
              Apply Now →
            </Link>
          </div>
        }
      />

      {/* video testimonials */}
      <VideoTestimonialGrid />

      {/* proof wall — same liquid glass + masonry as webinar home; same `/assets/t*.png` as old carousel */}
      <section className='py-12 sm:py-16 bg-black/20 reveal'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
          <div className='mb-6 sm:mb-8'>
            <h2 className='text-2xl sm:text-4xl font-black text-white'>
              More <span className='text-gradient'>Proof.</span>
            </h2>
            <p className='text-zinc-400 mt-1 text-sm font-light'>Real results, straight from the feed.</p>
          </div>
          <LiquidGlassProofGallery className='mt-0' imageSrcs={proofImagesWallOrder} distribution='sequential' />
        </div>
      </section>

      {/* final CTA */}
      <section className='py-14 reveal'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 text-center'>
          <div className='bg-gradient-to-br from-zinc-900 to-zinc-900/60 border border-primary/25 rounded-2xl p-8 sm:p-10'>
            <h3 className='text-2xl sm:text-4xl font-black leading-tight mb-4'>Ready to install this system into your agency?</h3>
            <p className='text-zinc-300 mb-6'>Book your free scaling call and map your next move.</p>
            <Link to='/apply' className='btn-glow cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm'>
              {page.ctaButtonText}
              <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      <VslFooter />
    </>
  )
}
