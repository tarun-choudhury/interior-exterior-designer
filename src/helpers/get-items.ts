import connect from '@/db/db-config'
import Item from '@/models/item'

interface CatalogueItem {
  _id: string
  title: string
  price: string
  desc: string
  category: string
  image_url: string
}

const getItemsByCat = async (category: string) => {
  await connect()
  const items = await Item.find({ category }).lean()
  // Round trip through JSON so ObjectIds become strings for client components
  return JSON.parse(JSON.stringify(items)) as CatalogueItem[]
}

export type { CatalogueItem }
export default getItemsByCat
