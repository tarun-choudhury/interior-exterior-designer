import Image from 'next/image'

interface ClientLogoProps {
  name: string
  logo: string
}

const ClientLogo = ({ name, logo }: ClientLogoProps) => {
  return (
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
            src={logo}
          />
        </div>
        <p className="text-balance text-sm text-60-dark">{name}</p>
      </div>
    </div>
  )
}

export default ClientLogo
