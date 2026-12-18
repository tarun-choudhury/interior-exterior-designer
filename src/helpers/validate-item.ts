import jsonData from '@/assets/json/links.json'

interface Fields {
  title: string
  price: string
  desc: string
  category: string
}

interface Errors {
  images?: string
  title?: string
  price?: string
  desc?: string
  category?: string
}

const categories = jsonData.links.map((link) => link.href)
const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']
const maxImageSize = 10 * 1024 * 1024 // 10 MB
const maxImages = 8

// Shared by the add and edit routes and their pages, so both check the same rules
const validateFields = ({ title, price, desc, category }: Fields) => {
  const errors: Errors = {}

  // The routes pass a parsed JSON body, so a field can be any type
  if (typeof title !== 'string' || !title.trim())
    errors.title = 'Title is required'

  if (typeof price !== 'string' || !price.trim())
    errors.price = 'Price is required'
  else if (!/^\d+(\.\d{1,2})?$/.test(price.trim()) || Number(price) <= 0)
    errors.price = 'Price must be a positive number'

  if (typeof desc !== 'string' || !desc.trim())
    errors.desc = 'Description is required'

  if (!category) errors.category = 'Category is required'
  else if (!categories.includes(category))
    errors.category = 'Category is not in the list'

  return errors
}

const validateFiles = (files: (File | string)[]) => {
  for (const file of files) {
    if (typeof file === 'string' || !imageTypes.includes(file.type))
      return 'Images must be JPEG, PNG, WebP, or AVIF files'
    else if (file.size > maxImageSize)
      return 'Each image must be 10 MB or smaller'
  }
  return null
}

const validateImageCount = (count: number) => {
  if (count === 0) return 'At least one image is required'
  else if (count > maxImages) return `At most ${maxImages} images are allowed`
  return null
}

export {
  categories,
  imageTypes,
  maxImages,
  maxImageSize,
  validateFields,
  validateFiles,
  validateImageCount
}
export type { Errors, Fields }
