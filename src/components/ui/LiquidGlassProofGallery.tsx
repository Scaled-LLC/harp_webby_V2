import { HARP_PROOF_SCREENSHOTS } from '@/data/proofScreenshots'

function proofScreenshotSrc(filename: string): string {
  const dir = 'screenshot assets Harp'
  return `/${encodeURIComponent(dir)}/${encodeURIComponent(filename)}`
}

export function LiquidGlassProofGallery() {
  return (
    <div
      className='mt-12 sm:mt-16 rounded-[1.75rem] sm:rounded-[2rem] border border-white/[0.12] bg-zinc-950/35 backdrop-blur-2xl shadow-[0_25px_80px_-20px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] p-4 sm:p-6 md:p-8'
      aria-label='Community result screenshots'
    >
      <div className='columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4 [column-fill:_balance]'>
        {HARP_PROOF_SCREENSHOTS.map(file => (
          <div key={file} className='break-inside-avoid mb-3 sm:mb-4'>
            <img
              src={proofScreenshotSrc(file)}
              alt='Client result screenshot'
              className='w-full rounded-lg sm:rounded-xl bg-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.45)] border border-white/25 object-cover'
              loading='lazy'
              decoding='async'
            />
          </div>
        ))}
      </div>
    </div>
  )
}
