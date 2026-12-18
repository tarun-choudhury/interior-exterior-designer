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

export async function POST(request: NextRequest) {
  try {
    if (!(await verifyToken(request.cookies.get('token')?.value)))
      return NextResponse.json(
        { message: 'Unauthorized', success: false },
        { status: 401 }
      )

    const form = await request.formData()
    const files = form.getAll('images') as (File | string)[]
    const title = form.get('title') as string
    const price = form.get('price') as string
    const desc = form.get('desc') as string
    const category = form.get('category') as string

    const errors = validateFields({ title, price, desc, category })
    const imageError = validateImageCount(files.length) || validateFiles(files)
    if (imageError) errors.images = imageError

    if (Object.keys(errors).length !== 0)
      return NextResponse.json({
        errors,
        message: Object.values(errors)[0],
        success: false
      })

    await connect()

    const images = await uploadImgs(files as File[], 'items')

    try {
      const item = await Item.create({
        image_url: images[0].url,
        public_id: images[0].public_id,
        images,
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
      await deleteImgs(images.map((image) => image.public_id))
      throw error
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
