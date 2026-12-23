import mongoose from 'mongoose'
import { cookies } from 'next/headers'
import { notFound, redirect } from 'next/navigation'

import EditItemForm from '@/components/admin/edit-item-form'
import connect from '@/db/db-config'
import { verifyToken } from '@/helpers/token'
import Item from '@/models/item'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params
  const cookieStore = await cookies()

  // src/proxy.ts doesn't match this path, so the page checks the token itself
  if (!(await verifyToken(cookieStore.get('token')?.value))) redirect('/')

  if (!mongoose.isValidObjectId(id)) notFound()

  await connect()
  const item: any = await Item.findById(id).lean()

  if (!item) notFound()

  // Items saved before the images field only have image_url and public_id
  const images =
    item.images?.length > 0
      ? item.images.map((image: any) => ({
          url: image.url,
          public_id: image.public_id
        }))
      : [{ url: item.image_url, public_id: item.public_id }]

  return (
    <EditItemForm
      item={{
        _id: String(item._id),
        title: item.title,
        price: String(item.price),
        desc: item.desc ?? '',
        category: item.category,
        images
      }}
    />
  )
}

export default Page
