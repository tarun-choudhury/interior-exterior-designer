'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import HamburgerMenu from '@/assets/svg/hamburger-menu'
import WhatsappIcon from '@/assets/svg/whatsapp-icon'
import XClose from '@/assets/svg/x-close'
import useGetSession from '@/hooks/use-get-session'
import useLogout from '@/hooks/use-logout'
import whatsappLink from '@/utils/whatsapp-link'

import Button from './button'

const Nav = () => {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { loading, logout } = useLogout()
  const { loggedIn } = useGetSession()
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const publicLinks = [
    { href: '/catalogue', text: 'Catalogue' },
    { href: '/know-about-us', text: 'About Us' },
    { href: '/contact-us', text: 'Contact Us' }
  ]
  const adminLinks = [
    { href: '/create-items', text: 'Add Item' },
    { href: '/delete-items', text: 'Delete Item' }
  ]
  const links = loggedIn ? adminLinks : publicLinks

  // Close the mobile menu on Escape or a tap outside it
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (menuRef.current?.contains(target)) return
      if (toggleRef.current?.contains(target)) return
      setOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [open])

  const handleSubmit = async () => {
    await logout()
  }

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <header className="fixed inset-x-0 top-0 z-30 h-16 border-b border-60 bg-60-light/95 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-full max-w-site items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          className="font-serif text-xl font-semibold text-60-dark transition-colors hover:text-30 sm:text-2xl"
          href="/"
          onClick={() => {
            setOpen(false)
          }}
        >
          Interior Exterior Designer
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`border-b-2 py-1 text-base transition-colors hover:text-30 ${isActive(link.href) ? 'border-30 text-30' : 'border-transparent'}`}
              href={link.href}
            >
              {link.text}
            </Link>
          ))}
          {loggedIn ? (
            <Button
              loading={loading}
              onclick={handleSubmit}
              text="Logout"
              type="button"
              width={0}
            />
          ) : (
            <a
              className="inline-flex min-h-10 items-center gap-2 bg-30 px-4 text-sm font-medium text-white transition-colors hover:bg-30-dark"
              href={whatsappLink()}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsappIcon className="size-4" />
              WhatsApp us
            </a>
          )}
        </div>

        <button
          ref={toggleRef}
          aria-controls="mobile-menu"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 flex size-12 items-center justify-center text-60-dark transition-colors hover:text-30 lg:hidden"
          type="button"
          onClick={() => {
            setOpen(!open)
          }}
        >
          {open ? <XClose stroke="stroke-current" /> : <HamburgerMenu />}
        </button>
      </nav>

      <div
        ref={menuRef}
        className={`${!open && 'hidden'} absolute inset-x-0 top-16 border-b border-60 bg-60-light px-4 pb-6 pt-2 shadow-lg sm:px-6 lg:hidden`}
        id="mobile-menu"
      >
        <ul className="divide-y divide-60">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`flex min-h-12 items-center text-lg transition-colors hover:text-30 ${isActive(link.href) && 'font-medium text-30'}`}
                href={link.href}
                onClick={() => {
                  setOpen(false)
                }}
              >
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4">
          {loggedIn ? (
            <Button
              loading={loading}
              onclick={handleSubmit}
              text="Logout"
              type="button"
              width={0}
            />
          ) : (
            <a
              className="flex min-h-12 w-full items-center justify-center gap-2 bg-30 px-4 text-base font-medium text-white transition-colors hover:bg-30-dark"
              href={whatsappLink()}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsappIcon className="size-5" />
              WhatsApp us
            </a>
          )}
        </div>
      </div>
    </header>
  )
}

export default Nav
