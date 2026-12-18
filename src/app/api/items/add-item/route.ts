import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

import connect from '@/db/db-config'
import { deleteImgs } from '@/helpers/delete-img'
import { verifyToken } from '@/helpers/token'
import { type Image, isOwnUpload } from '@/helpers/upload-img'
import { validateFields, validateImageCount } from '@/helpers/validate-item'
import Item from '@/models/item'

export async function POST(request: NextRequest) {
  try {
    if (!(await verifyToken(request.cookies.get('token')?.value)))
      return NextResponse.json(
        { message: 'Unauthorized', success: false },
        { status: 401 }
      )

    const reqBody = await request.json()
    const { title, desc, category, images } = reqBody
    const price = String(reqBody.price ?? '')

    const errors = validateFields({ title, price, desc, category })
    const imageError =
      (!Array.isArray(images) && 'Images are required') ||
      validateImageCount(images.length) ||
      (!images.every(isOwnUpload) && 'Images must be uploads to our account')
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

    if (
      await Item.exists({
        $or: [
          { public_id: { $in: publicIds } },
          { 'images.public_id': { $in: publicIds } }
        ]
      })
    )
      return NextResponse.json({
        message: 'An image already belongs to another item',
        success: false
      })

    const cleanImages = images.map((image: Image) => ({
      url: image.url,
      public_id: image.public_id
    }))

    try {
      const item = await Item.create({
        image_url: cleanImages[0].url,
        public_id: cleanImages[0].public_id,
        images: cleanImages,
        title: title.trim(),
        price: Number(price),
        desc: desc.trim(),
        category
      })

      revalidatePath('/catalogue', 'layout')

      const response = {
        item,
        message: 'Item added successfully',
        success: true
      }
      return NextResponse.json(response)
    } catch (error: any) {
      // Don't leave orphaned uploads behind when the item can't be saved
      await deleteImgs(publicIds)
      throw error
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
