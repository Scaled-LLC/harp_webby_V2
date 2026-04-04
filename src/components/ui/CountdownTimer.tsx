import { useState, useEffect } from 'react'
import { useWebinarDate } from '@/hooks/useWebinarDate'

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export function CountdownTimer() {
  const webinar = useWebinarDate()
  const [diff, setDiff] = useState(webinar.timestamp - Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setDiff(webinar.timestamp - Date.now())
    }, 1000)
    return () => clearInterval(interval)
  }, [webinar.timestamp])

  if (diff <= 0) {
    return (
      <div className='timer-card rounded-2xl border border-primary/30 bg-gradient-to-br from-[#2a2218] to-[#1c1816] px-4 sm:px-6 py-4 sm:py-5 inline-block w-full'>
        <span className='text-primary font-black text-xl'>&#9679; We're Live Now!</span>
      </div>
    )
  }

  const days = pad(Math.floor(diff / 86400000))
  const hours = pad(Math.floor((diff % 86400000) / 3600000))
  const minutes = pad(Math.floor((diff % 3600000) / 60000))
  const seconds = pad(Math.floor((diff % 60000) / 1000))

  const units = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hrs' },
    { value: minutes, label: 'Min' },
    { value: seconds, label: 'Sec' },
  ]

  return (
    <div className='timer-card rounded-2xl border border-primary/30 bg-gradient-to-br from-[#2a2218] to-[#1c1816] px-4 sm:px-6 py-4 sm:py-5 inline-block w-full'>
      <div className='flex items-center gap-2 mb-3 sm:mb-4'>
        <span className='inline-block w-2 h-2 rounded-full bg-[#e8c97a] shadow-[0_0_6px_2px_rgba(197,160,89,0.6)] shrink-0' />
        <p className='text-[10px] uppercase text-primary/80 font-bold tracking-widest'>Training starts in</p>
      </div>
      <div className='flex gap-2 sm:gap-3'>
        {units.map(({ value, label }) => (
          <div key={label} className='flex flex-col items-center bg-black/30 border border-primary/20 rounded-xl px-2 sm:px-4 py-2 sm:py-3 flex-1 min-w-0'>
            <span className='text-2xl sm:text-3xl md:text-4xl font-black text-[#e8c97a] timer-digit leading-none'>{value}</span>
            <span className='text-[9px] sm:text-[10px] text-primary/60 uppercase font-bold tracking-widest mt-1.5 sm:mt-2'>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
