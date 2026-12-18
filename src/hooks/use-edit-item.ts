import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

import useDeleteItemsState from '@/global/delete-items-state'

const useEditItem = () => {
  const [loading, setLoading] = useState(false)
  const { globalItems, setGlobalItems } = useDeleteItemsState()

  const editItem = async (id: string, data: FormData) => {
    setLoading(true)
    try {
      const response = await axios.post(`/api/items/edit-item/${id}`, data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      if (response.data.error) throw new Error(response.data.error)
      if (response.data.success !== true) throw new Error(response.data.message)
      toast.success(response.data.message)
      setGlobalItems(
        globalItems.map((item: any) =>
          item._id === id ? response.data.item : item
        )
      )
      return true
    } catch (error: any) {
      toast.error(`Item update failed: ${error.message}`)
      return false
    } finally {
      setLoading(false)
    }
  }
  return { loading, editItem }
}

export default useEditItem
