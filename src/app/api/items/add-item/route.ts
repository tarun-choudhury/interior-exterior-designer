import { NextRequest, NextResponse } from 'next/server'

import connect from '@/db/db-config'
import { verifyToken } from '@/helpers/token'
import uploadImg from '@/helpers/upload-img'
import Category from '@/models/category'
import Item from '@/models/item'

const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']
const maxImageSize = 10 * 1024 * 1024 // 10 MB

export async function POST(request: NextRequest) {
  try {
    if (!(await verifyToken(request.cookies.get('token')?.value)))
      return NextResponse.json(
        { message: 'Unauthorized', success: false },
        { status: 401 }
      )

    const form = await request.formData()
    const image = form.get('image') as File
    const title = form.get('title') as string
    const price = form.get('price') as unknown as number
    const desc = form.get('desc') as string
    const category = form.get('category') as string

    if (!image || !title || !price || !desc || !category)
      return NextResponse.json({
        message:
          'Image, name, price, description, and category are all required',
        success: false
      })
    else if (typeof image === 'string' || !imageTypes.includes(image.type))
      return NextResponse.json({
        message: 'Image must be a JPEG, PNG, WebP, or AVIF file',
        success: false
      })
    else if (image.size > maxImageSize)
      return NextResponse.json({
        message: 'Image must be 10 MB or smaller',
        success: false
      })

    await connect()

    const data = await uploadImg({ file: image, folder: 'items' })

    let categoryCluster = await Category.findOne({ name: category })

    if (!categoryCluster) {
      categoryCluster = await Category.create({ name: category })
      await categoryCluster.save()
    }

    const item = new Item({
      image_url: data.secure_url,
      public_id: data.public_id,
      title,
      price,
      desc,
      category
    })
    if (item) {
      categoryCluster.items.push(item._id)
      await item.save()
      await categoryCluster.save()

      const response = NextResponse.json({
        item,
        message: 'Item added successfully',
        success: true
      })

      return response
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
