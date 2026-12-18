import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

import useDeleteItemsState from '@/global/delete-items-state'

const useDelItems = () => {
  const [loading, setLoading] = useState(false)
  const { globalItems, setGlobalItems } = useDeleteItemsState()

  const delItems = async (itemIds: string[]) => {
    setLoading(true)
    try {
      const response = await axios.post('/api/items/del-items', { itemIds })
      if (response.data.error) throw new Error(response.data.error)
      if (response.data.success !== true) throw new Error(response.data.message)
      toast.success('Items deleted successfully')
      setGlobalItems(
        globalItems.filter((item: any) => !itemIds.includes(item._id))
      )
      return true
    } catch (error: any) {
      toast.error(`Items delete failed: ${error.message}`)
      return false
    } finally {
      setLoading(false)
    }
  }
  return { loading, delItems }
}

export default useDelItems
