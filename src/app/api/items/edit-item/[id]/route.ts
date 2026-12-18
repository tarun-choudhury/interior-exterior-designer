import mongoose from 'mongoose'
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

import connect from '@/db/db-config'
import { deleteImgs } from '@/helpers/delete-img'
import { verifyToken } from '@/helpers/token'
import { uploadImgs } from '@/helpers/upload-img'
import {
  validateFields,
  validateFiles,
  validateImageCount
} from '@/helpers/validate-item'
import Item from '@/models/item'

interface RouteProps {
  params: Promise<{
    id: string
  }>
}

// order lists the final images: an existing public_id, or new:<n> for the nth uploaded file
export async function POST(request: NextRequest, { params }: RouteProps) {
  try {
    if (!(await verifyToken(request.cookies.get('token')?.value)))
      return NextResponse.json(
        { message: 'Unauthorized', success: false },
        { status: 401 }
      )

    const { id } = await params

    if (!mongoose.isValidObjectId(id))
      return NextResponse.json({ message: 'Invalid item id', success: false })

    const form = await request.formData()
    const files = form.getAll('images') as (File | string)[]
    const title = form.get('title') as string
    const price = form.get('price') as string
    const desc = form.get('desc') as string
    const category = form.get('category') as string
    let order: any
    try {
      order = JSON.parse((form.get('order') as string) || '[]')
    } catch (error: any) {
      order = null
    }

    const errors = validateFields({ title, price, desc, category })
    const imageError =
      (!Array.isArray(order) && 'Invalid image order') ||
      validateImageCount(order.length) ||
      validateFiles(files)
    if (imageError) errors.images = imageError

    if (Object.keys(errors).length !== 0)
      return NextResponse.json({
        errors,
        message: Object.values(errors)[0],
        success: false
      })

    await connect()

    const item = await Item.findById(id)

    if (!item)
      return NextResponse.json({ message: 'Item not found', success: false })

    // Items saved before the images field only have image_url and public_id
    const current: { url: string; public_id: string }[] =
      item.images.length !== 0
        ? item.images.map((image: any) => ({
            url: image.url,
            public_id: image.public_id
          }))
        : [{ url: item.image_url, public_id: item.public_id }]
    const currentIds = current.map((image) => image.public_id)

    const newIndexes = order
      .filter((entry: any) => String(entry).startsWith('new:'))
      .map((entry: string) => Number(entry.slice(4)))
    const keptIds = order.filter(
      (entry: any) => !String(entry).startsWith('new:')
    )

    if (
      new Set(order).size !== order.length ||
      !keptIds.every((entry: any) => currentIds.includes(entry)) ||
      newIndexes.length !== files.length ||
      !newIndexes.every(
        (n: number) => Number.isInteger(n) && n >= 0 && n < files.length
      )
    )
      return NextResponse.json({
        message: 'Invalid image order',
        success: false
      })

    const uploaded = await uploadImgs(files as File[], 'items')

    const images = order.map((entry: string) =>
      entry.startsWith('new:')
        ? uploaded[Number(entry.slice(4))]
        : current.find((image) => image.public_id === entry)
    )
    const removedIds = currentIds.filter(
      (publicId) => !keptIds.includes(publicId)
    )

    try {
      item.set({
        image_url: images[0].url,
        public_id: images[0].public_id,
        images,
        title: title.trim(),
        price: Number(price),
        desc: desc.trim(),
        category
      })
      await item.save()
    } catch (error: any) {
      await deleteImgs(uploaded.map((image) => image.public_id))
      throw error
    }

    // The item is already saved, a failed cleanup only leaves unused files on Cloudinary
    const cleaned = await deleteImgs(removedIds)

    revalidatePath('/catalogue', 'layout')

    const response = {
      item,
      message: cleaned
        ? 'Item updated successfully'
        : 'Item updated, but some removed images could not be deleted',
      success: true
    }
    return NextResponse.json(response)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
