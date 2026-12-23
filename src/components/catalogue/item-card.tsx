import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import ImagesIcon from '@/assets/svg/images-icon'
import MailIcon from '@/assets/svg/mail-icon'
import WhatsappIcon from '@/assets/svg/whatsapp-icon'
import LinkButton from '@/common/link-button'
import { siteUrl } from '@/helpers/site'
import formatPrice from '@/utils/format-price'
import whatsappLink from '@/utils/whatsapp-link'

interface ItemCardProps {
  _id: string
  title: string
  price: number | string | null
  desc: string
  category: string
  images: string[]
  first: boolean
  openLightbox: (images: string[], title: string) => void
  setPopup: (popup: boolean) => void
  setSelectedItem: (item: any) => void
}

const ItemCard = ({
  _id,
  title,
  price,
  desc,
  category,
  images,
  first,
  openLightbox,
  setPopup,
  setSelectedItem
}: ItemCardProps) => {
  const descRef = useRef<HTMLParagraphElement>(null)
  const [showMore, setShowMore] = useState(false)
  const [showLink, setShowLink] = useState(false)
  const priceText = formatPrice(price)
  const pagePath = `/catalogue/${category}#item-${_id}`
  const priceNote = price === null || price === '' ? '' : ` (${priceText})`
  // Skips lines that only hold the size
  const summary = desc
    ?.split('\n')
    .map((line) => line.trim())
    .find((line) => line !== '' && !/^dimension/i.test(line))
  const message = `Hi, I'm interested in "${title}"${priceNote} from your catalogue: ${siteUrl}${pagePath}`

  useEffect(() => {
    if (descRef.current) {
      setShowLink(descRef.current.scrollHeight > descRef.current.clientHeight)
    }
  }, [])

  return (
    <article
      className="flex scroll-mt-24 flex-col border border-60 bg-white transition-all hover:shadow-lg motion-safe:hover:-translate-y-1"
      id={`item-${_id}`}
    >
      <button
        aria-label={`View ${images.length === 1 ? 'the photo' : `all ${images.length} photos`} of ${title}`}
        className="relative block aspect-[4/3] overflow-hidden bg-60"
        type="button"
        onClick={() => {
          openLightbox(images, title)
        }}
      >
        <Image
          fill
          alt={summary ? `${title}: ${summary}` : title}
          className="object-cover"
          fetchPriority={first ? 'high' : undefined}
          preload={first}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          src={images[0]}
        />
        {images.length > 1 && (
          <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-60-dark/80 px-2 py-1 text-sm text-white">
            <ImagesIcon className="size-4" />
            {images.length}
          </span>
        )}
      </button>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <h2 className="font-serif text-2xl font-semibold leading-tight">
          {title}
        </h2>
        <p className="text-lg font-semibold">{priceText}</p>
        {desc && (
          <p
            ref={descRef}
            className={`whitespace-pre-line text-30-light ${!showMore && 'line-clamp-3'}`}
          >
            {desc}
          </p>
        )}
        {showLink && (
          <button
            aria-expanded={showMore}
            className="w-fit text-sm font-medium text-30 underline underline-offset-4 hover:text-30-dark"
            type="button"
            onClick={() => {
              setShowMore(!showMore)
            }}
          >
            {showMore ? 'Show less' : 'Show more'}
          </button>
        )}
        <div className="mt-auto flex flex-col gap-2 pt-4">
          <LinkButton
            external
            full
            href={whatsappLink(message)}
            icon={<WhatsappIcon className="size-5" />}
            text="Enquire on WhatsApp"
            variant="primary"
          />
          <button
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 border border-60-dark px-6 py-2 text-base font-medium text-60-dark transition-colors hover:bg-60"
            type="button"
            onClick={() => {
              setSelectedItem({
                title,
                image_url: images[0],
                price,
                desc,
                page: pagePath
              })
              setPopup(true)
            }}
          >
            <MailIcon className="size-5" />
            Email enquiry
          </button>
        </div>
      </div>
    </article>
  )
}

export default ItemCard
