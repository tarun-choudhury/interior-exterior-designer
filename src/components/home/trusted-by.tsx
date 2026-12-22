import Image from 'next/image'

import { default as data } from '@/assets/json/about-us.json'

const TrustedBy = () => {
  const clients = data.clients

  return (
    <div className="mt-12 border-t border-60 pt-10">
      <h2 className="text-center text-sm font-medium uppercase tracking-widest text-30-light">
        Trusted by
      </h2>
      <ul className="mt-8 flex flex-wrap justify-center gap-y-5">
        {clients.map((client) => (
          <li
            key={client.name}
            className="flex basis-1/2 justify-center px-2 sm:basis-1/3 sm:px-4"
          >
            <div className="group relative w-full max-w-72">
              {/* The offset rule from the site button, only drawn on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-1 translate-y-1 border border-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              ></span>
              <div className="relative flex h-full flex-col items-center gap-3 border border-60 bg-white px-2 py-5 text-center transition-all duration-300 group-hover:border-30 group-hover:shadow-lg motion-safe:group-hover:-translate-x-0.5 motion-safe:group-hover:-translate-y-1 sm:px-4 sm:py-6">
                <div className="relative h-20 w-full max-w-44">
                  <Image
                    fill
                    alt=""
                    className="object-contain"
                    sizes="11rem"
                    src={client.logo}
                  />
                </div>
                <p className="text-balance text-sm text-60-dark">
                  {client.name}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TrustedBy
