import Link from 'next/link'

import { default as data } from '@/assets/json/about-us.json'
import jsonData from '@/assets/json/links.json'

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
    <footer className="mt-auto bg-60-dark pb-24 text-60-light md:pb-0">
      <div className="mx-auto grid max-w-site gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:px-8 xl:grid-cols-12">
        <div className="flex flex-col gap-3 xl:col-span-3">
          <Link
            className="w-fit font-serif text-2xl font-semibold transition-colors hover:text-10"
            href="/"
          >
            Interior Exterior Designer
          </Link>
          <p className="text-60">
            Custom furniture and interiors in Kolkata for over 18 years.
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {socialLinks
              .filter((link) => link.href !== '')
              .map((link) => (
                <li key={link.text}>
                  <a
                    className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-10"
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 xl:col-span-4">
          <h2 className="text-sm font-medium uppercase tracking-widest text-60">
            Get in touch
          </h2>
          <ul className="flex flex-col">
            {contact.phones.map((phone) => (
              <li key={phone.tel}>
                <a
                  className="inline-flex min-h-11 items-center hover:text-10"
                  href={`tel:${phone.tel}`}
                >
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a
                className="inline-flex min-h-11 items-center break-words hover:text-10"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </li>
          </ul>
          <address className="not-italic text-60">
            {contact.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
          <a
            className="w-fit underline underline-offset-4 hover:text-10"
            href={contact.directions}
            rel="noopener noreferrer"
            target="_blank"
          >
            Get directions
          </a>
        </div>

        <nav
          aria-label="Catalogue categories"
          className="flex flex-col gap-3 xl:col-span-3"
        >
          <h2 className="text-sm font-medium uppercase tracking-widest text-60">
            Categories
          </h2>
          <ul className="grid grid-cols-2 gap-x-6">
            {links.map((i) => (
              <li key={i.index}>
                <Link
                  className="inline-flex min-h-10 items-center hover:text-10"
                  href={`/catalogue/${i.href}`}
                >
                  {i.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer" className="flex flex-col gap-3 xl:col-span-2">
          <h2 className="text-sm font-medium uppercase tracking-widest text-60">
            Pages
          </h2>
          <ul className="flex flex-col">
            {pages.map((page) => (
              <li key={page.href}>
                <Link
                  className="inline-flex min-h-10 items-center hover:text-10"
                  href={page.href}
                >
                  {page.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-site px-4 py-6 text-sm text-60 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Interior Exterior Designer, Kolkata
        </p>
      </div>
    </footer>
  )
}

export default Footer
