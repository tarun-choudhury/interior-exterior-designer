import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

import { verifyToken } from '@/helpers/token'

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname

  const isProtectedPath =
    path === '/create-items' ||
    path === '/delete-items' ||
    path.startsWith('/edit-item/')
  const isAdminApi = path.startsWith('/api/items/') && request.method !== 'GET'

  const token = request.cookies.get('token')?.value
  const loggedIn = await verifyToken(token)

  if (isAdminApi && !loggedIn)
    return NextResponse.json(
      { message: 'Unauthorized', success: false },
      { status: 401 }
    )

  if (isProtectedPath && !loggedIn) {
    const response = NextResponse.redirect(new URL('/', request.nextUrl))
    // Clear a forged or expired token
    if (token) response.cookies.delete('token')
    return response
  }

  if (path === '/login' && loggedIn)
    return NextResponse.redirect(new URL('/create-items', request.nextUrl))
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/login',
    '/create-items',
    '/delete-items',
    '/edit-item/:path*',
    '/api/items/:path*'
  ]
}
