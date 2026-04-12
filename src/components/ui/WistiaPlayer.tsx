import { useEffect, useRef, useCallback } from 'react'
import { createLogger } from '@/utils/logger'

interface WistiaPlayerProps {
  mediaId: string
  name?: string
  aspect?: number
  className?: string
}

const log = createLogger('WistiaPlayer')

let playerScriptLoaded = false

export function WistiaPlayer({ mediaId, name, aspect = 16 / 9, className }: WistiaPlayerProps) {
  const playerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!playerScriptLoaded) {
      const s = document.createElement('script')
      s.src = 'https://fast.wistia.com/player.js'
      s.async = true
      document.head.appendChild(s)
      playerScriptLoaded = true
    }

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

  const trackWatch = useCallback(() => {
    const el = playerRef.current as any
    if (!el) return
    const data = {
      video_name: name ?? mediaId,
      wistia_media_id: mediaId,
      seconds_watched: el.secondsWatched ?? 0,
      percent_watched: Math.round((el.percentWatched ?? 0) * 10000) / 100,
      duration: el.duration ?? 0,
    }
    log.info('video_watched', data)
    // Dynamic import to avoid bundling posthog-js in this chunk
    import('@/analytics/posthog').then(({ trackFormSubmit }) => {
      trackFormSubmit('video_watched', data)
    })
  }, [mediaId, name])

  useEffect(() => {
    const el = playerRef.current
    if (!el) return

    el.addEventListener('pause', trackWatch)
    el.addEventListener('end', trackWatch)

    return () => {
      el.removeEventListener('pause', trackWatch)
      el.removeEventListener('end', trackWatch)
    }
  }, [trackWatch])

  return (
    <div className={className} style={{ aspectRatio: `${aspect}` }}>
      <style>{`
        wistia-player[media-id='${mediaId}']:not(:defined) {
          background: center/contain no-repeat url('https://fast.wistia.com/embed/medias/${mediaId}/swatch');
          display: block;
          filter: blur(5px);
          padding-top: ${(1 / aspect) * 100}%;
        }
      `}</style>
      {/* @ts-expect-error Wistia web component */}
      <wistia-player ref={playerRef} media-id={mediaId} aspect={String(aspect)} />
    </div>
  )
}
