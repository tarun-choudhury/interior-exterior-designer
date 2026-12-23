'use client'
import { usePathname } from 'next/navigation'

import WhatsappIcon from '@/assets/svg/whatsapp-icon'
import whatsappLink from '@/utils/whatsapp-link'

const WhatsappButton = () => {
  const pathname = usePathname()
  const adminPaths = ['/login', '/create-items', '/delete-items', '/edit-item']
  const isAdminPath = adminPaths.some((path) => pathname.startsWith(path))

  if (isAdminPath) return null

  return (
    <a
      className="fixed bottom-4 right-4 z-20 flex min-h-12 items-center gap-2 bg-30 px-4 text-base font-medium text-white shadow-lg ring-1 ring-white/40 transition-colors hover:bg-30-dark md:hidden [body:has(dialog[open])_&]:invisible"
      href={whatsappLink()}
      rel="noopener noreferrer"
      target="_blank"
    >
      <WhatsappIcon className="size-5" />
      WhatsApp us
    </a>
  )
}

export default WhatsappButton
