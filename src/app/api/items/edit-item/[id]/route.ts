import mongoose from 'mongoose'
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

import connect from '@/db/db-config'
import { deleteImgs } from '@/helpers/delete-img'
import { verifyToken } from '@/helpers/token'
import { type Image, isOwnUpload } from '@/helpers/upload-img'
import { validateFields, validateImageCount } from '@/helpers/validate-item'
import Item from '@/models/item'

interface RouteProps {
  params: Promise<{
    id: string
  }>
}

// images lists the final images in order: the item's own ones plus new browser uploads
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

    const reqBody = await request.json()
    const { title, desc, category, images } = reqBody
    const price = String(reqBody.price ?? '')

    const errors = validateFields({ title, price, desc, category })
    const imageError =
      (!Array.isArray(images) && 'Images are required') ||
      validateImageCount(images.length) ||
      (!images.every((image: any) => typeof image?.public_id === 'string') &&
        'Invalid images')
    if (imageError) errors.images = imageError

    if (Object.keys(errors).length !== 0)
      return NextResponse.json({
        errors,
        message: Object.values(errors)[0],
        success: false
      })

    const publicIds: string[] = images.map((image: Image) => image.public_id)

    if (new Set(publicIds).size !== publicIds.length)
      return NextResponse.json({
        message: 'Each image can only be used once',
        success: false
      })

    await connect()

    const item = await Item.findById(id)

    if (!item)
      return NextResponse.json({ message: 'Item not found', success: false })

    // Items saved before the images field only have image_url and public_id
    const current: Image[] =
      item.images.length !== 0
        ? item.images.map((image: any) => ({
            url: image.url,
            public_id: image.public_id
          }))
        : [{ url: item.image_url, public_id: item.public_id }]
    const currentIds = current.map((image) => image.public_id)

    const added = images.filter(
      (image: Image) => !currentIds.includes(image.public_id)
    )
    const addedIds: string[] = added.map((image: Image) => image.public_id)

    if (!added.every(isOwnUpload))
      return NextResponse.json({
        message: 'Images must be uploads to our account',
        success: false
      })
    else if (
      addedIds.length !== 0 &&
      (await Item.exists({
        $or: [
          { public_id: { $in: addedIds } },
          { 'images.public_id': { $in: addedIds } }
        ]
      }))
    )
      return NextResponse.json({
        message: 'An image already belongs to another item',
        success: false
      })

    // Kept images come from the database, so their urls can't be swapped
    const finalImages = images.map(
      (image: Image) =>
        current.find((c) => c.public_id === image.public_id) || {
          url: image.url,
          public_id: image.public_id
        }
    )
    const removedIds = currentIds.filter(
      (publicId) => !publicIds.includes(publicId)
    )

    try {
      item.set({
        image_url: finalImages[0].url,
        public_id: finalImages[0].public_id,
        images: finalImages,
        title: title.trim(),
        price: Number(price),
        desc: desc.trim(),
        category
      })
      await item.save()
    } catch (error: any) {
      await deleteImgs(addedIds)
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
