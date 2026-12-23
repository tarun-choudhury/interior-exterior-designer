import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

import enquiryEmail from '@/helpers/enquiry-email'
import { createRateLimit, getIp } from '@/helpers/rate-limit'
import readEnquiry from '@/helpers/read-enquiry'

const emailLimit = createRateLimit(5, 60 * 60 * 1000)
// Resend's shared test sender, it only delivers to the Resend account's own address
const defaultFrom = 'Interior Exterior Designer <onboarding@resend.dev>'

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json()

    // Hidden honeypot field, only bots fill it in, so pretend it worked
    if (reqBody.website)
      return NextResponse.json({
        message: 'Order placed successfully',
        success: true
      })

    const ip = getIp(request)

    if (emailLimit.limited(ip))
      return NextResponse.json(
        { message: 'Too many orders, try again later', success: false },
        { status: 429 }
      )

    const { enquiry, message } = readEnquiry(reqBody)

    if (!enquiry) return NextResponse.json({ message, success: false })

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.ORDER_EMAIL_TO || process.env.EMAIL

    if (!apiKey)
      return NextResponse.json(
        { error: 'Email is not set up: RESEND_API_KEY is missing' },
        { status: 500 }
      )
    else if (!to)
      return NextResponse.json(
        { error: 'Email is not set up: ORDER_EMAIL_TO or EMAIL is missing' },
        { status: 500 }
      )

    emailLimit.hit(ip)

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || defaultFrom,
      to,
      replyTo: enquiry.from,
      ...enquiryEmail(enquiry)
    })
    if (error) throw new Error(error.message)

    return NextResponse.json({
      message: 'Order placed successfully',
      success: true
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
