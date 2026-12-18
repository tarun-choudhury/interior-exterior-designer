import type { Metadata } from 'next'
import Image from 'next/image'

import { pageMetadata } from '@/helpers/site'

const description =
  'Contact Interior Exterior Designer in Kolkata by email or WhatsApp for custom furniture, interiors and renovation. Call +91 90079 92282 or +91 97481 13277.'

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us',
  description,
  path: '/contact-us'
})

const ContactUs = () => {
  const contactLinks = [
    {
      href: 'mailto:tarun.choudhury@interior-designers.in',
      text: 'Email'
    },
    { href: 'https://wa.me/919007992282', text: 'WhatsApp' }
  ]

  return (
    <div className="mb-20 flex w-full flex-col items-start bg-60-light sm:mb-0 sm:flex-row">
      {/* Left Side: Contact Info */}
      <div className="flex w-full flex-col gap-4 p-10 pr-0 sm:w-1/2 md:mb-10 md:gap-10 md:text-left xl:p-20">
        <div className="flex flex-col gap-4 md:mt-10 xl:m-0">
          <h1 className="md:text-2xl xl:text-3xl">Contact Us</h1>
          <div className="flex flex-col px-4 text-xs xl:px-10 xl:text-base">
            <p className="">Liked a design?</p>
            <p className="">Want to place a custom order?</p>
            <p className="">Reach out to us via Email or WhatsApp</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 pr-10 md:justify-center xl:flex-row xl:justify-start xl:gap-10 xl:px-6">
          {/* Styled like the common Button, which renders a <button> and can't sit inside a link */}
          {contactLinks.map((link) => (
            <div key={link.text} className="p-1">
              <a className="group relative block w-48" href={link.href}>
                <div className="btn btn-lg absolute -right-1 -top-0.5 left-1 size-full rounded-none bg-10 text-transparent shadow transition-all group-hover:-translate-x-1 group-hover:translate-y-0.5"></div>
                <div className="btn btn-lg absolute -left-1 right-1 top-0.5 size-full rounded-none border border-30 bg-transparent transition-all group-hover:-translate-y-0.5 group-hover:translate-x-1"></div>
                <div className="btn btn-lg w-full rounded-none bg-transparent text-30">
                  {link.text}
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="relative hidden h-96 w-1/2 sm:block md:h-[28rem] xl:h-[30rem] 2xl:h-[32rem]">
        <Image
          fill
          alt="Living room with wood panelled wall and grey sofa"
          className="object-cover"
          sizes="50vw"
          src="/other images/contact-us.webp"
        />
      </div>
    </div>
  )
}

export default ContactUs
