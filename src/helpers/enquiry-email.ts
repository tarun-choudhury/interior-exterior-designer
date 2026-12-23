import type { Enquiry } from './read-enquiry'
import { siteName } from './site'

// Mail apps ignore Tailwind and most stylesheets, so the palette from tailwind.config.ts is written inline
const ivory = '#FAF7F2'
const stone = '#E8E1D7'
const claret = '#8A3A3E'
const walnut = '#2A211C'
const taupe = '#6B5E55'
const sand = '#F1E6D4'
// Most mail apps fall back to Georgia, which is far heavier than Cormorant when it's bold
const serif = `font-family:'Cormorant Garamond',Georgia,serif;font-weight:400`
const sans = `font-family:Inter,Arial,sans-serif`

const escapeHtml = (value: string) => {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const escapeLines = (value: string) => {
  return escapeHtml(value).replace(/\n/g, '<br />')
}

const mailLink = (from: string, subject: string) => {
  const address = encodeURIComponent(from).replace('%40', '@')
  return `mailto:${address}?subject=${encodeURIComponent(subject)}`
}

const phoneLink = (phone: string) => {
  const number = phone.replace(/[^\d+]/g, '')
  // 91 in front only dials as a country code after a plus
  return `tel:${/^91\d{10}$/.test(number) ? '+' : ''}${number}`
}

// Outlook can't show webp or avif, so ask Cloudinary for a jpg at twice the shown width
const emailPhoto = (image_url: string) => {
  return image_url.replace(
    '/image/upload/',
    '/image/upload/c_fill,ar_4:3,w_1072,f_jpg,q_auto/'
  )
}

const row = (label: string, value: string, href?: string) => {
  const text = href
    ? `<a href="${escapeHtml(href)}" style="color:${claret};text-decoration:underline">${escapeHtml(value)}</a>`
    : escapeHtml(value)
  return `
<tr>
<td class="sans" width="72" valign="top" style="width:72px;padding:12px 12px 12px 0;border-top:1px solid ${stone};${sans};font-size:14px;line-height:24px;color:${taupe}">${label}</td>
<td class="sans" valign="top" style="padding:12px 0;border-top:1px solid ${stone};${sans};font-size:16px;line-height:24px;color:${walnut};word-break:break-word;overflow-wrap:anywhere">${text}</td>
</tr>`
}

// Outlook ignores padding on links, so there the cell carries it
const button = (text: string, href: string, main: boolean) => {
  const back = main ? claret : '#FFFFFF'
  return `
<table class="button" role="presentation" align="left" cellpadding="0" cellspacing="0" border="0">
<tr>
<td class="button-cell" style="padding:0 12px 12px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" bgcolor="${back}" style="background-color:${back};border:1px solid ${main ? claret : walnut};mso-padding-alt:14px 28px">
<a class="sans" href="${escapeHtml(href)}" style="display:block;padding:14px 28px;${sans};font-size:16px;line-height:20px;font-weight:600;color:${main ? '#FFFFFF' : walnut};text-decoration:none">${text}</a>
</td>
</tr>
</table>
</td>
</tr>
</table>`
}

interface Layout {
  heading: string
  preview: string
  content: string
  rows: string
  buttons: string
  source: string
  page: string
}

const layout = ({
  heading,
  preview,
  content,
  rows,
  buttons,
  source,
  page
}: Layout) => {
  const link =
    page &&
    `: <a href="${escapeHtml(page)}" style="color:${claret};text-decoration:underline">${escapeHtml(page.replace(/^https:\/\/|#.*$/g, ''))}</a>`

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="format-detection" content="telephone=no,date=no,address=no,email=no,url=no" />
<meta name="color-scheme" content="light" />
<meta name="supported-color-schemes" content="light" />
<title>${escapeHtml(heading)}</title>
<!--[if mso]><style>.serif{font-family:Georgia,serif !important}.sans{font-family:Arial,sans-serif !important}</style><![endif]-->
<style>
:root{color-scheme:light;supported-color-schemes:light}
@media (max-width:480px){
.page{padding:0 !important}
.pad{padding-left:20px !important;padding-right:20px !important}
.brand{padding-top:22px !important;padding-bottom:26px !important;font-size:36px !important;line-height:35px !important}
.button{width:100% !important}
.button-cell{padding-right:0 !important}
}
</style>
</head>
<body style="margin:0;padding:0;background-color:${ivory};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:${ivory}">${escapeHtml(preview)}${'&#847;&zwnj;&nbsp;'.repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${ivory}" style="background-color:${ivory}">
<tr>
<td class="page" align="center" style="padding:24px 12px">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="max-width:600px;background-color:#FFFFFF;border:1px solid ${stone};text-align:left">
<tr>
<td class="pad brand serif" bgcolor="${claret}" style="padding:28px 32px 32px;background-color:${claret};${serif};font-size:44px;line-height:42px;color:${ivory}">${escapeHtml(siteName).replace(/ /g, '<br />')}</td>
</tr>
<tr>
<td class="pad" style="padding:32px 32px 0">
<h1 class="serif" style="margin:0 0 20px;${serif};font-size:30px;line-height:36px;color:${walnut};word-break:break-word;overflow-wrap:anywhere">${escapeHtml(heading)}</h1>
${content}
</td>
</tr>
<tr>
<td class="pad" style="padding:20px 32px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}
</table>
</td>
</tr>
<tr>
<td class="pad" style="padding:16px 32px 20px">${buttons}
</td>
</tr>
<tr>
<td class="pad sans" bgcolor="${ivory}" style="padding:20px 32px;border-top:1px solid ${stone};background-color:${ivory};${sans};font-size:13px;line-height:20px;color:${taupe};word-break:break-word;overflow-wrap:anywhere">${source}${link}</td>
</tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td>
</tr>
</table>
</body>
</html>`
}

const previewText = (value: string) => {
  return [...value.replace(/\s+/g, ' ')].slice(0, 140).join('')
}

const footerText = (source: string, page: string) => {
  return page ? `${source}: ${page}` : source
}

// The email the owner gets, a contact enquiry leads with the message and a catalogue one with the item
const enquiryEmail = (enquiry: Enquiry) => {
  if (enquiry.kind === 'contact') {
    const { from, name, message, phone, page } = enquiry
    const heading = `${name} sent an enquiry`
    const source = 'Sent from the contact form on your website'

    return {
      subject: `New enquiry from the website: ${name}`,
      html: layout({
        heading,
        preview: previewText(message),
        content: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td class="sans" bgcolor="${sand}" style="padding:20px;background-color:${sand};${sans};font-size:18px;line-height:28px;color:${walnut};word-break:break-word;overflow-wrap:anywhere">${escapeLines(message)}</td>
</tr>
</table>`,
        rows:
          row('Name', name) +
          row('Email', from, mailLink(from, `Your enquiry to ${siteName}`)) +
          (phone
            ? row('Phone', phone, phoneLink(phone))
            : row('Phone', 'Not given')),
        buttons:
          button(
            'Reply by email',
            mailLink(from, `Your enquiry to ${siteName}`),
            true
          ) + (phone && button('Call', phoneLink(phone), false)),
        source,
        page
      }),
      text: [
        heading,
        message,
        `Name: ${name}\nEmail: ${from}\nPhone: ${phone || 'Not given'}`,
        footerText(source, page)
      ].join('\n\n')
    }
  }

  const { from, title, price, desc, image_url, page } = enquiry
  const heading = 'A customer asked about this design'
  const source = 'Sent from the catalogue on your website'
  const reply = mailLink(from, `Your enquiry about ${title}`)

  return {
    subject: `New enquiry from the website: ${title}`,
    html: layout({
      heading,
      preview: previewText(`${title}, ${price}. From ${from}`),
      content: `${
        image_url &&
        `<img src="${escapeHtml(emailPhoto(image_url))}" width="536" alt="${escapeHtml(title)}" style="display:block;width:100%;max-width:536px;height:auto;margin:0 0 20px;border:0;background-color:${stone};${sans};font-size:16px;line-height:24px;color:${walnut}" />\n`
      }<h2 class="serif" style="margin:0 0 12px;${serif};font-size:26px;line-height:32px;color:${walnut};word-break:break-word;overflow-wrap:anywhere">${escapeHtml(title)}</h2>
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr>
<td class="sans" bgcolor="${sand}" style="padding:8px 14px;background-color:${sand};${sans};font-size:18px;line-height:24px;font-weight:600;color:${walnut}">${escapeHtml(price)}</td>
</tr>
</table>${
        desc &&
        `
<p class="sans" style="margin:16px 0 0;${sans};font-size:16px;line-height:26px;color:${taupe};word-break:break-word;overflow-wrap:anywhere">${escapeLines(desc)}</p>`
      }`,
      rows: row('Email', from, reply),
      buttons: button('Reply by email', reply, true),
      source,
      page
    }),
    text: [
      heading,
      `${title}\n${price}`,
      desc,
      image_url && `Photo: ${image_url}`,
      `Email: ${from}`,
      footerText(source, page)
    ]
      .filter(Boolean)
      .join('\n\n')
  }
}

export default enquiryEmail
