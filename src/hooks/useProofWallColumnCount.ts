import { useEffect, useState } from 'react'

function columnsForWidth(w: number): 1 | 2 | 3 {
  if (w < 640) return 1
  if (w < 1280) return 2
  return 3
}

/** Matches Tailwind `sm` (640) and `xl` (1280) for proof wall column layout. */
export function useProofWallColumnCount(): 1 | 2 | 3 {
  const [n, setN] = useState<1 | 2 | 3>(() =>
    typeof window !== 'undefined' ? columnsForWidth(window.innerWidth) : 3,
  )

  useEffect(() => {
    const update = () => setN(columnsForWidth(window.innerWidth))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return n
}
