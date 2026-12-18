'use client'
import Link from 'next/link'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

import Aside from '@/components/catalogue/aside'
import EmailPopup from '@/components/catalogue/email-popup'
import ItemCard from '@/components/catalogue/item-card'
import Lightbox from '@/components/catalogue/lightbox'
import Search from '@/components/catalogue/search'
import useUserEmailState from '@/global/user-email-state'
import type { CatalogueItem } from '@/helpers/get-items'
import useSendEmail from '@/hooks/use-send-email'

interface ItemImage {
  url: string
  public_id: string
}

// Price is a number, or null for old text prices, images is missing until the migration runs
type Item = Omit<CatalogueItem, 'price'> & {
  price: number | string | null
  images?: ItemImage[]
}

interface CategoryItemsProps {
  title: string
  category: string
  items: Item[]
}

const CategoryItems = ({ title, category, items }: CategoryItemsProps) => {
  const { loading: emailLoading, sendEmail } = useSendEmail()
  const [search, setSearch] = useState<string>('')
  const [popup, setPopup] = useState<boolean>(false)
  const [email, setEmail] = useState<string>('')
  const [website, setWebsite] = useState<string>('')
  const [lightbox, setLightbox] = useState<boolean>(false)
  const [lightboxImages, setLightboxImages] = useState<string[]>([])
  const [lightboxIndex, setLightboxIndex] = useState<number>(0)
  const [lightboxTitle, setLightboxTitle] = useState<string>('')
  const [selectedItem, setSelectedItem] = useState({
    title: '',
    image_url: '',
    price: '',
    desc: ''
  })
  const { email: userEmail, setEmail: setUserEmail }: any = useUserEmailState()

  const filtered = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  const handleClick = async () => {
    const from = userEmail === '' ? email : userEmail
    if (emailLoading) return
    else if (from === '') toast.error('Email is required')
    else {
      const success = await sendEmail({
        from,
        subject: `New enquiry from the website: ${selectedItem.title}`,
        message: selectedItem,
        website
      })
      if (success) {
        setUserEmail(from)
        setPopup(false)
      }
    }
  }

  const handleChangeEmail = () => {
    // Prefill the email input with the saved email
    setEmail(userEmail)
    setUserEmail('')
  }

  const openLightbox = (images: string[], itemTitle: string) => {
    setLightboxImages(images)
    setLightboxTitle(itemTitle)
    setLightboxIndex(0)
    setLightbox(true)
  }

  const getImages = (item: Item) => {
    if (item.images && item.images.length > 0)
      return item.images.map((image) => image.url)
    return [item.image_url]
  }

  return (
    <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:flex lg:gap-12 lg:px-8 lg:py-16">
      <EmailPopup
        email={email}
        handleChangeEmail={handleChangeEmail}
        handleClick={handleClick}
        itemTitle={selectedItem.title}
        loading={emailLoading}
        popup={popup}
        setEmail={setEmail}
        setPopup={setPopup}
        setWebsite={setWebsite}
        userEmail={userEmail}
        website={website}
      />
      <Lightbox
        images={lightboxImages}
        index={lightboxIndex}
        lightbox={lightbox}
        setIndex={setLightboxIndex}
        setLightbox={setLightbox}
        title={lightboxTitle}
      />

      <aside className="mb-8 lg:mb-0 lg:w-56 lg:shrink-0">
        <Aside current={category} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <div className="flex flex-col gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-30-light">
              <li>
                <Link
                  className="underline underline-offset-4 hover:text-30"
                  href="/catalogue"
                >
                  Catalogue
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1">
              <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
                {title} designs
              </h1>
              {items.length > 0 && (
                <p className="text-30-light">
                  {items.length === 1 ? '1 design' : `${items.length} designs`},
                  each made to measure
                </p>
              )}
            </div>
            {items.length > 0 && (
              <Search search={search} setSearch={setSearch} title={title} />
            )}
          </div>
        </div>

        {filtered.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => (
              <ItemCard
                key={item._id}
                _id={item._id}
                category={category}
                desc={item.desc}
                images={getImages(item)}
                openLightbox={openLightbox}
                price={item.price}
                setPopup={setPopup}
                setSelectedItem={setSelectedItem}
                title={item.title}
              />
            ))}
          </div>
        )}

        {items.length > 0 && filtered.length === 0 && (
          <div className="flex flex-col items-start gap-3 border border-60 bg-white p-8">
            <p className="font-serif text-2xl font-semibold">
              No designs match &ldquo;{search}&rdquo;
            </p>
            <button
              className="min-h-11 text-30 underline underline-offset-4 hover:text-30-dark"
              type="button"
              onClick={() => {
                setSearch('')
              }}
            >
              Clear the search
            </button>
          </div>
        )}

        {items.length === 0 && (
          <div className="flex flex-col items-start gap-3 border border-60 bg-white p-8">
            <p className="font-serif text-2xl font-semibold">
              No {title.toLowerCase()} designs yet
            </p>
            <p className="text-30-light">
              We&apos;re adding photos soon. Browse another category, or ask us
              on WhatsApp about what you have in mind.
            </p>
            <Link
              className="min-h-11 text-30 underline underline-offset-4 hover:text-30-dark"
              href="/catalogue"
            >
              Back to the catalogue
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default CategoryItems
