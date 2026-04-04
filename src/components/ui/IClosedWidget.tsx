import { useEffect, useRef } from 'react'
import { config } from '@/config'

interface IClosedWidgetProps {
  url: string
  title?: string
  height?: number
  className?: string
}

export function IClosedWidget({ url, title = 'Booking', height = 620, className }: IClosedWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load iClosed widget script
    const existing = document.querySelector(`script[src="${config.iclosed.widgetScript}"]`)
    if (!existing) {
      const script = document.createElement('script')
      script.src = config.iclosed.widgetScript
      script.async = true
      document.body.appendChild(script)
    }

    // Force width on iframes as they appear
    const container = containerRef.current
    if (!container) return

    function forceWidth() {
      const iframes = container?.querySelectorAll('iframe')
      iframes?.forEach(iframe => {
        iframe.style.setProperty('width', '100%', 'important')
        iframe.style.setProperty('max-width', '100%', 'important')
      })
    }

    const observer = new MutationObserver(forceWidth)
    observer.observe(container, { childList: true, subtree: true })
    forceWidth()
    const t1 = setTimeout(forceWidth, 500)
    const t2 = setTimeout(forceWidth, 1500)

    return () => {
      observer.disconnect()
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [url])

  return (
    <div ref={containerRef} className={className}>
      <div className='iclosed-widget' data-url={url} title={title} style={{ width: '100%', height }} />
    </div>
  )
}
