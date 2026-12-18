import { NextRequest, NextResponse } from 'next/server'

import connect from '@/db/db-config'
import Item from '@/models/item'

interface RouteProps {
  params: Promise<{
    id: string
  }>
}

export async function GET(request: NextRequest, { params }: RouteProps) {
  try {
    const { id } = await params

    await connect()

    const items = await Item.find({ category: id })

    const response = {
      message: 'Items retrieved successfully',
      success: true,
      items: items
    }

    return NextResponse.json(response)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
