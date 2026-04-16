import { useState } from 'react'
import { usePhoneInput } from '@/hooks/usePhoneInput'

interface PhoneFieldProps {
  onPhoneReady?: (getNumber: () => string, isValid: () => boolean) => void
  onPhoneBlur?: () => void
}

export function PhoneField({ onPhoneReady, onPhoneBlur }: PhoneFieldProps) {
  const { inputRef, isValid, getNumber, getValidationError } = usePhoneInput()
  const [error, setError] = useState('')

  // Expose phone methods to parent
  if (onPhoneReady) {
    onPhoneReady(getNumber, isValid)
  }

  return (
    <div>
      <label className='block text-sm font-semibold text-slate-300 mb-1.5' htmlFor='phone'>
        Phone Number
      </label>
      <div id='phone-wrapper'>
        <input
          ref={inputRef}
          id='phone'
          name='phone'
          type='tel'
          required
          autoComplete='tel'
          className='w-full bg-zinc-800/80 border border-zinc-600/60 rounded-xl text-white placeholder-zinc-500 py-3.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm'
          onBlur={() => {
            setError('')
            const val = inputRef.current?.value.trim()
            if (val && !isValid()) {
              setError(getValidationError())
            }
            onPhoneBlur?.()
          }}
          onChange={() => setError('')}
        />
      </div>
      {error && <span className='text-red-400 text-xs mt-1 block'>{error}</span>}
    </div>
  )
}
