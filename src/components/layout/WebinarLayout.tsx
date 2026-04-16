import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { AnnouncementBar } from './AnnouncementBar'
import { HarpHeader } from './HarpHeader'
import { HarpFooter } from './HarpFooter'
import { Modal } from '@/components/ui/Modal'
import { OptInForm } from '@/components/forms/OptInForm'
import { QualifierForm } from '@/components/forms/QualifierForm'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'
import { config } from '@/config'
import { useWebinarDate } from '@/hooks/useWebinarDate'
import { trackFunnelPageView } from '@/analytics/posthog'

export function WebinarLayout({ consentMode = 'checkboxes' as 'checkboxes' | 'text', formType = 'optin' as 'optin' | 'qualifier' }) {
  const [modalOpen, setModalOpen] = useState(false)
  const webinar = useWebinarDate()
  const location = useLocation()
  useRevealOnScroll()

  useEffect(() => {
    trackFunnelPageView('webinar', location.pathname)
  }, [location.pathname])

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
      <Outlet context={{ openRegModal, consentMode, formType }} />
      <HarpFooter />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <div className='h-1 w-full bg-primary rounded-t-xl absolute top-0 left-0' />
        <h2 className='text-2xl font-black text-center mt-3 mb-1'>Secure Your Spot</h2>
        <p className='text-primary text-sm font-bold text-center mb-7'>{webinar.fullLabel}</p>
        {formType === 'qualifier' ? (
          <QualifierForm />
        ) : (
          <OptInForm variant='webinar' webhookUrl={config.zapier.webinarWebhook} redirectPath='/confirmation' consentMode={consentMode} />
        )}
      </Modal>
    </div>
  )
}
