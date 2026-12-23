'use client'
import { ReactNode, useEffect, useRef } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  threshold?: number
}

const Reveal = ({ children, className, threshold = 0 }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null)

  // Everything is visible by default, only items still below the screen are hidden until they scroll in
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter(
            (entry) => entry.isIntersecting || entry.boundingClientRect.top < 0
          )
          .forEach((entry, index) => {
            const item = entry.target as HTMLElement
            item.style.setProperty('--reveal-delay', index * 90 + 'ms')
            item.dataset.reveal = 'shown'
            observer.unobserve(item)
          })
      },
      { rootMargin: '0px 0px -10% 0px', threshold }
    )

    ref.current
      .querySelectorAll<HTMLElement>('.reveal-item')
      .forEach((item) => {
        if (item.getBoundingClientRect().top < window.innerHeight) return
        item.dataset.reveal = 'waiting'
        observer.observe(item)
      })
    return () => {
      observer.disconnect()
    }
  }, [threshold])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export default Reveal
