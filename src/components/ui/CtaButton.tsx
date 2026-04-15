import { type ReactNode } from 'react'

type CtaButtonProps = {
  openRegModal: () => void
  children: ReactNode
  className?: string
}

export function CtaButton({ openRegModal, children, className = '' }: CtaButtonProps) {
  return (
    <button onClick={openRegModal} className={`btn-glow cta-btn font-black uppercase tracking-wider ${className}`}>
      {children}
    </button>
  )
}
