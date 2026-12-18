import type { UploadApiResponse } from 'cloudinary'

import cloudinary from '@/lib/cloudinary'

import { deleteImgs } from './delete-img'

interface Input {
  file: File
  folder: string
}

const uploadImg = async ({ file, folder }: Input) => {
  const buffer = await file.arrayBuffer()
  const bytes = Buffer.from(buffer)

  const response = await new Promise<UploadApiResponse>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          resource_type: 'image',
          folder
        },
        (error, result) => {
          if (error || !result) return reject(new Error('Image upload failed'))
          return resolve(result)
        }
      )
      .end(bytes)
  })
  return response
}

// Uploads in order, and removes the ones already uploaded if any upload fails
const uploadImgs = async (files: File[], folder: string) => {
  const images: { url: string; public_id: string }[] = []
  try {
    for (const file of files) {
      const data = await uploadImg({ file, folder })
      images.push({ url: data.secure_url, public_id: data.public_id })
    }
  } catch (error: any) {
    await deleteImgs(images.map((image) => image.public_id))
    throw error
  }
  return images
}

export { uploadImg, uploadImgs }
