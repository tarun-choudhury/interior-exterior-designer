import cloudinary from '@/lib/cloudinary'

const deleteImg = async (public_id: string) => {
  try {
    const result = await cloudinary.uploader.destroy(public_id)
    return result
  } catch (error: any) {
    return 'Image deletion failed'
  }
}

// Returns false if any image couldn't be deleted, an already missing image counts as deleted
const deleteImgs = async (publicIds: string[]) => {
  const results = await Promise.all(publicIds.map((id) => deleteImg(id)))
  return !results.includes('Image deletion failed')
}

export { deleteImg, deleteImgs }
