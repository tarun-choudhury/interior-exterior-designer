'use client'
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
import useAddItem from '@/hooks/use-add-item'
import useUploadImgs from '@/hooks/use-upload-imgs'

const emptyInputs: Fields = {
  title: '',
  price: '',
  desc: '',
  category: 'kitchen'
}

const AddItem = () => {
  const [inputs, setInputs] = useState<Fields>(emptyInputs)
  const [images, setImages] = useState<PickedImage[]>([])
  const [errors, setErrors] = useState<Errors>({})
  const { loading, addItem } = useAddItem()
  const { loading: uploadLoading, uploadImgs } = useUploadImgs()

  const updateImage = (key: string, change: Partial<PickedImage>) => {
    setImages((prev) =>
      prev.map((image) => (image.key === key ? { ...image, ...change } : image))
    )
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newErrors = validateFields(inputs)
    const imageError = validateImageCount(images.length)
    if (imageError) newErrors.images = imageError
    setErrors(newErrors)
    if (Object.keys(newErrors).length !== 0) return

    const uploaded = await uploadImgs(images, updateImage)
    if (!uploaded) return

    if (await addItem({ ...inputs, images: uploaded })) {
      images.forEach((image) => URL.revokeObjectURL(image.url))
      setInputs(emptyInputs)
      setImages([])
    }
  }

  return (
    <div className="flex flex-col gap-10 bg-60-light p-20 pb-32">
      <h1 className="text-center text-3xl text-30-light">Add a New Product</h1>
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
        <div className="flex justify-center pb-1 pt-6">
          <Button
            loading={loading || uploadLoading}
            onclick={() => {}}
            text="Add Product"
            type="submit"
            width={12}
          />
        </div>
      </form>
    </div>
  )
}

export default AddItem
