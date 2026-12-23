import formatPrice from '@/utils/format-price'
import isEmail from '@/utils/is-email'
import isOptionalPhone from '@/utils/is-optional-phone'

import { siteUrl } from './site'

interface ContactEnquiry {
  kind: 'contact'
  from: string
  name: string
  message: string
  phone: string
  page: string
}

interface ItemEnquiry {
  kind: 'item'
  from: string
  title: string
  price: string
  desc: string
  image_url: string
  page: string
}

type Enquiry = ContactEnquiry | ItemEnquiry

const fields = [
  { key: 'name', label: 'Name', max: 100 },
  { key: 'message', label: 'Message', max: 5000 },
  { key: 'phone', label: 'Phone number', max: 40 },
  { key: 'title', label: 'Title', max: 300 },
  { key: 'desc', label: 'Description', max: 10000 },
  { key: 'image_url', label: 'Photo address', max: 1000 },
  { key: 'page', label: 'Page address', max: 1000 }
]

// Drops control characters and the ones that flip the text direction, half emojis would break the links
const clean = (value: any) => {
  return String(value ?? '')
    .toWellFormed()
    .replace(/\r\n?/g, '\n')
    .replace(/(?!\n)[\p{Cc}\p{Bidi_Control}]/gu, '')
    .trim()
}

const cleanLine = (value: any) => {
  return clean(value).replace(/\s+/g, ' ')
}

// Only pages on our own site are linked, given as a path or a full address
const ownPage = (value: any) => {
  try {
    const url = new URL(clean(value), siteUrl)
    const own = url.protocol === 'https:' && url.host === new URL(siteUrl).host
    return own && value && !url.username && !url.password ? url.href : ''
  } catch (error: any) {
    return ''
  }
}

// Only uploads in our own Cloudinary account are shown, the host is shared with everyone else's
const ownPhoto = (value: any) => {
  const cloud = process.env.CLOUDINARY_URL?.match(/@([\w-]+)/)?.[1]
  const photo = clean(value)
  const [, path] = photo.split(
    `https://res.cloudinary.com/${cloud}/image/upload/`
  )
  return cloud && /^(?:v\d+\/)?items\/[\w-]+\.\w+$/.test(path) ? photo : ''
}

// Pages opened before the fields changed still send everything as title, price, desc and image_url
const readOldFields = (reqBody: any) => {
  const { title, price, desc, image_url, phone } = reqBody
  if (typeof desc !== 'string') return reqBody

  if (price === 'Not given' && /\/contact-us$/.test(image_url)) {
    const [, message, name, oldPhone = ''] =
      desc.match(/^([\s\S]*)\n\nName: (.*)(?:\nPhone: (.*))?$/) || []
    // Keep the whole text when it doesn't match, or when its phone number is no use as a link
    const matched =
      message && isOptionalPhone(oldPhone.replace('Not given', ''))
    return {
      from: reqBody.from,
      name: name || String(title).replace(/^Enquiry from /, ''),
      message: matched ? message : desc,
      phone: phone ?? (matched ? oldPhone.replace('Not given', '') : ''),
      page: image_url
    }
  }

  const [, itemDesc, page] = desc.match(/^([\s\S]*)\n\nPage: (\S+)$/) || []
  return page ? { ...reqBody, desc: itemDesc, page } : reqBody
}

// Everything here comes from the visitor, it is checked and cleaned here and escaped in enquiry-email.ts
const readEnquiry = (reqBody: any): { enquiry?: Enquiry; message?: string } => {
  const data = readOldFields(reqBody)
  const { from, name, message, phone, title, price, desc, image_url, page } =
    data
  const contact = name !== undefined || message !== undefined

  for (const { key, label, max } of fields) {
    const value = data[key] ?? ''
    if (typeof value !== 'string') return { message: `${label} must be text` }
    else if (value.length > max)
      return { message: `${label} must be ${max} characters or shorter` }
  }

  if (contact && (!cleanLine(name) || !from || !clean(message)))
    return { message: 'Name, email and message are all required' }
  else if (!contact && (!from || !cleanLine(title)))
    return { message: 'Email and title are both required' }
  else if (!isEmail(from)) return { message: 'Invalid email address' }
  else if (!isOptionalPhone(phone)) return { message: 'Invalid phone number' }

  if (contact)
    return {
      enquiry: {
        kind: 'contact',
        from: from.trim(),
        name: cleanLine(name),
        message: clean(message),
        phone: cleanLine(phone),
        page: ownPage(page)
      }
    }

  return {
    enquiry: {
      kind: 'item',
      from: from.trim(),
      title: cleanLine(title),
      // Old pages send the price already formatted
      price:
        typeof price === 'string' && isNaN(Number(price))
          ? cleanLine(price).slice(0, 50)
          : formatPrice(typeof price === 'object' ? null : price),
      // The card used to send the title when an item had no description
      desc: clean(desc) === clean(title) ? '' : clean(desc),
      image_url: ownPhoto(image_url),
      page: ownPage(page)
    }
  }
}

export type { Enquiry }
export default readEnquiry
