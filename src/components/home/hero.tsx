import Image from 'next/image'

import ChatIcon from '@/assets/svg/chat-icon'
import LinkButton from '@/common/link-button'
import whatsappLink from '@/utils/whatsapp-link'

const Hero = () => {
  return (
    <section className="mx-auto grid max-w-site lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-16">
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/10] lg:order-2 lg:aspect-[4/5] lg:max-h-[calc(100vh-10rem)]">
        <Image
          fill
          preload
          alt="Bedroom with floor to ceiling wooden wardrobes and a window seat"
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          src="/hero carousal images/6.webp"
        />
      </div>
      <div className="flex flex-col gap-6 px-4 py-8 sm:px-6 lg:order-1 lg:p-0">
        <p className="text-sm font-medium uppercase tracking-widest text-30">
          Custom furniture and interiors in Kolkata
        </p>
        <h1 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl xl:text-6xl">
          Designing dreams, one room at a time
        </h1>
        <p className="max-w-xl text-lg text-30-light">
          Kitchens, wardrobes, false ceilings, painting and renovation, made to
          measure for your home or office for over 18 years.
        </p>
        <div
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
          id="hero-actions"
        >
          <LinkButton
            external
            href={whatsappLink()}
            icon={<ChatIcon className="size-5" />}
            text="WhatsApp us"
            variant="primary"
          />
          <LinkButton
            href="/catalogue"
            text="See our work"
            variant="secondary"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
