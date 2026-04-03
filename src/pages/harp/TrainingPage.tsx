import { useState } from 'react'
import { config } from '@/config'
import { Modal } from '@/components/ui/Modal'
import { OptInForm } from '@/components/forms/OptInForm'

export function TrainingPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const open = () => setModalOpen(true)

  return (
    <>
      <header className='sticky top-0 z-40 border-b border-white/10 bg-[#1c1816]/80 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center'>
          <img src='/assets/Harp_Logo_tsp.png' alt='Harp Media Company' className='h-9 w-auto' style={{ filter: 'invert(1)' }} />
        </div>
      </header>

      <section className='relative py-12 sm:py-16 reveal'>
        <div className='section-glow w-[520px] h-[520px] -top-44 -left-24' />
        <div className='max-w-5xl mx-auto px-4 sm:px-6'>
          <div className='text-center space-y-4 sm:space-y-5'>
            <p className='fade-in-up inline-flex items-center gap-2 bg-primary/10 border border-primary/25 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary'>
              <span className='size-2 rounded-full bg-primary' />
              Free Training Reveals...
            </p>
            <h1 className='fade-in-up delay-1 text-3xl sm:text-5xl font-black leading-tight'>
              Learn How to Scale Your Agency to <span className='text-gradient'>$30K-$50K Months</span>
            </h1>
            <p className='fade-in-up delay-2 text-slate-300 text-lg font-light leading-relaxed max-w-4xl mx-auto'>
              How I scaled my agency from $5K to $75K/month and how 200+ agency owners are using this same system to hit $30K-$50K months in 90 days or less.
            </p>
            <p className='fade-in-up delay-3 text-slate-400 italic'>
              Without needing a huge following, a massive team, or burning yourself out doing everything alone.
            </p>
          </div>

          <div className='mt-8 max-w-4xl mx-auto reveal'>
            <button
              type='button'
              onClick={open}
              className='group relative w-full block rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl shadow-black/40'
            >
              <img src='/assets/vsl-training-thumbnail.png' alt='Watch free training preview' className='w-full aspect-video object-cover' />
              <div className='absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent' />
              <div className='absolute inset-0 flex items-center justify-center'>
                <div className='size-16 sm:size-20 rounded-full bg-primary/95 text-[#1c1816] flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform'>
                  <span className='material-symbols-outlined text-[34px] sm:text-[42px]'>play_arrow</span>
                </div>
              </div>
            </button>
          </div>

          <div className='text-center mt-7 reveal'>
            <button
              type='button'
              onClick={open}
              className='btn-glow cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm'
            >
              Watch The Free Training Now
              <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      <footer className='py-12 px-4 sm:px-6 reveal'>
        <div className='max-w-5xl mx-auto text-center space-y-5'>
          <img src='/assets/Harp_Logo_tsp.png' alt='Harp Media Company' className='h-9 w-auto mx-auto' style={{ filter: 'invert(1)' }} />
          <p className='legal-copy'>
            *Individual results vary. The testimonials and results shared on this page are case studies and do not guarantee similar outcomes. We do not make
            any financial claims or guarantees of any kind. This training is for educational purposes only. This site is not affiliated with Meta, Facebook, or
            Instagram in any way.
          </p>
          <p className='text-zinc-500 text-sm'>&copy; 2026 Harp Media Company. All rights reserved.</p>
          <div className='flex items-center justify-center gap-6 text-sm text-zinc-500'>
            <a href='/terms' className='hover:text-primary'>
              Terms of Service
            </a>
            <a href='/contact' className='hover:text-primary'>
              Contact
            </a>
          </div>
        </div>
      </footer>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <div className='h-1 w-full bg-primary rounded-t-xl absolute top-0 left-0' />
        <h2 className='text-2xl font-black text-center mt-3 mb-1'>Get Instant Access</h2>
        <p className='text-primary text-sm font-semibold text-center mb-6'>Watch the free training now</p>
        <OptInForm
          variant='harp-training'
          webhookUrl={config.zapier.harpTrainingWebhook}
          redirectPath='/watch'
          buttonText='Watch The Free Training Now'
          consentVariant='sam-zia'
        />
      </Modal>
    </>
  )
}
