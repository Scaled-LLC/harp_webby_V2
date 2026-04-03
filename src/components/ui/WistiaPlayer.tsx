import { useEffect } from 'react'

interface WistiaPlayerProps {
  mediaId: string
  aspect?: number
  className?: string
}

let playerScriptLoaded = false

export function WistiaPlayer({ mediaId, aspect = 16 / 9, className }: WistiaPlayerProps) {
  useEffect(() => {
    if (!playerScriptLoaded) {
      const s = document.createElement('script')
      s.src = 'https://fast.wistia.com/player.js'
      s.async = true
      document.head.appendChild(s)
      playerScriptLoaded = true
    }

    // Load per-media embed script
    const id = `wistia-embed-${mediaId}`
    if (!document.getElementById(id)) {
      const s = document.createElement('script')
      s.id = id
      s.src = `https://fast.wistia.com/embed/${mediaId}.js`
      s.async = true
      s.type = 'module'
      document.head.appendChild(s)
    }
  }, [mediaId])

  return (
    <div className={className}>
      <style>{`
        wistia-player[media-id='${mediaId}']:not(:defined) {
          background: center/contain no-repeat url('https://fast.wistia.com/embed/medias/${mediaId}/swatch');
          display: block;
          filter: blur(5px);
          padding-top: ${(1 / aspect) * 100}%;
        }
      `}</style>
      {/* @ts-expect-error Wistia web component */}
      <wistia-player media-id={mediaId} aspect={String(aspect)} />
    </div>
  )
}
