import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { useProofWallColumnCount } from '@/hooks/useProofWallColumnCount'
import { HARP_PROOF_SCREENSHOTS } from '@/data/proofScreenshots'

export function proofScreenshotSrc(filename: string): string {
  const dir = 'screenshot assets Harp'
  return `/${encodeURIComponent(dir)}/${encodeURIComponent(filename)}`
}

/**
 * Splits items into N independent flex columns.
 *
 * 'round-robin' (default) — interleaves items across columns so any column imbalance
 *   is ±1 and always falls on the FIRST column.
 *
 * 'sequential' — fills each column fully in order: col 0 first, col 1 next, last
 *   column(s) get any remainder. Use when you need to control exactly which items
 *   land in which column (e.g. put the 4 shorter cards in the right column).
 */
function splitIntoColumnBuckets<T>(
  items: readonly T[],
  columnCount: number,
  distribution: 'round-robin' | 'sequential' = 'round-robin',
): T[][] {
  if (columnCount <= 1) return [items.slice()]
  const buckets: T[][] = Array.from({ length: columnCount }, () => [])

  if (distribution === 'sequential') {
    const baseCount = Math.floor(items.length / columnCount)
    const extraCount = items.length % columnCount
    let idx = 0
    for (let col = 0; col < columnCount; col++) {
      // Remainder items go to the LAST extraCount columns
      const count = baseCount + (col >= columnCount - extraCount ? 1 : 0)
      for (let j = 0; j < count; j++) {
        if (idx < items.length) buckets[col].push(items[idx++])
      }
    }
  } else {
    items.forEach((item, i) => {
      buckets[i % columnCount].push(item)
    })
  }

  return buckets
}

interface LiquidGlassProofGalleryProps {
  /** Replaces default `mt-12 sm:mt-16` on the glass panel (e.g. `mt-6` when placed right under a heading). */
  className?: string
  /**
   * Custom image URLs (e.g. `proofImagesWallOrder` from `@/data/testimonials` on Watch page).
   * When omitted, uses `HARP_PROOF_SCREENSHOTS` from `public/screenshot assets Harp/`.
   */
  imageSrcs?: readonly string[]
  /**
   * Column fill strategy.
   * - 'round-robin' (default): interleaves images across columns; first column may get one extra item.
   * - 'sequential': fills columns in order; last column(s) get extra items — use with a manually
   *   ordered `imageSrcs` to control exactly which images land in each column.
   */
  distribution?: 'round-robin' | 'sequential'
}

export function LiquidGlassProofGallery({ className, imageSrcs, distribution = 'round-robin' }: LiquidGlassProofGalleryProps = {}) {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const columnCount = useProofWallColumnCount()
  const resolvedSrcs = useMemo(
    () => imageSrcs ?? HARP_PROOF_SCREENSHOTS.map(proofScreenshotSrc),
    [imageSrcs],
  )
  const total = resolvedSrcs.length

  const indexed = useMemo(
    () => resolvedSrcs.map((src, index) => ({ src, index })),
    [resolvedSrcs],
  )

  const columnBuckets = useMemo(
    () => splitIntoColumnBuckets(indexed, columnCount, distribution),
    [indexed, columnCount, distribution],
  )

  useEffect(() => {
    if (lightbox === null) return
    document.body.style.overflow = 'hidden'
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setLightbox(p => Math.min((p ?? 0) + 1, total - 1))
      if (e.key === 'ArrowLeft') setLightbox(p => Math.max((p ?? 0) - 1, 0))
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [lightbox, total])

  return (
    <>
      <div
        className={`${className ?? 'mt-12 sm:mt-16'} rounded-[1.75rem] sm:rounded-[2rem] border border-white/[0.12] bg-zinc-950/35 backdrop-blur-2xl shadow-[0_25px_80px_-20px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] p-4 sm:p-6 md:p-10`}
        aria-label='Community result screenshots'
      >
        <p className='text-center text-zinc-500 text-sm mb-5 sm:mb-6'>Click an image to view it full size</p>
        {/* Independent flex columns (round-robin) — no shared row heights like CSS grid */}
        <div className='flex w-full min-w-0 flex-row items-start gap-4 sm:gap-5'>
          {columnBuckets.map((bucket, colIdx) => (
            <div key={colIdx} className='flex min-w-0 flex-1 flex-col gap-4 sm:gap-5'>
              {bucket.map(({ src, index: i }) => (
                <button
                  key={`${src}-${i}`}
                  type='button'
                  onClick={() => setLightbox(i)}
                  className='w-full min-w-0 text-left rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950'
                >
                  <span className='block overflow-hidden rounded-xl bg-white shadow-[0_16px_48px_-16px_rgba(0,0,0,0.5)] border border-white/30 transition-transform duration-300 hover:scale-[1.02] hover:shadow-[0_20px_56px_-12px_rgba(197,160,89,0.15)]'>
                    <img
                      src={src}
                      alt={`Client result screenshot ${i + 1}`}
                      className='w-full h-auto block'
                      loading='lazy'
                      decoding='async'
                    />
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null &&
        createPortal(
          <div
            className='fixed inset-0 z-[200] bg-black/95 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6'
            onClick={() => setLightbox(null)}
            role='presentation'
          >
            <button
              type='button'
              onClick={() => setLightbox(null)}
              className='absolute top-3 right-3 sm:top-4 sm:right-4 size-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10'
              aria-label='Close'
            >
              <span className='material-symbols-outlined text-[22px]'>close</span>
            </button>
            <button
              type='button'
              onClick={e => {
                e.stopPropagation()
                setLightbox(p => Math.max((p ?? 0) - 1, 0))
              }}
              disabled={lightbox === 0}
              className='absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 size-11 rounded-xl bg-white/10 hover:bg-primary/30 border border-white/10 text-white flex items-center justify-center transition-all disabled:opacity-20 disabled:cursor-not-allowed z-10'
              aria-label='Previous screenshot'
            >
              <span className='material-symbols-outlined text-[24px]'>chevron_left</span>
            </button>
            <img
              src={resolvedSrcs[lightbox]}
              alt={`Client result screenshot ${lightbox + 1} — full size`}
              className='max-w-[min(96vw,1200px)] max-h-[90vh] w-auto h-auto object-contain rounded-xl shadow-2xl select-none'
              onClick={e => e.stopPropagation()}
            />
            <button
              type='button'
              onClick={e => {
                e.stopPropagation()
                setLightbox(p => Math.min((p ?? 0) + 1, total - 1))
              }}
              disabled={lightbox === total - 1}
              className='absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 size-11 rounded-xl bg-white/10 hover:bg-primary/30 border border-white/10 text-white flex items-center justify-center transition-all disabled:opacity-20 disabled:cursor-not-allowed z-10'
              aria-label='Next screenshot'
            >
              <span className='material-symbols-outlined text-[24px]'>chevron_right</span>
            </button>
            <div className='absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 text-zinc-400 text-sm font-semibold'>
              {lightbox + 1} / {total}
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
