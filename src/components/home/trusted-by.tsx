import { default as data } from '@/assets/json/about-us.json'
import ClientLogo from '@/common/client-logo'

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
            <ClientLogo logo={client.logo} name={client.name} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TrustedBy
