import type { UploadApiResponse } from 'cloudinary'

import cloudinary from '@/lib/cloudinary'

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

export default uploadImg
