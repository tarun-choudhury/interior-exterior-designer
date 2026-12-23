import Link from 'next/link'

import { default as data } from '@/assets/json/about-us.json'
import jsonData from '@/assets/json/links.json'
import WhatsappIcon from '@/assets/svg/whatsapp-icon'

import Photo from './photo'
import Reveal from './reveal'

const Footer = () => {
  const links = jsonData.links
  const contact = data.contact
  const pages = [
    { href: '/catalogue', text: 'Catalogue' },
    { href: '/know-about-us', text: 'About Us' },
    { href: '/contact-us', text: 'Contact Us' }
  ]
  const socialLinks = [
    // TODO: add the Facebook page URL
    { href: '', text: 'Facebook' },
    // TODO: add the IndiaMart page URL
    { href: '', text: 'IndiaMart' }
  ]

  return (
    <footer className="mt-auto grid gap-1 bg-60-light pt-1 text-60-light md:grid-cols-2 lg:grid-cols-[auto_1fr_auto] [&_:focus-visible]:outline-60-light">
      <div className="flex flex-col justify-between gap-8 bg-30 px-4 py-12 sm:px-6 md:col-span-2 lg:col-span-1 lg:py-14 lg:pl-[max(2rem,calc(50vw-38rem))] lg:pr-14">
        <Link
          className="font-serif text-6xl font-semibold leading-[0.9] transition-colors hover:text-10 sm:text-7xl xl:text-8xl"
          href="/"
        >
          Interior
          <br />
          Exterior
          <br />
          Designer
        </Link>
        <p className="max-w-xs text-pretty lg:max-w-72 xl:max-w-sm">
          Custom furniture, painting, false ceilings and renovation for homes
          and offices in Kolkata. Over 18 years of made to measure work. Free
          delivery within a 30 km radius.
        </p>
      </div>
      <Reveal className="grid min-h-64" threshold={0.25}>
        <Photo
          alt="Bedroom with a panelled headboard and a claret cushion"
          entrance="settle"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 36vw"
          src="/hero carousal images/2.webp"
        />
      </Reveal>
      <div className="flex flex-col justify-between gap-8 bg-60-dark px-4 py-12 text-lg sm:px-6 lg:py-14 lg:pl-10 lg:pr-[max(2rem,calc(50vw-38rem))]">
        <div className="flex flex-col items-start">
          <h2 className="mb-2 font-serif text-4xl font-semibold text-10">
            Talk to us
          </h2>
          {contact.phones.map((phone) => (
            <a
              key={phone.tel}
              className="footer-link text-xl font-medium"
              href={`tel:${phone.tel}`}
            >
              <span>{phone.display}</span>
            </a>
          ))}
          <a
            className="footer-link max-md:text-[clamp(0.95rem,4.6vw,1.125rem)]"
            href={`mailto:${contact.email}`}
          >
            <span>{contact.email}</span>
          </a>
          <a
            className="footer-link gap-2"
            href={`https://wa.me/${contact.whatsapp}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <WhatsappIcon className="size-5 text-[#25D366]" />
            <span>WhatsApp</span>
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
        <div className="flex flex-col items-start">
          <h2 className="mb-2 font-serif text-4xl font-semibold text-10">
            Visit
          </h2>
          <address className="not-italic">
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
      <nav
        aria-label="Catalogue categories"
        className="bg-30-dark px-4 py-10 sm:px-6 md:col-span-2 lg:col-span-3 lg:px-[max(2rem,calc(50vw-38rem))]"
      >
        <h2 className="mb-2 font-serif text-4xl font-semibold text-10">
          What we make
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 text-lg sm:grid-cols-3 lg:grid-cols-6">
          {links.map((i) => (
            <li key={i.index}>
              <Link className="footer-link" href={`/catalogue/${i.href}`}>
                <span>{i.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex flex-col gap-x-8 bg-30-dark px-4 pb-20 pt-3 sm:px-6 md:col-span-2 md:flex-row-reverse md:items-center md:justify-between md:pb-3 lg:col-span-3 lg:px-[max(2rem,calc(50vw-38rem))]">
        <nav aria-label="Footer">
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
        <p className="py-2 text-sm">
          © {new Date().getFullYear()} Interior Exterior Designer, Kolkata
        </p>
      </div>
    </footer>
  )
}

export default Footer
