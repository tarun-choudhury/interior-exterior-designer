import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { default as data } from '@/assets/json/about-us.json'
import ChatIcon from '@/assets/svg/chat-icon'
import LinkButton from '@/common/link-button'
import ProcessSteps from '@/common/process-steps'
import { pageMetadata } from '@/helpers/site'
import whatsappLink from '@/utils/whatsapp-link'

const description =
  'Over 18 years of custom furniture, painting, false ceilings and renovation across Kolkata. Read about our services, process and clients.'

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description,
  path: '/know-about-us'
})

const AboutUs = () => {
  const cleanTitle = (title: string) => {
    return title.replace(/:\s*$/, '')
  }

  return (
    <div>
      {/* This is About Us section */}
      <section className="mx-auto grid max-w-site gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-4">
          <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
            {data.aboutUs.title}
          </h1>
          {data.aboutUs.desc.split('\n').map((line) => (
            <p key={line} className="text-lg text-30-light">
              {line}
            </p>
          ))}
          <dl className="mt-4 grid grid-cols-2 gap-6 border-t border-60 pt-6">
            <div className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-30-light">in business</dt>
              <dd className="font-serif text-3xl font-semibold text-30">
                18+ years
              </dd>
            </div>
            <div className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-30-light">within a 30 km radius</dt>
              <dd className="font-serif text-3xl font-semibold text-30">
                Free delivery
              </dd>
            </div>
          </dl>
        </div>
        <div className="relative aspect-[4/3] w-full lg:aspect-[4/5]">
          <Image
            fill
            preload
            alt="Wood panelled bedroom with a four poster bed"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            src="/hero carousal images/10.webp"
          />
        </div>
      </section>

      {/* This is Our Expertise section */}
      <section
        aria-labelledby="expertise-title"
        className="border-y border-60 bg-white"
      >
        <div className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex max-w-3xl flex-col gap-3">
            <h2
              className="font-serif text-3xl font-semibold sm:text-4xl"
              id="expertise-title"
            >
              {data.ourExpertise.title}
            </h2>
            <p className="text-30-light">{data.ourExpertise.desc}</p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.ourExpertise.list.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-2 border-t-2 border-30 pt-4"
              >
                <h3 className="font-serif text-xl font-semibold">
                  {cleanTitle(item.title)}
                </h3>
                <p className="text-30-light">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Photos between the sections */}
      <div className="mx-auto grid max-w-site grid-cols-2 gap-4 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="relative aspect-[4/3]">
          <Image
            fill
            alt="Living room design"
            className="object-cover"
            sizes="(max-width: 1024px) 50vw, 33vw"
            src="/catalogue images/Living Room.webp"
          />
        </div>
        <div className="relative aspect-[4/3]">
          <Image
            fill
            alt="Door panelling design"
            className="object-cover"
            sizes="(max-width: 1024px) 50vw, 33vw"
            src="/catalogue images/Door Panelling.webp"
          />
        </div>
        <div className="relative col-span-2 aspect-[2/1] lg:col-span-1 lg:aspect-[4/3]">
          <Image
            fill
            alt="False ceiling design"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 33vw"
            src="/catalogue images/False Ceiling.webp"
          />
        </div>
      </div>

      {/* This is Our Process section */}
      <section
        aria-labelledby="process-title"
        className="mx-auto max-w-site px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="mb-10 flex max-w-3xl flex-col gap-3">
          <h2
            className="font-serif text-3xl font-semibold sm:text-4xl"
            id="process-title"
          >
            {data.ourProcess.title}
          </h2>
          <p className="text-30-light">{data.ourProcess.desc}</p>
        </div>
        <ProcessSteps />
      </section>

      {/* This is Our Clients section */}
      <section
        aria-labelledby="clients-title"
        className="border-y border-60 bg-white"
      >
        <div className="mx-auto grid max-w-site gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div className="flex flex-col gap-3">
            <h2
              className="font-serif text-3xl font-semibold sm:text-4xl"
              id="clients-title"
            >
              {data.ourClients.title}
            </h2>
            {data.ourClients.desc.split('\n').map((line) => (
              <p key={line} className="text-30-light">
                {line}
              </p>
            ))}
          </div>
          <ul className="grid grid-cols-3 gap-4 sm:gap-8">
            {data.clients.map((client) => (
              <li
                key={client.name}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="relative h-14 w-full sm:h-20">
                  <Image
                    fill
                    alt=""
                    className="object-contain"
                    sizes="12rem"
                    src={client.logo}
                  />
                </div>
                <p className="text-sm">{client.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* This is Why Chose Us section */}
      <section
        aria-labelledby="why-title"
        className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8"
      >
        <h2
          className="mb-10 font-serif text-3xl font-semibold sm:text-4xl"
          id="why-title"
        >
          {data.whyChooseUs.title}
        </h2>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
          {data.whyChooseUs.list.map((item) => (
            <li key={item.title} className="flex flex-col gap-2">
              <h3 className="font-serif text-xl font-semibold text-30">
                {cleanTitle(item.title)}
              </h3>
              <p className="text-30-light">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* This is Our Location section */}
      <section
        aria-labelledby="location-title"
        className="mx-auto max-w-site px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-4 bg-10 p-6 sm:p-10">
          <h2
            className="font-serif text-3xl font-semibold sm:text-4xl"
            id="location-title"
          >
            {data.ourLocation.title}
          </h2>
          <p className="max-w-3xl text-lg">{data.ourLocation.desc}</p>
          <p className="max-w-3xl text-30-light">{data.whyChooseUs.desc}</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton
              external
              href={whatsappLink()}
              icon={<ChatIcon className="size-5" />}
              text="WhatsApp us"
              variant="primary"
            />
            <Link
              className="inline-flex min-h-12 items-center text-30 underline underline-offset-4 hover:text-30-dark"
              href="/contact-us"
            >
              All contact details and the map
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
