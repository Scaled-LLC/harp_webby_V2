import { useEffect } from 'react'

export function useRevealOnScroll() {
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const reveals = document.querySelectorAll('.reveal')

    if (isMobile) {
      reveals.forEach(el => el.classList.add('visible'))
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.01, rootMargin: '0px 0px 35% 0px' },
    )

    reveals.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
