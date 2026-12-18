import { NextRequest, NextResponse } from 'next/server'

import { verifyToken } from '@/helpers/token'
import { signUpload } from '@/helpers/upload-img'

export async function POST(request: NextRequest) {
  try {
    if (!(await verifyToken(request.cookies.get('token')?.value)))
      return NextResponse.json(
        { message: 'Unauthorized', success: false },
        { status: 401 }
      )

    const response = {
      ...signUpload(),
      message: 'Upload signed successfully',
      success: true
    }
    return NextResponse.json(response)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
