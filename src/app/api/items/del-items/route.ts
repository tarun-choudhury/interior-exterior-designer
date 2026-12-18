import mongoose from 'mongoose'
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

import connect from '@/db/db-config'
import { deleteImgs } from '@/helpers/delete-img'
import { verifyToken } from '@/helpers/token'
import Item from '@/models/item'

export async function POST(request: NextRequest) {
  try {
    if (!(await verifyToken(request.cookies.get('token')?.value)))
      return NextResponse.json(
        { message: 'Unauthorized', success: false },
        { status: 401 }
      )

    const { itemIds } = await request.json()

    if (!Array.isArray(itemIds) || itemIds.length === 0) {
      const response = {
        message: 'No items selected',
        success: false
      }
      return NextResponse.json(response)
    } else if (!itemIds.every((id: any) => mongoose.isValidObjectId(id)))
      return NextResponse.json({
        message: 'Invalid item ids',
        success: false
      })

    await connect()

    // Take the image ids from the database rather than trusting the client
    const items = await Item.find({ _id: { $in: itemIds } })
    const publicIds = new Set<string>()
    items.forEach((item: any) => {
      publicIds.add(item.public_id)
      item.images.forEach((image: any) => publicIds.add(image.public_id))
    })

    if (!(await deleteImgs([...publicIds])))
      throw new Error('Image deletion failed')

    await Item.deleteMany({ _id: { $in: itemIds } })

    revalidatePath('/catalogue', 'layout')

    const response = {
      message: 'Items deleted successfully',
      success: true
    }
    return NextResponse.json(response)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
