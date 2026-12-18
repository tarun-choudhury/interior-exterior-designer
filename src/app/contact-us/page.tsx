import type { Metadata } from 'next'
import Image from 'next/image'

import { default as data } from '@/assets/json/about-us.json'
import ChatIcon from '@/assets/svg/chat-icon'
import MailIcon from '@/assets/svg/mail-icon'
import MapPinIcon from '@/assets/svg/map-pin-icon'
import PhoneIcon from '@/assets/svg/phone-icon'
import LinkButton from '@/common/link-button'
import EnquiryForm from '@/components/contact/enquiry-form'
import { pageMetadata } from '@/helpers/site'
import whatsappLink from '@/utils/whatsapp-link'

const description =
  'Contact Interior Exterior Designer in Kolkata by email or WhatsApp for custom furniture, interiors and renovation. Call +91 90079 92282 or +91 97481 13277.'

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us',
  description,
  path: '/contact-us'
})

const ContactUs = () => {
  const contact = data.contact

  return (
    <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Left Side: Contact Info */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
              Contact us
            </h1>
            <p className="text-lg text-30-light">
              Liked a design or planning a custom piece? WhatsApp is the
              quickest way to reach us. You can also call, email, or visit.
            </p>
          </div>
          <LinkButton
            external
            href={whatsappLink()}
            icon={<ChatIcon className="size-5" />}
            text="WhatsApp us"
            variant="primary"
          />
          <ul className="flex flex-col divide-y divide-60 border-y border-60">
            <li className="flex gap-4 py-5">
              <PhoneIcon className="mt-1 size-5 shrink-0 text-30" />
              <div className="flex flex-col gap-1">
                <h2 className="font-medium">Call</h2>
                {contact.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    className="w-fit py-1 text-30 underline underline-offset-4 hover:text-30-dark"
                    href={`tel:${phone.tel}`}
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-4 py-5">
              <MailIcon className="mt-1 size-5 shrink-0 text-30" />
              <div className="flex min-w-0 flex-col gap-1">
                <h2 className="font-medium">Email</h2>
                <a
                  className="w-fit break-all py-1 text-30 underline underline-offset-4 hover:text-30-dark"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4 py-5">
              <MapPinIcon className="mt-1 size-5 shrink-0 text-30" />
              <div className="flex flex-col gap-1">
                <h2 className="font-medium">Visit</h2>
                <address className="not-italic text-30-light">
                  {contact.address.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
                <a
                  className="w-fit py-1 text-30 underline underline-offset-4 hover:text-30-dark"
                  href={contact.directions}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Get directions
                </a>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Side: Enquiry Form */}
        <EnquiryForm />
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <div className="relative hidden min-h-80 lg:col-span-2 lg:block">
          <Image
            fill
            alt="Living room with wood panelled wall and grey sofa"
            className="object-cover"
            sizes="40vw"
            src="/other images/contact-us.webp"
          />
        </div>
        <iframe
          className="h-80 w-full border border-60 lg:col-span-3 lg:h-full lg:min-h-80"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={contact.mapEmbed}
          title="Map showing Interior Exterior Designer in Krishnapur, Kolkata"
        ></iframe>
      </div>
    </div>
  )
}

export default ContactUs
