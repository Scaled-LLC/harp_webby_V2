import { useState } from 'react'
import { Outlet } from 'react-router'
import { AnnouncementBar } from './AnnouncementBar'
import { HarpHeader } from './HarpHeader'
import { HarpFooter } from './HarpFooter'
import { Modal } from '@/components/ui/Modal'
import { OptInForm } from '@/components/forms/OptInForm'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'
import { config } from '@/config'
import { useEvergreenDate } from '@/hooks/useEvergreenDate'
import { useSanityPage } from '@/hooks/useSanityPage'

export function EvergreenWebinarLayout({ consentMode = 'checkboxes' as 'checkboxes' | 'text' }) {
  const [modalOpen, setModalOpen] = useState(false)
  const evergreenDate = useEvergreenDate()
  const layout = useSanityPage('harpSiteLayout')
  useRevealOnScroll()

  const openRegModal = () => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    } else {
      setModalOpen(true)
    }
  }

  return (
    <div className='bg-[#1c1816] text-slate-100 antialiased selection:bg-primary/30' style={{ fontFamily: "'Inter', sans-serif" }}>
      <AnnouncementBar />
      <HarpHeader onCtaClick={openRegModal} />
      <Outlet context={{ openRegModal, consentMode, isEvergreen: true, evergreenDate }} />
      <HarpFooter />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <div className='h-1 w-full bg-primary rounded-t-xl absolute top-0 left-0' />
        <h2 className='text-2xl font-black text-center mt-3 mb-1'>{layout.regModalTitle}</h2>
        <p className='text-primary text-sm font-bold text-center mb-7'>{evergreenDate.fullLabel}</p>
        <OptInForm variant='webinar' webhookUrl={config.zapier.webinarWebhook} redirectPath='/eg/almost-there' consentMode={consentMode} />
      </Modal>
    </div>
  )
}
