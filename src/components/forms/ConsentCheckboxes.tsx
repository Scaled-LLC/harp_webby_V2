import { useState } from 'react'

interface ConsentCheckboxesProps {
  variant: 'harp'
  onConsentChange?: (transactional: boolean, promotional: boolean) => void
}

export function ConsentCheckboxes({ onConsentChange }: ConsentCheckboxesProps) {
  const [transactional, setTransactional] = useState(false)
  const [promotional, setPromotional] = useState(false)

  return (
    <>
      <div className='space-y-3 rounded-xl border border-zinc-600/40 bg-zinc-800/40 p-3.5'>
        <p className='text-[10px] font-bold uppercase tracking-wider text-zinc-500'>SMS consent</p>
        <label className='flex items-start gap-3 cursor-pointer group'>
          <input
            type='checkbox'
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
            </a>{' '}
            and{' '}
            <a href='/privacy-policy' className='text-primary underline hover:text-[#d9b96e]'>
              Privacy Policy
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
            </a>{' '}
            and{' '}
            <a href='/privacy-policy' className='text-primary underline hover:text-[#d9b96e]'>
              Privacy Policy
            </a>
            .
          </span>
        </label>
      </div>
    </>
  )
}
