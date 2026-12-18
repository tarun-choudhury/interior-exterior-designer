import { default as data } from '@/assets/json/about-us.json'

const defaultMessage =
  'Hi, I found Interior Exterior Designer on your website and would like to talk about a project.'

const whatsappLink = (message: string = defaultMessage) => {
  return `https://wa.me/${data.contact.whatsapp}?text=${encodeURIComponent(message)}`
}

export default whatsappLink
