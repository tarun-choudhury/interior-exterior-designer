import Link from 'next/link'

import { default as data } from '@/assets/json/about-us.json'
import jsonData from '@/assets/json/links.json'
import MailIcon from '@/assets/svg/mail-icon'
import MapPinIcon from '@/assets/svg/map-pin-icon'
import PhoneIcon from '@/assets/svg/phone-icon'

const Footer = () => {
  const links = jsonData.links
  const contact = data.contact
  const pages = [
    { href: '/catalogue', text: 'Catalogue' },
    { href: '/know-about-us', text: 'About Us' },
    { href: '/contact-us', text: 'Contact Us' }
  ]
  const socialLinks = [
    { href: `https://wa.me/${contact.whatsapp}`, text: 'WhatsApp' },
    // TODO: add the Facebook page URL
    { href: '', text: 'Facebook' },
    // TODO: add the IndiaMart page URL
    { href: '', text: 'IndiaMart' }
  ]

  return (
    <footer className="mt-auto bg-60 pb-20 md:pb-0">
      <div className="mx-auto flex max-w-site flex-col items-center px-4 pt-16 text-center sm:px-6 lg:px-8 lg:pt-20">
        {/* Brand */}
        <Link
          className="text-balance font-serif text-4xl font-semibold leading-tight transition-colors hover:text-30 sm:text-5xl lg:text-6xl"
          href="/"
        >
          Interior Exterior Designer
        </Link>
        <p className="mt-3 text-balance text-lg text-30-light">
          Custom furniture and interiors in Kolkata for over 18 years.
        </p>

        {/* Contact */}
        <div className="mt-10 grid w-full border-y border-30-light/30 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          <div className="flex flex-col items-center px-2 py-8">
            <PhoneIcon className="size-6 text-30" />
            <h2 className="mb-1 mt-3 font-serif text-2xl font-semibold">
              Call
            </h2>
            {contact.phones.map((phone) => (
              <a
                key={phone.tel}
                className="footer-link"
                href={`tel:${phone.tel}`}
              >
                <span>{phone.display}</span>
              </a>
            ))}
          </div>
          <div className="flex flex-col items-center border-t border-30-light/30 px-2 py-8 md:border-l md:border-t-0">
            <MailIcon className="size-6 text-30" />
            <h2 className="mb-1 mt-3 font-serif text-2xl font-semibold">
              Write
            </h2>
            <a className="footer-link" href={`mailto:${contact.email}`}>
              <span>{contact.email}</span>
            </a>
            {socialLinks
              .filter((link) => link.href !== '')
              .map((link) => (
                <a
                  key={link.text}
                  className="footer-link"
                  href={link.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>{link.text}</span>
                </a>
              ))}
          </div>
          <div className="flex flex-col items-center border-t border-30-light/30 px-2 py-8 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0">
            <MapPinIcon className="size-6 text-30" />
            <h2 className="mb-1 mt-3 font-serif text-2xl font-semibold">
              Visit
            </h2>
            <address className="py-2 not-italic">
              {contact.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
            <a
              className="footer-link"
              href={contact.directions}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Get directions</span>
            </a>
          </div>
        </div>

        {/* Categories */}
        <nav
          aria-label="Catalogue categories"
          className="max-w-4xl py-8 lg:py-10"
        >
          <ul className="flex flex-wrap justify-center gap-x-6 lg:gap-x-8">
            {links.map((i) => (
              <li key={i.index}>
                <Link
                  className="footer-link text-30-light"
                  href={`/catalogue/${i.href}`}
                >
                  <span>{i.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-30-light/30">
        <div className="mx-auto flex max-w-site flex-col items-center gap-x-8 p-4 text-sm sm:px-6 md:flex-row md:justify-between lg:px-8">
          <nav aria-label="Footer" className="md:order-2">
            <ul className="flex gap-x-6 lg:gap-x-8">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link className="footer-link" href={page.href}>
                    <span>{page.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="py-2 text-30-light">
            © {new Date().getFullYear()} Interior Exterior Designer, Kolkata
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
