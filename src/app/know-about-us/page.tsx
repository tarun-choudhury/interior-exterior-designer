import type { Metadata } from 'next'
import Link from 'next/link'

import { default as data } from '@/assets/json/about-us.json'
import WhatsappIcon from '@/assets/svg/whatsapp-icon'
import ClientLogo from '@/common/client-logo'
import LinkButton from '@/common/link-button'
import MapFrame from '@/common/map-frame'
import Photo from '@/common/photo'
import ProcessSteps from '@/common/process-steps'
import Reveal from '@/common/reveal'
import StructuredData from '@/common/structured-data'
import { pageMetadata } from '@/helpers/site'
import { businessId } from '@/helpers/structured-data'
import whatsappLink from '@/utils/whatsapp-link'

const title = 'About Us: Interior Work in Kolkata'
const description =
  'Over 18 years of custom furniture, false ceilings, painting and renovation in Kolkata. Read what we do, how a project runs and who we have worked for.'

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/know-about-us'
})

const AboutUs = () => {
  const cleanTitle = (title: string) => {
    return title.replace(/:\s*$/, '')
  }

  return (
    <div>
      <StructuredData
        crumbs={[{ name: 'About Us', path: '/know-about-us' }]}
        description={description}
        name={title}
        page={{ mainEntity: { '@id': businessId } }}
        path="/know-about-us"
        type="AboutPage"
      />
      {/* This is About Us section */}
      <section className="grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
        {/* Half the site width, pushed to the middle, so the text starts under the logo on any screen */}
        <div className="flex w-full flex-col justify-center gap-4 px-4 py-10 sm:px-6 lg:ml-auto lg:max-w-[40rem] lg:py-12 lg:pl-8 lg:pr-12 xl:pr-16">
          <h1 className="font-serif text-4xl font-semibold sm:text-5xl xl:text-6xl">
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
        <Photo
          preload
          alt="Wood panelled bedroom with a four poster bed"
          className="aspect-[4/3] max-lg:order-first sm:aspect-[2/1] lg:aspect-auto"
          entrance="load"
          sizes="(max-width: 1024px) 100vw, 50vw"
          src="/hero carousal images/10.webp"
        />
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
          <Reveal>
            <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {data.ourExpertise.list.map((item) => (
                <li
                  key={item.title}
                  className="unroll reveal-item flex flex-col gap-2"
                >
                  <h3 className="font-serif text-xl font-semibold">
                    {cleanTitle(item.title)}
                  </h3>
                  <p className="text-30-light">{item.desc}</p>
                  {item.link && (
                    <Link
                      className="mt-auto inline-flex min-h-11 w-fit items-center text-30 underline underline-offset-4 hover:text-30-dark"
                      href={item.link.href}
                    >
                      {item.link.text}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Photos between the sections */}
      <Reveal
        className="mx-auto grid max-w-site grid-cols-2 gap-4 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8"
        threshold={0.25}
      >
        <Photo
          alt="Living room with a wall mounted TV and white sofas"
          className="aspect-[4/3]"
          entrance="open"
          sizes="(max-width: 1024px) 50vw, 33vw"
          src="/catalogue images/Living Room.webp"
        />
        <Photo
          alt="Panelled wooden door next to a pale blue panelled wall"
          className="aspect-[4/3]"
          entrance="open"
          sizes="(max-width: 1024px) 50vw, 33vw"
          src="/catalogue images/Door Panelling.webp"
        />
        <Photo
          alt="Corridor with a layered false ceiling and hidden lights"
          className="col-span-2 aspect-[2/1] lg:col-span-1 lg:aspect-[4/3]"
          entrance="open"
          sizes="(max-width: 1024px) 100vw, 33vw"
          src="/catalogue images/False Ceiling.webp"
        />
      </Reveal>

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
          <ul className="flex flex-wrap justify-center gap-y-5 lg:-mr-2">
            {data.clients.map((client) => (
              <li
                key={client.name}
                className="flex basis-1/2 justify-center px-2 sm:basis-1/3"
              >
                <ClientLogo logo={client.logo} name={client.name} />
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
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-5">
          {data.whyChooseUs.list.map((item) => (
            <li key={item.title} className="corners flex flex-col gap-2">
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
        <div className="grid gap-8 bg-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center gap-4">
            <h2
              className="font-serif text-3xl font-semibold sm:text-4xl"
              id="location-title"
            >
              {data.ourLocation.title}
            </h2>
            <p className="text-lg">{data.ourLocation.desc}</p>
            <p className="text-30-light">{data.whyChooseUs.desc}</p>
            <div className="mt-2 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <LinkButton
                external
                href={whatsappLink()}
                icon={<WhatsappIcon className="size-5" />}
                text="WhatsApp us"
                variant="primary"
              />
              <Link
                className="inline-flex min-h-12 items-center text-30 underline underline-offset-4 hover:text-30-dark"
                href="/contact-us"
              >
                All contact details
              </Link>
            </div>
          </div>
          <MapFrame className="lg:min-h-96" />
        </div>
      </section>
    </div>
  )
}

export default AboutUs
