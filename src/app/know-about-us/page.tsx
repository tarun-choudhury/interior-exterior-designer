import type { Metadata } from 'next'

import { default as data } from '@/assets/json/about-us.json'
import { pageMetadata } from '@/helpers/site'

const description =
  'Over 18 years of custom furniture, painting, false ceilings and renovation across Kolkata. Read about our services, process and clients.'

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description,
  path: '/know-about-us'
})

const AboutUs = () => {
  return (
    <div className="bg-60-light pb-10">
      <div className="flex flex-col gap-12 p-10 sm:w-11/12 md:w-5/6 md:gap-20 xl:w-3/4 xl:p-20">
        {/* This is About Us section */}
        <div className="flex flex-col gap-4">
          <h1 className="ml-10 text-xl md:text-2xl xl:text-3xl">
            {data.aboutUs.title}
          </h1>
          <p className="whitespace-pre-line font-serif text-xs font-light md:text-sm xl:text-base">
            {data.aboutUs.desc}
          </p>
        </div>
        {/* This is Our Expertise section */}
        <div className="flex flex-col gap-4">
          <h2 className="ml-10 text-xl md:text-2xl xl:text-3xl">
            {data.ourExpertise.title}
          </h2>
          <p className="whitespace-pre-line font-serif text-xs font-light md:text-sm xl:text-base">
            {data.ourExpertise.desc}
          </p>
          <ul className="flex list-disc flex-col font-serif text-xs font-light md:text-sm xl:text-base">
            {data.ourExpertise.list.map((item, index) => (
              <li key={index} className="">
                <p className="">
                  <span className="font-bold">{item.title}</span>
                  {item.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
        {/* This is Our Process section */}
        <div className="flex flex-col gap-4">
          <h2 className="ml-10 text-xl md:text-2xl xl:text-3xl">
            {data.ourProcess.title}
          </h2>
          <ul className="flex list-disc flex-col font-serif text-xs font-light md:text-sm xl:text-base">
            {data.ourProcess.list.map((item, index) => (
              <li key={index} className="">
                <p className="">{item}</p>
              </li>
            ))}
          </ul>
        </div>
        {/* This is Our Clients section */}
        <div className="flex flex-col gap-4">
          <h2 className="ml-10 text-xl md:text-2xl xl:text-3xl">
            {data.ourClients.title}
          </h2>
          <p className="whitespace-pre-line font-serif text-xs font-light md:text-sm xl:text-base">
            {data.ourClients.desc}
          </p>
        </div>
        {/* This is Our Location section */}
        <div className="flex flex-col gap-4">
          <h2 className="ml-10 text-xl md:text-2xl xl:text-3xl">
            {data.ourLocation.title}
          </h2>
          <p className="whitespace-pre-line font-serif text-xs font-light md:text-sm xl:text-base">
            {data.ourLocation.desc}
          </p>
        </div>
        {/* This is Why Chose Us section */}
        <div className="flex flex-col gap-4">
          <h2 className="ml-10 text-xl md:text-2xl xl:text-3xl">
            {data.whyChooseUs.title}
          </h2>
          <ul className="flex list-disc flex-col font-serif text-xs font-light md:text-sm xl:text-base">
            {data.whyChooseUs.list.map((item, index) => (
              <li key={index} className="">
                <p className="">
                  <span className="font-bold">{item.title}</span>
                  {item.desc}
                </p>
              </li>
            ))}
          </ul>
          <p className="whitespace-pre-line font-serif text-xs font-light md:text-sm xl:text-base">
            {data.whyChooseUs.desc}
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
