import { useState, useRef, useCallback, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { PhoneField } from './PhoneField'
import { useUtmParams, buildPersistedSearch } from '@/hooks/useUtmParams'
import { UtmLink } from '@/components/ui/UtmLink'
import { insertOptIn } from '@/supabase/optIn'
import { trackFormSubmit, trackOptIn, identifyUser, captureEvent, flushPostHog } from '@/analytics/posthog'
import { trackMetaEvent } from '@/analytics/meta-pixel'
import { createLogger } from '@/utils/logger'
import { config } from '@/config'

const log = createLogger('QualifierForm')

const QUALIFIER_QUESTION =
  'Are you ready to install the exact systems that agency owners are using to go from stuck at $5K to $10K a month to consistently hitting $30K to $50K months... without working more hours or chasing referrals?'

const CREDIT_CHECK_URL = 'https://scaled-srv01.vercel.app/api/credit-check'
const HIGH_SCORE_REDIRECT = 'https://ig.me/m/alexharp'

async function fetchCreditCheck(data: { first_name: string; last_name: string; email: string; phone: string }): Promise<Record<string, unknown>> {
  log.info('credit_check_start', { email: data.email })
  const res = await fetch(CREDIT_CHECK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  const result = await res.json()
  log.info('credit_check_result', { score: result.score })
  return result
}

export function QualifierForm() {
  const navigate = useNavigate()
  const utms = useUtmParams()
  const [submitting, setSubmitting] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [qualifierAnswer, setQualifierAnswer] = useState<'yes' | 'no' | null>(null)

  const phoneGetNumber = useRef<() => string>(() => '')
  const phoneIsValid = useRef<() => boolean>(() => false)
  const preSubmitFired = useRef(false)
  const creditCheckPromise = useRef<Promise<Record<string, unknown> | null> | null>(null)
  const creditCheckResult = useRef<Record<string, unknown> | null>(null)

  const handlePhoneReady = useCallback((getNumber: () => string, isValid: () => boolean) => {
    phoneGetNumber.current = getNumber
    phoneIsValid.current = isValid
  }, [])

  /** Fire once when all contact fields (name, email, phone) are filled — before form submit. */
  const tryPreSubmit = useCallback(() => {
    if (preSubmitFired.current) return
    const fn = firstName.trim()
    const ln = lastName.trim()
    const em = email.trim()
    const phone = phoneGetNumber.current()

    if (!fn || !ln || !em || !phone || !phoneIsValid.current()) return

    preSubmitFired.current = true
    log.info('pre_submit_fired', { email: em })

    // PostHog identify immediately
    identifyUser(em, { first_name: fn, last_name: ln, phone })

    // Credit check API — response determines redirect
    creditCheckPromise.current = fetchCreditCheck({ first_name: fn, last_name: ln, email: em, phone })
      .then(result => {
        creditCheckResult.current = result
        captureEvent('highsale_credit_check', { ...result })
        log.info('credit_check_complete', { score: result.score })
        return result
      })
      .catch(err => {
        log.error('credit_check_error', { error: String(err) })
        return null
      })
  }, [firstName, lastName, email])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    if (!phoneIsValid.current()) return

    setSubmitting(true)
    log.info('submit_start', { variant: 'qualifier' })

    const phone = phoneGetNumber.current()
    const fn = firstName.trim()
    const ln = lastName.trim()
    const em = email.trim()

    const payload = {
      first_name: fn,
      last_name: ln,
      email: em,
      phone,
      qualifier_answer: qualifierAnswer,
      sms_consent_transactional: true,
      sms_consent_promotional: true,
      utm_source: utms.utm_source,
      utm_medium: utms.utm_medium,
      utm_campaign: utms.utm_campaign,
      utm_content: utms.utm_content,
      landing_page: window.location.href,
      referrer: document.referrer || '',
      submitted_at: new Date().toISOString(),
    }

    // Safety net: fire pre-submit if user submitted before blurring
    if (!preSubmitFired.current) {
      preSubmitFired.current = true
      identifyUser(em, { first_name: fn, last_name: ln, phone })
      creditCheckPromise.current = fetchCreditCheck({ first_name: fn, last_name: ln, email: em, phone })
        .then(result => {
          creditCheckResult.current = result
          captureEvent('highsale_credit_check', { ...result })
          return result
        })
        .catch(() => null)
    }

    const webhookUrl = config.zapier.webinarWebhook
    const zapierPromise =
      webhookUrl && !webhookUrl.startsWith('PLACEHOLDER')
        ? fetch(webhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          }).catch(() => {})
        : Promise.resolve()

    const supabasePromise = insertOptIn({
      url: window.location.pathname,
      formData: payload,
      utms: utms.utm_source || utms.utm_medium || utms.utm_campaign || utms.utm_content ? { ...utms } : null,
      urlParams: null,
    })

    trackOptIn('webinar', payload)
    trackFormSubmit('qualifier', payload)
    trackMetaEvent('Lead', { content_name: 'qualifier' })

    // Await ALL async work — credit check, Zapier, Supabase — before redirecting
    try {
      await Promise.all([creditCheckPromise.current, zapierPromise, supabasePromise])
    } catch (err) {
      log.error('submit_error', { variant: 'qualifier', error: String(err) })
    }

    // Flush PostHog queue so identify + all events survive the redirect
    await flushPostHog()
    log.info('submit_complete', { variant: 'qualifier' })

    // score >= 700 + answered "yes" → Instagram DM, else → /watch
    const score = typeof creditCheckResult.current?.score === 'number' ? (creditCheckResult.current.score as number) : 0
    if (score >= 700 && qualifierAnswer === 'yes') {
      window.location.href = HIGH_SCORE_REDIRECT
    } else {
      navigate('/watch' + buildPersistedSearch())
    }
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
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            onBlur={tryPreSubmit}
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
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            onBlur={tryPreSubmit}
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
          value={email}
          onChange={e => setEmail(e.target.value)}
          onBlur={tryPreSubmit}
          className='w-full bg-zinc-800/80 border border-zinc-600/60 rounded-xl text-white placeholder-zinc-500 px-4 py-3.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm'
          placeholder='best@email.com'
        />
      </div>

      <PhoneField onPhoneReady={handlePhoneReady} onPhoneBlur={tryPreSubmit} />

      {/* Qualifier question */}
      <div>
        <p className='text-sm font-semibold text-slate-300 mb-3'>{QUALIFIER_QUESTION}</p>
        <div className='flex gap-3'>
          <label
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer transition-all text-sm font-bold ${
              qualifierAnswer === 'yes' ? 'bg-primary/15 border-primary text-primary' : 'bg-zinc-800/80 border-zinc-600/60 text-zinc-400 hover:border-zinc-500'
            }`}
          >
            <input type='radio' name='qualifier' value='yes' required className='sr-only' onChange={() => setQualifierAnswer('yes')} />
            Yes
          </label>
          <label
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer transition-all text-sm font-bold ${
              qualifierAnswer === 'no' ? 'bg-primary/15 border-primary text-primary' : 'bg-zinc-800/80 border-zinc-600/60 text-zinc-400 hover:border-zinc-500'
            }`}
          >
            <input type='radio' name='qualifier' value='no' required className='sr-only' onChange={() => setQualifierAnswer('no')} />
            No
          </label>
        </div>
      </div>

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

      <button
        type='submit'
        disabled={submitting}
        className='btn-glow cta-btn w-full font-black py-4 rounded-xl flex items-center justify-center gap-2 text-base mt-1 shadow-xl shadow-primary/20 uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed'
      >
        {submitting ? (
          <span className='animate-pulse'>Processing...</span>
        ) : (
          <>
            DM Me "Clients"
            <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
          </>
        )}
      </button>

      <p className='text-[10px] text-center'>
        <UtmLink to='/terms' className='text-zinc-500 hover:text-primary underline transition-colors'>
          Terms of Service
        </UtmLink>
        <span className='text-zinc-700 mx-1'>|</span>
        <UtmLink to='/privacy-policy' className='text-zinc-500 hover:text-primary underline transition-colors'>
          Privacy Policy
        </UtmLink>
        <span className='text-zinc-700 mx-1'>|</span>
        <UtmLink to='/refund-policy' className='text-zinc-500 hover:text-primary underline transition-colors'>
          Refund Policy
        </UtmLink>
        <span className='text-zinc-700 mx-1'>|</span>
        <UtmLink to='/contact' className='text-zinc-500 hover:text-primary underline transition-colors'>
          Contact
        </UtmLink>
      </p>

      <div className='flex items-center justify-center gap-1.5'>
        <span className='material-symbols-outlined text-[15px] text-green-500'>lock</span>
        <span className='text-xs font-bold text-zinc-400 uppercase tracking-widest'>Secure SSL Registration</span>
      </div>
    </form>
  )
}
