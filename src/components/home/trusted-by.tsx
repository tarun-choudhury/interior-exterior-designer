import Image from 'next/image'

import { default as data } from '@/assets/json/about-us.json'

const TrustedBy = () => {
  const clients = data.clients

  return (
    <div className="mt-12 border-t border-60 pt-10">
      <h2 className="text-center text-sm font-medium uppercase tracking-widest text-30-light">
        Trusted by
      </h2>
      <ul className="mt-6 flex flex-wrap justify-center gap-y-6">
        {clients.map((client) => (
          <li
            key={client.name}
            className="logo-item flex basis-1/3 flex-col items-center gap-3 px-2 py-4 text-center sm:px-4"
          >
            <div className="logo relative h-14 w-full max-w-44 sm:h-20">
              <Image
                fill
                alt=""
                className="object-contain"
                sizes="11rem"
                src={client.logo}
              />
            </div>
            <p className="text-balance text-sm text-60-dark">{client.name}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TrustedBy
