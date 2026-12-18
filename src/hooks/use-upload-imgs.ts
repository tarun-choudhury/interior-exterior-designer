import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

import type { PickedImage } from '@/components/admin/image-picker'

interface Uploaded {
  url: string
  public_id: string
}

// Uploads the picked files straight to Cloudinary, so item requests stay small JSON
const useUploadImgs = () => {
  const [loading, setLoading] = useState(false)

  const uploadImgs = async (
    images: PickedImage[],
    updateImage: (key: string, change: Partial<PickedImage>) => void
  ) => {
    const uploaded = new Map<string, Uploaded>()
    const pending = images.filter((image) => image.file && !image.uploaded)
    setLoading(true)
    try {
      if (pending.length !== 0) {
        const response = await axios.post('/api/items/sign-upload')
        if (response.data.error) throw new Error(response.data.error)
        if (response.data.success !== true)
          throw new Error(response.data.message)
        const { upload_url, ...params } = response.data
        for (const image of pending) {
          const formData = new FormData()
          formData.append('file', image.file as Blob)
          formData.append('api_key', params.api_key)
          formData.append('allowed_formats', params.allowed_formats)
          formData.append('folder', params.folder)
          formData.append('signature', params.signature)
          formData.append('timestamp', String(params.timestamp))
          const result = await axios.post(upload_url, formData, {
            onUploadProgress: (e) => {
              updateImage(image.key, {
                progress: Math.round((e.loaded * 100) / (e.total || e.loaded))
              })
            }
          })
          const done = {
            url: result.data.secure_url,
            public_id: result.data.public_id
          }
          uploaded.set(image.key, done)
          // Kept on the picked image, so a retry after a failed save skips it
          updateImage(image.key, { uploaded: done })
        }
      }
      return images.map(
        (image) =>
          image.uploaded ||
          uploaded.get(image.key) || {
            url: image.url,
            public_id: image.public_id as string
          }
      )
    } catch (error: any) {
      toast.error(
        `Image upload failed: ${error.response?.data?.error?.message || error.message}`
      )
      return null
    } finally {
      setLoading(false)
    }
  }
  return { loading, uploadImgs }
}

export default useUploadImgs
