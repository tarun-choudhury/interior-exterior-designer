import Image from 'next/image'

import { default as data } from '@/assets/json/about-us.json'
import MailIcon from '@/assets/svg/mail-icon'
import WhatsappIcon from '@/assets/svg/whatsapp-icon'
import LinkButton from '@/common/link-button'
import whatsappLink from '@/utils/whatsapp-link'

const CallToAction = () => {
  const contact = data.contact

  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto max-w-site px-4 pb-16 sm:px-6 lg:px-8"
    >
      <div className="group grid bg-10 md:grid-cols-5">
        <div className="flex flex-col gap-4 p-6 sm:p-10 md:col-span-3">
          <h2
            className="font-serif text-3xl font-semibold sm:text-4xl"
            id="cta-title"
          >
            Planning a new room?
          </h2>
          <p className="text-lg text-60-dark">
            Send us a photo or the measurements on WhatsApp, or write to us by
            email. Delivery is free within a 30 km radius.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton
              external
              href={whatsappLink()}
              icon={<WhatsappIcon className="size-5" />}
              text="WhatsApp us"
              variant="primary"
            />
            <LinkButton
              href={`mailto:${contact.email}`}
              icon={<MailIcon className="size-5" />}
              text="Email us"
              variant="secondary"
            />
          </div>
        </div>
        <div className="relative hidden min-h-64 overflow-hidden md:col-span-2 md:block">
          <Image
            fill
            alt="Boxes marked free shipping at a front door"
            className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
            sizes="40vw"
            src="/other images/shipping.webp"
          />
        </div>
      </div>
    </section>
  )
}

export default CallToAction
