import sgMail from '@sendgrid/mail'
import { NextRequest, NextResponse } from 'next/server'

import { createRateLimit, getIp } from '@/helpers/rate-limit'

// Set up SendGrid API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY as string)

const emailLimit = createRateLimit(5, 60 * 60 * 1000)
const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface EmailBody {
  from: string
  subject: string
  title: string
  image_url: string
  price: string
  desc: string
  website?: string
}

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json()
    const { from, subject, title, image_url, price, desc, website }: EmailBody =
      reqBody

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

    emailLimit.hit(ip)

    const mailOptions = {
      from: process.env.EMAIL as string,
      to: process.env.EMAIL as string,
      replyTo: from,
      subject: String(subject),
      text: `Title: ${title}\n\nPrice: ${price}\n\nDescription:\n${desc}\n\nImage: ${image_url}\n\nCustomer Email: ${from}`
    }

    await sgMail.send(mailOptions)

    return NextResponse.json({
      message: 'Order placed successfully',
      success: true
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
