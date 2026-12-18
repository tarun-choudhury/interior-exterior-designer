// import Item from "@/models/item";
import { createHash, timingSafeEqual } from 'crypto'

import { NextRequest, NextResponse } from 'next/server'

import { createRateLimit, getIp } from '@/helpers/rate-limit'
import { signToken, tokenMaxAge } from '@/helpers/token'

const loginLimit = createRateLimit(5, 15 * 60 * 1000)

// Hash both sides so the comparison takes the same time whatever the length
const safeEqual = (a: string, b: string) => {
  const hashA = createHash('sha256').update(a).digest()
  const hashB = createHash('sha256').update(b).digest()
  return timingSafeEqual(hashA, hashB)
}

export async function POST(request: NextRequest) {
  try {
    const ip = getIp(request)

    if (loginLimit.limited(ip))
      return NextResponse.json(
        {
          message: 'Too many login attempts, try again later',
          success: false
        },
        { status: 429 }
      )

    const reqBody = await request.json()
    const { email, password } = reqBody

    if (
      !email ||
      !password ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    )
      return NextResponse.json({
        message: 'Email and password are required',
        success: false
      })

    const emailMatch = safeEqual(email, process.env.EMAIL!)
    const passwordMatch = safeEqual(password, process.env.PASSWORD!)

    if (!emailMatch || !passwordMatch) {
      loginLimit.hit(ip)
      return NextResponse.json({
        message: 'Invalid credentials',
        success: false
      })
    }

    loginLimit.reset(ip)

    //create token
    const token = await signToken(process.env.EMAIL!)

    const response = NextResponse.json({
      message: 'Login successful',
      success: true
    })
    response.cookies.set('token', token, {
      httpOnly: true,
      maxAge: tokenMaxAge,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    })
    return response
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
