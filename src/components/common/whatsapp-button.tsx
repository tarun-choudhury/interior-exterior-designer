'use client'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import ChatIcon from '@/assets/svg/chat-icon'
import whatsappLink from '@/utils/whatsapp-link'

const WhatsappButton = () => {
  const pathname = usePathname()
  const adminPaths = ['/login', '/create-items', '/delete-items', '/edit-item']
  const isAdminPath = adminPaths.some((path) => pathname.startsWith(path))
  const [heroVisible, setHeroVisible] = useState(true)
  // The hero has its own WhatsApp button, so stay out of the way until it scrolls off
  const hidden = pathname === '/' && heroVisible

  useEffect(() => {
    const heroActions = document.getElementById('hero-actions')
    if (!heroActions) return

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting)
    })
    observer.observe(heroActions)
    return () => {
      observer.disconnect()
    }
  }, [pathname])

  if (isAdminPath) return null

  return (
    <a
      aria-hidden={hidden}
      className={`fixed bottom-4 right-4 z-20 flex min-h-12 items-center gap-2 bg-30 px-4 text-base font-medium text-white shadow-lg ring-1 ring-white/40 transition-all duration-300 hover:bg-30-dark md:hidden [body:has(dialog[open])_&]:invisible ${hidden && 'invisible translate-y-4 opacity-0 motion-reduce:translate-y-0'}`}
      href={whatsappLink()}
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      target="_blank"
    >
      <ChatIcon className="size-5" />
      WhatsApp us
    </a>
  )
}

export default WhatsappButton
