import { useState } from 'react'
import { config } from '@/config'
import { Modal } from '@/components/ui/Modal'
import { OptInForm } from '@/components/forms/OptInForm'

export function SamZiaLandingPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const open = () => setModalOpen(true)

  return (
    <div className='bg-mesh min-h-screen'>
      {/* Animated spotlights */}
      <div className='spotlight w-[400px] h-[400px] bg-[#7e1417] opacity-20 -top-20 -left-20' style={{ animation: 'pulse-soft 4s ease-in-out infinite' }} />
      <div className='spotlight w-[350px] h-[350px] bg-[#7e1417] opacity-15 top-1/3 -right-20' style={{ animation: 'float-slow 8s ease-in-out infinite' }} />

      <header className='relative z-10 border-b border-white/10 bg-black/40 backdrop-blur-xl'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center'>
          <span className='text-xl font-bold text-white tracking-wider'>LEVGEN LABS</span>
        </div>
      </header>

      <main className='relative z-10'>
        <section className='py-16 sm:py-24'>
          <div className='max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6'>
            <h1 className='text-3xl sm:text-5xl font-bold leading-tight text-white'>
              Scale Your Agency with <span className='gradient-text-samzia'>Proven Systems</span>
            </h1>
            <p className='text-slate-300 text-lg max-w-3xl mx-auto'>
              Watch the free training to discover how agency owners are hitting $30K-$50K months using our battle-tested framework.
            </p>
            <button
              type='button'
              onClick={open}
              className='inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm bg-[#7e1417] text-white hover:bg-[#9a1a1d] transition-colors shadow-lg shadow-[#7e1417]/30'
            >
              WATCH FREE TRAINING
              <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
            </button>
          </div>
        </section>
      </main>

      <footer className='relative z-10 py-12 px-4 sm:px-6 border-t border-white/8'>
        <div className='max-w-5xl mx-auto text-center space-y-5'>
          <span className='text-lg font-bold text-white tracking-wider'>LEVGEN LABS</span>
          <p className='text-zinc-600 text-xs leading-relaxed max-w-2xl mx-auto'>*Individual results vary. This training is for educational purposes only.</p>
          <p className='text-zinc-500 text-sm'>&copy; 2026 All rights reserved.</p>
        </div>
      </footer>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <h2 className='text-2xl font-black text-center mt-3 mb-1'>Watch The Free Training</h2>
        <p className='text-[#7e1417] text-sm font-semibold text-center mb-6'>Get instant access now</p>
        <OptInForm
          variant='sam-zia'
          webhookUrl={config.zapier.samZiaWebhook}
          redirectPath='/sam_zia_funnel/vsl-apply'
          buttonText='WATCH FREE TRAINING'
          consentVariant='sam-zia'
        />
      </Modal>
    </div>
  )
}
