import { useState, useRef, useCallback, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { PhoneField } from './PhoneField'
import { ConsentCheckboxes } from './ConsentCheckboxes'
import { FormFooter } from './FormFooter'
import { useUtmParams, buildPersistedSearch } from '@/hooks/useUtmParams'
import { UtmLink } from '@/components/ui/UtmLink'
import { insertOptIn } from '@/supabase/optIn'
import { trackFormSubmit, trackOptIn, identifyUser, flushPostHog } from '@/analytics/posthog'
import { trackMetaEvent } from '@/analytics/meta-pixel'
import { sendToZapier } from '@/utils/formSubmit'
import { createLogger } from '@/utils/logger'

const log = createLogger('OptInForm')

interface OptInFormProps {
  variant: 'webinar' | 'vsl-training'
  webhookUrl: string
  redirectPath: string
  buttonText?: string
  consentVariant?: 'harp'
  consentMode?: 'checkboxes' | 'text'
}

export function OptInForm({
  variant,
  webhookUrl,
  redirectPath,
  buttonText = "I'm In → Save My Spot",
  consentVariant = 'harp',
  consentMode = 'checkboxes',
}: OptInFormProps) {
  const navigate = useNavigate()
  const utms = useUtmParams()
  const [submitting, setSubmitting] = useState(false)
  const phoneGetNumber = useRef<() => string>(() => '')
  const phoneIsValid = useRef<() => boolean>(() => false)
  const consentState = useRef({ transactional: consentMode === 'text', promotional: consentMode === 'text' })

  const handlePhoneReady = useCallback((getNumber: () => string, isValid: () => boolean) => {
    phoneGetNumber.current = getNumber
    phoneIsValid.current = isValid
  }, [])

  const handleConsentChange = useCallback((tx: boolean, promo: boolean) => {
    consentState.current = { transactional: tx, promotional: promo }
  }, [])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const firstName = (formData.get('first_name') as string)?.trim() || ''
    const lastName = (formData.get('last_name') as string)?.trim() || ''
    const email = (formData.get('email') as string)?.trim() || ''

    // Native validation
    if (!form.checkValidity()) {
      log.debug('validation_failed', { reason: 'html5', variant })
      form.reportValidity()
      return
    }

    // Phone validation
    if (!phoneIsValid.current()) {
      log.debug('validation_failed', { reason: 'phone', variant })
      return // PhoneField shows its own error
    }

    setSubmitting(true)
    log.info('submit_start', { variant })
    const phone = phoneGetNumber.current()

    const payload = {
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      sms_consent_transactional: consentState.current.transactional,
      sms_consent_promotional: consentState.current.promotional,
      utm_source: utms.utm_source,
      utm_medium: utms.utm_medium,
      utm_campaign: utms.utm_campaign,
      utm_content: utms.utm_content,
      landing_page: window.location.href,
      referrer: document.referrer || '',
      submitted_at: new Date().toISOString(),
    }

    // Fire all submissions in parallel
    const zapierPromise = sendToZapier(webhookUrl, payload)

    const supabasePromise = insertOptIn({
      url: window.location.pathname,
      formData: payload,
      utms: utms.utm_source || utms.utm_medium || utms.utm_campaign || utms.utm_content ? { ...utms } : null,
      urlParams: null,
    })

    // Identify user + queue tracking events (synchronous queue pushes)
    const funnel = variant === 'webinar' ? 'webinar' : 'vsl'
    identifyUser(email, { first_name: firstName, last_name: lastName, phone })
    trackOptIn(funnel, payload)
    trackFormSubmit(variant, payload)
    trackMetaEvent('Lead', { content_name: variant })

    try {
      // Await all async work + flush PostHog queue before redirect
      await Promise.all([zapierPromise, supabasePromise, flushPostHog()])
      log.info('submit_success', { variant, redirectPath })
    } catch (err) {
      log.error('submit_error', { variant, error: String(err) })
    }

    navigate(redirectPath + buildPersistedSearch())
  }

  return (
    <form className='space-y-4' onSubmit={handleSubmit} noValidate>
      <div className='grid grid-cols-1 min-[420px]:grid-cols-2 gap-3'>
        <div>
          <label className='block text-sm font-semibold text-slate-300 mb-1.5' htmlFor='first_name'>
            First Name
          </label>
          <input
            id='first_name'
            name='first_name'
            type='text'
            required
            autoComplete='given-name'
            className='w-full bg-zinc-800/80 border border-zinc-600/60 rounded-xl text-white placeholder-zinc-500 px-4 py-3.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm'
            placeholder='Alex'
          />
        </div>
        <div>
          <label className='block text-sm font-semibold text-slate-300 mb-1.5' htmlFor='last_name'>
            Last Name
          </label>
          <input
            id='last_name'
            name='last_name'
            type='text'
            required
            autoComplete='family-name'
            className='w-full bg-zinc-800/80 border border-zinc-600/60 rounded-xl text-white placeholder-zinc-500 px-4 py-3.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm'
            placeholder='Harp'
          />
        </div>
      </div>

      <div>
        <label className='block text-sm font-semibold text-slate-300 mb-1.5' htmlFor='email'>
          Email Address
        </label>
        <input
          id='email'
          name='email'
          type='email'
          required
          autoComplete='email'
          className='w-full bg-zinc-800/80 border border-zinc-600/60 rounded-xl text-white placeholder-zinc-500 px-4 py-3.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm'
          placeholder='best@email.com'
        />
      </div>

      <PhoneField onPhoneReady={handlePhoneReady} />

      {consentMode === 'checkboxes' ? (
        <ConsentCheckboxes variant={consentVariant} onConsentChange={handleConsentChange} />
      ) : (
        <p className='text-[11px] text-zinc-400 leading-relaxed'>
          By submitting, you agree to receive automated transactional and promotional SMS messages with varying frequency from Harp Media Company. Text and data
          rates may apply. Reply STOP to end. Text HELP for help.{' '}
          <UtmLink to='/terms' className='text-primary underline hover:text-[#d9b96e]'>
            Terms of Service
          </UtmLink>{' '}
          and{' '}
          <UtmLink to='/privacy-policy' className='text-primary underline hover:text-[#d9b96e]'>
            Privacy Policy
          </UtmLink>
          .
        </p>
      )}

      <button
        type='submit'
        disabled={submitting}
        className='btn-glow cta-btn w-full font-black py-4 rounded-xl flex items-center justify-center gap-2 text-base mt-1 shadow-xl shadow-primary/20 uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed'
      >
        {submitting ? (
          <span className='animate-pulse'>Processing...</span>
        ) : (
          <>
            {buttonText}
            <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
          </>
        )}
      </button>

      <FormFooter />
    </form>
  )
}
