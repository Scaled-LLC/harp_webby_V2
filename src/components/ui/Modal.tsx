import { useEffect, useCallback, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  size?: 'md' | 'lg'
}

export function Modal({ isOpen, onClose, children, size = 'md' }: ModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  return createPortal(
    <div
      className='fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center'
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className={`w-full bg-zinc-900 border border-white/10 rounded-2xl relative shadow-2xl overflow-hidden ${
          size === 'lg' ? 'max-w-2xl' : 'max-w-md p-6 sm:p-7'
        }`}
      >
        <button
          type='button'
          onClick={onClose}
          className='absolute top-3 right-3 z-10 text-zinc-500 hover:text-white bg-zinc-900/80 rounded-full p-0.5'
          aria-label='Close'
        >
          <span className='material-symbols-outlined'>close</span>
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
