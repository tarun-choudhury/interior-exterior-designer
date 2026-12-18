import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

import useDeleteItemsState from '@/global/delete-items-state'

const useAddItem = () => {
  const [loading, setLoading] = useState(false)
  const { globalItems, setGlobalItems } = useDeleteItemsState()

  const addItem = async (data: FormData) => {
    setLoading(true)
    try {
      const response = await axios.post('/api/items/add-item', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      if (response.data.error) throw new Error(response.data.error)
      if (response.data.success !== true) throw new Error(response.data.message)
      toast.success('Item added successfully')
      setGlobalItems([...globalItems, response.data.item])
      return true
    } catch (error: any) {
      toast.error(`Item add failed: ${error.message}`)
      return false
    } finally {
      setLoading(false)
    }
  }
  return { loading, addItem }
}

export default useAddItem
