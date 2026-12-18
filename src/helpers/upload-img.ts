import cloudinary from '@/lib/cloudinary'

interface Image {
  url: string
  public_id: string
}

const uploadFolder = 'items'
// Cloudinary names the JPEG format jpg
const allowedFormats = ['jpg', 'jpeg', 'png', 'webp', 'avif']

// Signs a browser upload that can only land in items/ as one of the image formats
const signUpload = () => {
  const { api_key, api_secret, cloud_name, upload_prefix } = cloudinary.config()
  if (!api_key || !api_secret || !cloud_name)
    throw new Error('Cloudinary is not configured')

  const params = {
    allowed_formats: allowedFormats.join(','),
    folder: uploadFolder,
    timestamp: Math.round(Date.now() / 1000)
  }
  const signature = cloudinary.utils.api_sign_request(params, api_secret)

  return {
    ...params,
    api_key,
    cloud_name,
    signature,
    upload_url: `${upload_prefix || 'https://api.cloudinary.com'}/v1_1/${cloud_name}/image/upload`
  }
}

const escapeRegExp = (value: string) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// Checks that an image the browser uploaded is ours: in items/, and served from our cloud as that same image
const isOwnUpload = (image: any) => {
  if (
    !image ||
    typeof image.url !== 'string' ||
    typeof image.public_id !== 'string' ||
    !/^items\/[\w-]+$/.test(image.public_id)
  )
    return false

  let url: URL
  try {
    url = new URL(image.url)
  } catch (error: any) {
    return false
  }

  const path = new RegExp(
    `^/${escapeRegExp(cloudinary.config().cloud_name as string)}/image/upload/(v\\d+/)?${escapeRegExp(image.public_id)}\\.(${allowedFormats.join('|')})$`
  )
  return (
    url.protocol === 'https:' &&
    url.host === 'res.cloudinary.com' &&
    url.search === '' &&
    url.hash === '' &&
    path.test(url.pathname)
  )
}

export { isOwnUpload, signUpload }
export type { Image }
