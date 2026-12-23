import connect from '@/db/db-config'
import Item from '@/models/item'

interface Image {
  url: string
  public_id: string
}

interface CatalogueItem {
  _id: string
  title: string
  price: number | null
  desc: string
  category: string
  image_url: string
  public_id: string
  images: Image[]
  updatedAt?: string
}

const getItemsByCat = async (category: string) => {
  await connect()
  const items = await Item.find({ category }).lean()
  // Round trip through JSON so ObjectIds become strings for client components
  const plainItems: any[] = JSON.parse(JSON.stringify(items))

  return plainItems.map((item: any): CatalogueItem => {
    // Items saved before scripts/migrate-items.mjs still have string prices
    const price =
      typeof item.price === 'string' && item.price.trim() !== ''
        ? Number(item.price)
        : item.price

    return {
      ...item,
      price: typeof price === 'number' && Number.isFinite(price) ? price : null,
      // Items saved before the images array only have image_url and public_id
      images:
        item.images && item.images.length > 0
          ? item.images
          : [{ url: item.image_url, public_id: item.public_id }]
    }
  })
}

export type { CatalogueItem }
export default getItemsByCat
