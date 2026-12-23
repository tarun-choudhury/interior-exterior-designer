import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

import { createRateLimit, getIp } from '@/helpers/rate-limit'
import isOptionalPhone from '@/utils/is-optional-phone'

const emailLimit = createRateLimit(5, 60 * 60 * 1000)
const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Resend's shared test sender, it only delivers to the Resend account's own address
const defaultFrom = 'Interior Exterior Designer <onboarding@resend.dev>'

interface EmailBody {
  from: string
  subject: string
  title: string
  image_url: string
  price: string
  desc: string
  phone?: string
  website?: string
}

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json()
    const {
      from,
      subject,
      title,
      image_url,
      price,
      desc,
      phone,
      website
    }: EmailBody = reqBody

    // Hidden honeypot field, only bots fill it in, so pretend it worked
    if (website)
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

    if (!from || !subject || !title || !image_url || !price || !desc)
      return NextResponse.json({
        message:
          'Email, subject, title, image_url, price, and description are all required',
        success: false
      })
    else if (
      typeof from !== 'string' ||
      from.length > 254 ||
      !emailFormat.test(from)
    )
      return NextResponse.json({
        message: 'Invalid email address',
        success: false
      })
    else if (!isOptionalPhone(phone))
      return NextResponse.json({
        message: 'Invalid phone number',
        success: false
      })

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

    // Only the enquiry form sends a phone field, the catalogue popup doesn't ask for one
    const phoneLine =
      typeof phone === 'string' ? `\nPhone: ${phone.trim() || 'Not given'}` : ''

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || defaultFrom,
      to,
      replyTo: from,
      subject: String(subject),
      text: `Title: ${title}\n\nPrice: ${price}\n\nDescription:\n${desc}${phoneLine}\n\nImage: ${image_url}\n\nCustomer Email: ${from}`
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
