import Image from 'next/image'

import { default as data } from '@/assets/json/about-us.json'

const TrustStrip = () => {
  const clients = data.clients
  const facts = [
    { value: '18+ years', label: 'of furniture and interior work' },
    { value: 'Free delivery', label: 'within a 30 km radius' },
    { value: 'Made to measure', label: 'designed with you, for your room' }
  ]

  return (
    <section
      aria-labelledby="trust-title"
      className="border-y border-60 bg-white"
    >
      <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="sr-only" id="trust-title">
          Why people trust us
        </h2>
        <ul className="grid gap-6 sm:grid-cols-3">
          {facts.map((fact) => (
            <li key={fact.value} className="flex flex-col gap-1">
              <p className="font-serif text-3xl font-semibold text-30">
                {fact.value}
              </p>
              <p className="text-30-light">{fact.label}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-6 border-t border-60 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm font-medium uppercase tracking-widest text-30-light">
            Trusted by
          </p>
          <ul className="grid grid-cols-3 gap-4 sm:gap-10">
            {clients.map((client) => (
              <li
                key={client.name}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="relative h-12 w-24 sm:h-16 sm:w-36">
                  <Image
                    fill
                    alt=""
                    className="object-contain"
                    sizes="9rem"
                    src={client.logo}
                  />
                </div>
                <p className="text-sm text-60-dark">{client.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default TrustStrip
