import { useState } from 'react'

interface ConsentCheckboxesProps {
  variant: 'harp' | 'sam-zia'
  onConsentChange?: (transactional: boolean, promotional: boolean) => void
  showError?: boolean
}

export function ConsentCheckboxes({ variant, onConsentChange, showError }: ConsentCheckboxesProps) {
  const [transactional, setTransactional] = useState(false)
  const [promotional, setPromotional] = useState(false)

  if (variant === 'sam-zia') {
    return (
      <>
        <label className='flex items-start gap-3 cursor-pointer'>
          <input
            type='checkbox'
            required
            checked={transactional}
            onChange={e => {
              setTransactional(e.target.checked)
              onConsentChange?.(e.target.checked, promotional)
            }}
            className='mt-1 size-4 rounded border-zinc-500 bg-zinc-800 text-primary focus:ring-primary focus:ring-2 cursor-pointer'
          />
          <span className='text-[11px] text-zinc-400 leading-relaxed'>
            I agree to receive SMS webinar reminders and access messages from Harp Media Company. Msg frequency varies. Msg &amp; data rates may apply. Reply
            STOP to opt out. Reply HELP for help.
          </span>
        </label>
        {showError && !transactional && <span className='text-[11px] text-red-400 -mt-2 block'>Please agree to receive SMS messages to continue.</span>}
      </>
    )
  }

  return (
    <>
      <div className='space-y-3 rounded-xl border border-zinc-600/40 bg-zinc-800/40 p-3.5'>
        <p className='text-[10px] font-bold uppercase tracking-wider text-zinc-500'>SMS consent</p>
        <label className='flex items-start gap-3 cursor-pointer group'>
          <input
            type='checkbox'
            required
            checked={transactional}
            onChange={e => {
              setTransactional(e.target.checked)
              onConsentChange?.(e.target.checked, promotional)
            }}
            className='mt-0.5 size-4 shrink-0 rounded border-zinc-500 bg-zinc-800 text-primary focus:ring-primary focus:ring-2 cursor-pointer'
          />
          <span className='text-[11px] text-zinc-400 leading-relaxed'>
            You agree to receive automated <strong className='text-zinc-300 font-semibold'>transactional</strong> follow-up and reminder SMS messages with
            varying frequency from Harp Media Company. Text and data rates may apply. Reply STOP to end. Text HELP for help.{' '}
            <a href='/terms' className='text-primary underline hover:text-[#d9b96e]'>
              Terms of Service
            </a>
            .
          </span>
        </label>
        <label className='flex items-start gap-3 cursor-pointer group'>
          <input
            type='checkbox'
            checked={promotional}
            onChange={e => {
              setPromotional(e.target.checked)
              onConsentChange?.(transactional, e.target.checked)
            }}
            className='mt-0.5 size-4 shrink-0 rounded border-zinc-500 bg-zinc-800 text-primary focus:ring-primary focus:ring-2 cursor-pointer'
          />
          <span className='text-[11px] text-zinc-400 leading-relaxed'>
            You agree to receive automated <strong className='text-zinc-300 font-semibold'>promotional</strong> SMS messages with varying frequency from Harp
            Media Company. Text and data rates may apply. Reply STOP to end. Text HELP for help.{' '}
            <a href='/terms' className='text-primary underline hover:text-[#d9b96e]'>
              Terms of Service
            </a>
            .
          </span>
        </label>
      </div>
      {showError && !transactional && (
        <span className='text-[11px] text-red-400 mt-1 block'>Please agree to transactional SMS (reminders and follow-up) to continue.</span>
      )}
    </>
  )
}
