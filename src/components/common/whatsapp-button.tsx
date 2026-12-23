'use client'
import { usePathname } from 'next/navigation'

import WhatsappIcon from '@/assets/svg/whatsapp-icon'
import whatsappLink from '@/utils/whatsapp-link'

import LinkButton from './link-button'

const WhatsappButton = () => {
  const pathname = usePathname()
  const adminPaths = ['/login', '/create-items', '/delete-items', '/edit-item']
  const isAdminPath = adminPaths.some((path) => pathname.startsWith(path))

  if (isAdminPath) return null

  return (
    <div className="fixed bottom-3 right-4 z-20 flex md:hidden [body:has(dialog[open])_&]:invisible">
      {/* Fills the gap behind the offset rule, so the rule reads over photos and the claret footer */}
      <span
        aria-hidden="true"
        className="absolute inset-0 left-1 top-1 bg-60-light shadow-lg"
      ></span>
      <LinkButton
        compact
        external
        href={whatsappLink()}
        icon={<WhatsappIcon className="size-5" />}
        text="WhatsApp us"
        variant="primary"
      />
    </div>
  )
}

export default WhatsappButton
