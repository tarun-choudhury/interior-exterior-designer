import mongoose from 'mongoose'
import { NextRequest, NextResponse } from 'next/server'

import connect from '@/db/db-config'
import deleteImg from '@/helpers/delete-img'
import { verifyToken } from '@/helpers/token'
import Category from '@/models/category'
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

    const results = await Promise.all(
      items.map((item: any) => deleteImg(item.public_id))
    )
    if (results.includes('Image deletion failed'))
      throw new Error('Image deletion failed')

    await Item.deleteMany({ _id: { $in: itemIds } })
    await Category.updateMany(
      { items: { $in: itemIds } },
      { $pull: { items: { $in: itemIds } } }
    )

    const response = {
      message: 'Items deleted successfully',
      success: true
    }
    return NextResponse.json(response)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
