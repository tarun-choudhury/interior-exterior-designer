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
      <div className="mx-auto grid max-w-site px-4 pt-12 sm:px-6 md:grid-cols-2 md:gap-x-12 lg:flex lg:flex-col lg:items-center lg:px-8 lg:pt-20 lg:text-center">
        {/* Brand */}
        <div className="md:col-span-2">
          <Link
            className="font-serif text-2xl font-semibold leading-tight transition-colors hover:text-30 max-lg:inline-flex max-lg:min-h-11 max-lg:items-center min-[360px]:text-[1.75rem] sm:text-4xl lg:text-6xl"
            href="/"
          >
            Interior Exterior Designer
          </Link>
          <p className="mt-1 text-30-light lg:mt-3 lg:text-lg">
            Custom furniture and interiors in Kolkata for over 18 years.
          </p>
        </div>

        {/* Contact */}
        <div className="mt-8 lg:mt-14 lg:grid lg:w-full lg:grid-cols-3 lg:border-b lg:border-30-light/30">
          <div className="grid grid-cols-[1.5rem_1fr] gap-x-4 border-t border-30-light/30 py-5 lg:flex lg:flex-col lg:items-center lg:px-2 lg:py-8">
            <PhoneIcon className="mt-1 size-6 text-30 lg:mt-0" />
            <div className="lg:contents">
              <h2 className="font-serif text-2xl font-semibold lg:mb-1 lg:mt-3">
                Call
              </h2>
              <div className="flex flex-wrap gap-x-6 lg:contents">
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
            </div>
          </div>
          <div className="grid grid-cols-[1.5rem_1fr] gap-x-4 border-t border-30-light/30 py-5 lg:flex lg:flex-col lg:items-center lg:border-l lg:px-2 lg:py-8">
            <MailIcon className="mt-1 size-6 text-30 lg:mt-0" />
            <div className="lg:contents">
              <h2 className="font-serif text-2xl font-semibold lg:mb-1 lg:mt-3">
                Write
              </h2>
              <div className="flex flex-col items-start lg:contents">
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
            </div>
          </div>
          <div className="grid grid-cols-[1.5rem_1fr] gap-x-4 border-t border-30-light/30 py-5 lg:flex lg:flex-col lg:items-center lg:border-l lg:px-2 lg:py-8">
            <MapPinIcon className="mt-1 size-6 text-30 lg:mt-0" />
            <div className="lg:contents">
              <h2 className="font-serif text-2xl font-semibold lg:mb-1 lg:mt-3">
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
        </div>

        {/* Categories */}
        <nav
          aria-label="Catalogue categories"
          className="border-t border-30-light/30 py-5 md:mt-8 lg:mt-0 lg:max-w-4xl lg:border-t-0 lg:py-10"
        >
          <h2 className="font-serif text-2xl font-semibold lg:hidden">
            Categories
          </h2>
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 md:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center lg:gap-x-8">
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
        <div className="mx-auto max-w-site p-4 text-sm sm:px-6 md:flex md:items-center md:justify-between md:gap-x-8 lg:px-8">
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
