import Image from 'next/image'
import Link from 'next/link'

import jsonData from '@/assets/json/categories.json'
import linksData from '@/assets/json/links.json'
import ArrowRightIcon from '@/assets/svg/arrow-right-icon'
import WhatsappIcon from '@/assets/svg/whatsapp-icon'
import LinkButton from '@/common/link-button'
import whatsappLink from '@/utils/whatsapp-link'

interface CategoryInfoProps {
  category: string
  empty: boolean
}

// What we make and how, under the designs, categories without designs lead with their photo
const CategoryInfo = ({ category, empty }: CategoryInfoProps) => {
  const categories = jsonData.categories
  const info = categories.find((i) => i.href === category)
  const link = linksData.links.find((i) => i.href === category)

  if (!info || !link) return null

  const related = categories.filter((i) => info.related.includes(i.href))
  const message = `Hi, I'd like to talk about ${info.service.toLowerCase()}.`

  return (
    <div className="flex flex-col gap-8">
      {empty && (
        <div className="relative aspect-[4/3] overflow-hidden bg-60 sm:aspect-[2/1]">
          <Image
            fill
            preload
            alt={info.alt}
            className="object-cover"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 60rem"
            src={`/catalogue images/${link.title}.webp`}
            style={{ objectPosition: link.focus }}
          />
        </div>
      )}
      <div
        className={`grid gap-8 md:grid-cols-2 lg:gap-12 ${!empty && 'mt-4 border-t border-60 pt-10'}`}
      >
        {[info.what, info.how].map((section) => (
          <section key={section.title} className="flex flex-col gap-3">
            <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
              {section.title}
            </h2>
            <p className="text-30-light">{section.text}</p>
          </section>
        ))}
      </div>
      {empty && (
        <div className="flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center">
          <LinkButton
            external
            href={whatsappLink(message)}
            icon={<WhatsappIcon className="size-5" />}
            text="Ask us on WhatsApp"
            variant="primary"
          />
          <Link
            className="inline-flex min-h-12 items-center text-30 underline underline-offset-4 hover:text-30-dark"
            href="/contact-us"
          >
            Call, email or visit us
          </Link>
        </div>
      )}
      <nav aria-labelledby="related-title" className="border-t border-60 pt-6">
        <h2 className="font-medium" id="related-title">
          Often planned together
        </h2>
        <ul className="mt-1 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
          {related.map((i) => (
            <li key={i.href}>
              <Link
                className="inline-flex min-h-11 items-center gap-2 text-30 underline underline-offset-4 hover:text-30-dark"
                href={`/catalogue/${i.href}`}
              >
                {i.heading}
                <ArrowRightIcon className="size-4" />
              </Link>
            </li>
          ))}
          <li>
            <Link
              className="inline-flex min-h-11 items-center gap-2 text-30 underline underline-offset-4 hover:text-30-dark"
              href="/know-about-us"
            >
              About our work and process
              <ArrowRightIcon className="size-4" />
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default CategoryInfo
