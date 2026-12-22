import Image from 'next/image'

import { default as data } from '@/assets/json/about-us.json'

const TrustedBy = () => {
  const clients = data.clients
  // The second copy fills the row while the first one scrolls away
  const copies = [0, 1]

  return (
    <div className="mt-12 border-t border-60 pt-10">
      <h2 className="text-center text-sm font-medium uppercase tracking-widest text-30-light">
        Trusted by
      </h2>
      <div className="logo-row mx-auto mt-6 max-w-4xl overflow-hidden">
        <div className="flex">
          {copies.map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0}
              className={`logo-set flex w-max min-w-full shrink-0 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center ${copy > 0 && 'motion-reduce:hidden'}`}
              style={{ animationDuration: clients.length * 8 + 's' }}
            >
              {clients.map((client) => (
                <li
                  key={client.name}
                  className="logo-item flex min-w-44 flex-1 flex-col items-center gap-3 p-4 text-center focus-visible:-outline-offset-2 sm:min-w-56"
                  tabIndex={copy > 0 ? undefined : 0}
                >
                  <div className="logo relative h-16 w-36 sm:h-20 sm:w-44">
                    <Image
                      fill
                      alt=""
                      className="object-contain"
                      sizes="11rem"
                      src={client.logo}
                    />
                  </div>
                  <p className="text-sm text-60-dark">{client.name}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TrustedBy
