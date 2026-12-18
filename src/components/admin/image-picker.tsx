import Image from 'next/image'
import { ChangeEvent, DragEvent, useState } from 'react'

import XClose from '@/assets/svg/x-close'
import { imageTypes, maxImages, validateFiles } from '@/helpers/validate-item'

interface PickedImage {
  key: string
  url: string
  file?: File
  public_id?: string
  progress?: number
  uploaded?: { url: string; public_id: string }
}

interface ImagePickerProps {
  images: PickedImage[]
  setImages: (images: PickedImage[]) => void
  error: string | undefined
  setError: (error: string | undefined) => void
}

const ImagePicker = ({
  images,
  setImages,
  error,
  setError
}: ImagePickerProps) => {
  const [dragging, setDragging] = useState(false)

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return

    const files = Array.from(fileList)
    const valid = files.filter((file) => validateFiles([file]) === null)
    const accepted = valid.slice(0, maxImages - images.length)

    if (valid.length !== files.length) setError(validateFiles(files) as string)
    else if (accepted.length !== valid.length)
      setError(`At most ${maxImages} images are allowed`)
    else setError(undefined)

    setImages([
      ...images,
      ...accepted.map((file) => ({
        key: crypto.randomUUID(),
        url: URL.createObjectURL(file),
        file
      }))
    ])
  }

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const handleRemove = (key: string) => {
    const image = images.find((i) => i.key === key)
    if (image?.file) URL.revokeObjectURL(image.url)
    setImages(images.filter((i) => i.key !== key))
    setError(undefined)
  }

  const handleMove = (index: number, offset: number) => {
    const moved = [...images]
    const [image] = moved.splice(index, 1)
    moved.splice(index + offset, 0, image)
    setImages(moved)
  }

  return (
    <div className="space-y-2">
      <label
        className={`flex h-32 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-30-light p-4 text-center transition-all hover:bg-60-light ${dragging && 'bg-60'}`}
        onDragLeave={() => {
          setDragging(false)
        }}
        onDragOver={(e: DragEvent<HTMLLabelElement>) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDrop={handleDrop}
      >
        <h1 className="text-sm text-30">Drop images here or click to choose</h1>
        <h1 className="text-xs text-30-light">
          JPEG, PNG, WebP or AVIF, up to 10 MB each, at most {maxImages}. The
          first image is the cover.
        </h1>
        <input
          multiple
          accept={imageTypes.join(',')}
          className="hidden"
          type="file"
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            handleFiles(e.target.files)
            // Let the same file be picked again after removing it
            e.target.value = ''
          }}
        />
      </label>
      {error && <h1 className="text-xs text-30-dark">{error}</h1>}
      {images.length !== 0 && (
        <ul className="flex flex-wrap gap-4">
          {images.map((image, index) => (
            <li
              key={image.key}
              className="w-32 space-y-1 p-1 outline outline-1 outline-30"
            >
              <div className="relative size-[7.5rem]">
                <Image
                  fill
                  alt={`Image ${index + 1}`}
                  className="object-cover"
                  sizes="8rem"
                  src={image.url}
                  unoptimized={image.file !== undefined}
                />
                {image.file && image.progress !== undefined && (
                  <h1 className="absolute bottom-0 right-0 bg-10 px-1 text-xs text-30">
                    {image.uploaded ? 'Uploaded' : image.progress + '%'}
                  </h1>
                )}
                {index === 0 && (
                  <h1 className="absolute left-0 top-0 bg-10 px-1 text-xs text-30">
                    Cover
                  </h1>
                )}
              </div>
              <div className="flex items-center justify-between">
                <button
                  className="px-2 text-30 disabled:text-60"
                  disabled={index === 0}
                  title="Move left"
                  type="button"
                  onClick={() => {
                    handleMove(index, -1)
                  }}
                >
                  &larr;
                </button>
                <button
                  className="transition-all hover:scale-105"
                  title="Remove"
                  type="button"
                  onClick={() => {
                    handleRemove(image.key)
                  }}
                >
                  <XClose stroke="stroke-30" />
                </button>
                <button
                  className="px-2 text-30 disabled:text-60"
                  disabled={index === images.length - 1}
                  title="Move right"
                  type="button"
                  onClick={() => {
                    handleMove(index, 1)
                  }}
                >
                  &rarr;
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ImagePicker
export type { PickedImage }
