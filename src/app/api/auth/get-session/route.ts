import { NextRequest, NextResponse } from 'next/server'

import { verifyToken } from '@/helpers/token'

export const revalidate = 0
export async function GET(request: NextRequest) {
  try {
    const loggedIn = await verifyToken(request.cookies.get('token')?.value)

    const response = {
      loggedIn,
      message: 'Session checked successfully',
      success: true
    }
    return NextResponse.json(response)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
