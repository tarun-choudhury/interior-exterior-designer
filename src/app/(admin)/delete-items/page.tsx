'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import toast from 'react-hot-toast'

import Button from '@/common/button'
import { DeleteCardSkeleton } from '@/common/skeleton'
import ConfirmPopup from '@/components/admin/confirm-popup'
import useDeleteItemsState from '@/global/delete-items-state'
import useDelItems from '@/hooks/use-del-items'
import useGetAllItems from '@/hooks/use-get-all-items'

const DelItem = () => {
  const { loading: getLoading } = useGetAllItems()
  const { loading: delLoading, delItems } = useDelItems()
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [popup, setPopup] = useState<boolean>(false)
  const { globalItems } = useDeleteItemsState()

  const handleSelect = (id: string) => {
    if (selectedIds.includes(id))
      setSelectedIds(selectedIds.filter((i) => i !== id))
    else setSelectedIds([...selectedIds, id])
  }

  const handleClick = () => {
    if (selectedIds.length === 0) toast.error('No items selected')
    else setPopup(true)
  }

  const handleDelete = async () => {
    if (await delItems(selectedIds)) setSelectedIds([])
    setPopup(false)
  }

  return (
    <div className="flex flex-col gap-10 bg-60-light p-20 pb-32">
      <h1 className="ml-10 w-fit text-center text-3xl text-30-light">
        Edit or Delete Items
      </h1>
      <ul className="flex flex-wrap gap-10">
        {globalItems.map((item: any) => (
          <li
            key={item._id}
            className={`cursor-pointer p-4 outline outline-1 outline-30 transition-all hover:-translate-y-1 hover:shadow-lg ${selectedIds.includes(item._id) && 'bg-10'}`}
            onClick={() => {
              handleSelect(item._id)
            }}
          >
            <div className="flex items-center justify-between">
              <input
                readOnly
                checked={selectedIds.includes(item._id)}
                type="checkbox"
              />
              <Link
                className="text-sm text-30 underline underline-offset-4"
                href={`/edit-item/${item._id}`}
                onClick={(e) => {
                  e.stopPropagation()
                }}
              >
                Edit
              </Link>
            </div>
            <div className="space-y-1">
              <h1>{item.title}</h1>
              <h1>{item.price}</h1>
              <h1 className="text-sm text-30">{item.category}</h1>
            </div>
            <div className="relative size-60">
              <Image
                fill
                alt={item.title}
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 33vw, (max-width: 1536px) 25vw, 20vw"
                src={item.image_url}
              />
              {item.images?.length > 1 && (
                <h1 className="absolute bottom-0 right-0 bg-10 px-1 text-xs text-30">
                  {item.images.length} images
                </h1>
              )}
            </div>
          </li>
        ))}
      </ul>
      {selectedIds.length !== 0 && (
        <div className="fixed right-0 top-0 z-10 flex h-16 w-full items-center justify-end gap-10 bg-60-light px-10 shadow-sm">
          <Button
            loading={delLoading}
            onclick={handleClick}
            text="Delete Items"
            type="button"
            width={12}
          />
          <Button
            loading={delLoading}
            onclick={() => {
              setSelectedIds([])
            }}
            text="Cancel"
            type="button"
            width={12}
          />
        </div>
      )}
      <ConfirmPopup
        handleConfirm={handleDelete}
        loading={delLoading}
        popup={popup}
        setPopup={setPopup}
        text={`Delete ${selectedIds.length} ${selectedIds.length === 1 ? 'item' : 'items'}?`}
      />
      {getLoading ? <DeleteCardSkeleton /> : null}
    </div>
  )
}

export default DelItem
