'use client'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'

import Button from '@/common/button'
import ImagePicker, { type PickedImage } from '@/components/admin/image-picker'
import ItemFields from '@/components/admin/item-fields'
import {
  type Errors,
  type Fields,
  validateFields,
  validateImageCount
} from '@/helpers/validate-item'
import useEditItem from '@/hooks/use-edit-item'

interface EditItemFormProps {
  item: {
    _id: string
    title: string
    price: string
    desc: string
    category: string
    images: { url: string; public_id: string }[]
  }
}

const EditItemForm = ({ item }: EditItemFormProps) => {
  const router = useRouter()
  const [inputs, setInputs] = useState<Fields>({
    title: item.title,
    price: item.price,
    desc: item.desc,
    category: item.category
  })
  const [images, setImages] = useState<PickedImage[]>(
    item.images.map((image) => ({ key: image.public_id, ...image }))
  )
  const [errors, setErrors] = useState<Errors>({})
  const { loading, editItem } = useEditItem()

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newErrors = validateFields(inputs)
    const imageError = validateImageCount(images.length)
    if (imageError) newErrors.images = imageError
    setErrors(newErrors)
    if (Object.keys(newErrors).length !== 0) return

    // Existing images are sent by public_id, new ones as new:<n> in upload order
    const formData = new FormData()
    const order: string[] = []
    images.forEach((image) => {
      if (image.file) {
        order.push(`new:${formData.getAll('images').length}`)
        formData.append('images', image.file)
      } else order.push(image.public_id as string)
    })
    formData.append('order', JSON.stringify(order))
    formData.append('title', inputs.title)
    formData.append('price', inputs.price)
    formData.append('desc', inputs.desc)
    formData.append('category', inputs.category)

    if (await editItem(item._id, formData)) {
      images.forEach((image) => image.file && URL.revokeObjectURL(image.url))
      router.push('/delete-items')
    }
  }

  return (
    <div className="flex flex-col gap-10 bg-60-light p-20 pb-32">
      <h1 className="text-center text-3xl text-30-light">Edit Product</h1>
      <form
        noValidate
        className="mx-auto w-full max-w-3xl space-y-4 bg-white p-10 shadow-lg outline outline-1 outline-30"
        onSubmit={handleSubmit}
      >
        <div className="space-y-1">
          <label className="text-sm text-30-light">Product Images</label>
          <ImagePicker
            error={errors.images}
            images={images}
            setError={(error) => {
              setErrors({ ...errors, images: error })
            }}
            setImages={setImages}
          />
        </div>
        <ItemFields
          errors={errors}
          inputs={inputs}
          setErrors={setErrors}
          setInputs={setInputs}
        />
        <div className="flex justify-center gap-4 pb-1 pt-6">
          <Button
            loading={loading}
            onclick={() => {}}
            text="Save Changes"
            type="submit"
            width={12}
          />
          <Button
            loading={false}
            onclick={() => {
              router.push('/delete-items')
            }}
            text="Cancel"
            type="button"
            width={12}
          />
        </div>
      </form>
    </div>
  )
}

export default EditItemForm
