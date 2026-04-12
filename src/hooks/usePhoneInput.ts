import { useEffect, useRef, useCallback } from 'react'
import intlTelInput from 'intl-tel-input'

const ERROR_MAP = ['Invalid number', 'Invalid country code', 'Too short', 'Too long', 'Invalid number']

let cssLoaded = false
function loadIntlTelInputCSS() {
  if (cssLoaded) return
  cssLoaded = true
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/css/intlTelInput.css'
  document.head.appendChild(link)
}

export function usePhoneInput() {
  const inputRef = useRef<HTMLInputElement>(null)
  const itiRef = useRef<intlTelInput.Plugin | null>(null)

  useEffect(() => {
    const input = inputRef.current
    if (!input) return

    loadIntlTelInputCSS()

    // Clean country names
    const countries = (window as any).intlTelInputGlobals?.getCountryData?.()
    if (countries) {
      countries.forEach((c: any) => {
        c.name = c.name.split(' (')[0]
      })
    }

    const iti = intlTelInput(input, {
      utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js',
      separateDialCode: true,
      initialCountry: 'auto',
      nationalMode: true,
      autoPlaceholder: 'aggressive',
      preferredCountries: ['us', 'gb', 'ca', 'au'],
      geoIpLookup(cb: (countryCode: string) => void) {
        fetch('https://ipapi.co/json')
          .then(r => r.json())
          .then(d => cb(d.country_code))
          .catch(() => cb('us'))
      },
    })

    itiRef.current = iti

    return () => {
      iti.destroy()
    }
  }, [])

  const isValid = useCallback((): boolean => {
    return itiRef.current?.isValidNumber() ?? false
  }, [])

  const getNumber = useCallback((): string => {
    return itiRef.current?.getNumber() ?? inputRef.current?.value ?? ''
  }, [])

  const getValidationError = useCallback((): string => {
    const code = itiRef.current?.getValidationError() ?? 0
    return ERROR_MAP[code] || 'Invalid number'
  }, [])

  return { inputRef, isValid, getNumber, getValidationError }
}
